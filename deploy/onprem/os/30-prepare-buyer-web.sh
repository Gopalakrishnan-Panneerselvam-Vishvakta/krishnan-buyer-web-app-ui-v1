#!/usr/bin/env bash
#
# 30-prepare-buyer-web.sh — VM layout for the buyer UI.
# Node is installed by the release pipeline. This script does not run Docker.
#
#   sudo ./30-prepare-buyer-web.sh [--validate-only]
#
set -euo pipefail
[ "$(id -u)" -eq 0 ] || { echo "run as root" >&2; exit 1; }
VALIDATE_ONLY=0
for arg in "$@"; do
  case "$arg" in
    --validate-only) VALIDATE_ONLY=1 ;;
    *) echo "unknown arg: $arg" >&2; exit 2 ;;
  esac
done

SVC_USER=buyer-web
SVC_GROUP=frontend

echo "== Group and service account"
getent group "$SVC_GROUP" >/dev/null || {
  [ "$VALIDATE_ONLY" -eq 1 ] && { echo "FAIL  group $SVC_GROUP missing" >&2; exit 1; }
  groupadd --system "$SVC_GROUP"
}
if ! id "$SVC_USER" >/dev/null 2>&1; then
  [ "$VALIDATE_ONLY" -eq 1 ] && { echo "FAIL  user $SVC_USER missing" >&2; exit 1; }
  useradd --system --gid "$SVC_GROUP" --home-dir /var/lib/buyer-web --create-home \
          --shell /usr/sbin/nologin --comment "Eythal buyer web app" "$SVC_USER"
fi
passwd -l "$SVC_USER" >/dev/null 2>&1 || true

echo "== Directories"
install -d -o root -g "$SVC_GROUP" -m 0755 /opt/buyer-web
install -d -o "$SVC_USER" -g "$SVC_GROUP" -m 0755 /opt/buyer-web/releases
install -d -o "$SVC_USER" -g "$SVC_GROUP" -m 0755 /var/lib/buyer-web
install -d -o root -g root -m 0755 /opt/buyer-web/node

if [ "$VALIDATE_ONLY" -eq 1 ]; then
  command -v nginx >/dev/null 2>&1 || { echo "FAIL  nginx missing" >&2; exit 1; }
  [ -f /etc/nginx/conf.d/buyer-web-http.conf ] || { echo "FAIL  nginx site missing" >&2; exit 1; }
  echo "OK    layout"
  exit 0
fi

echo "== nginx HTTP :80 (public TLS stays on HAProxy)"
if ! command -v nginx >/dev/null 2>&1; then
  dnf install -y nginx
fi
if command -v setsebool >/dev/null 2>&1; then
  setsebool -P httpd_can_network_connect on || true
fi
if command -v firewall-cmd >/dev/null 2>&1; then
  systemctl enable --now firewalld >/dev/null 2>&1 || true
  firewall-cmd --permanent --add-service=ssh >/dev/null 2>&1 || true
  firewall-cmd --permanent --add-service=http >/dev/null 2>&1 || true
  firewall-cmd --reload >/dev/null 2>&1 || true
fi

install -d -m 0755 /etc/nginx/conf.d
cat > /etc/nginx/conf.d/buyer-web-http.conf <<'EOF'
# Managed by deploy/onprem/os/30-prepare-buyer-web.sh — do not edit by hand.
# Plain HTTP for edge-lb. Public TLS is on HAProxy (buyer.dev.eythal.com).
# Next.js standalone listens on 127.0.0.1:3000. /public/* is the GCS bucket.

upstream buyer_next {
    server 127.0.0.1:3000;
}

server {
    listen 80;
    listen [::]:80;
    server_name buyer.dev.eythal.com
                onpremvsspldevbuyerwebin1rlx01.app-edge.dev.eythal.internal;

    location /public/ {
        resolver 10.82.71.1 valid=300s ipv6=off;
        set $gcs storage.googleapis.com;
        rewrite ^/public/(.*)$ /vishvakta-buyer-ui-dev/public/$1 break;
        proxy_pass https://$gcs;
        proxy_http_version 1.1;
        proxy_ssl_server_name on;
        proxy_set_header Host storage.googleapis.com;
        proxy_set_header Authorization "";
        proxy_hide_header x-goog-hash;
        proxy_connect_timeout 5s;
    }

    location / {
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $http_x_forwarded_proto;
        proxy_pass http://buyer_next;
        proxy_connect_timeout 5s;
        proxy_read_timeout 60s;
    }
}
EOF
rm -f /etc/nginx/conf.d/default.conf 2>/dev/null || true
if [ -f /etc/nginx/nginx.conf ] && grep -qE '^\s*listen\s+(\[::\]:)?80;' /etc/nginx/nginx.conf; then
  cp -a /etc/nginx/nginx.conf "/etc/nginx/nginx.conf.bak.buyer.$(date +%Y%m%d%H%M%S)"
  sed -i -E 's/^(\s*listen\s+\[::\]:80;)/# buyer-http: \1/; s/^(\s*listen\s+80;)/# buyer-http: \1/' \
    /etc/nginx/nginx.conf
fi
nginx -t
systemctl enable nginx >/dev/null
systemctl reload nginx 2>/dev/null || systemctl restart nginx
echo "Done. VM layout ready. The Next.js process is installed by the release pipeline."
