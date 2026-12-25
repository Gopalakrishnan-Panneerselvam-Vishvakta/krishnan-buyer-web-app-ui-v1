#!/usr/bin/env bash
#
# 40-install-release.sh — install a Next.js standalone release. No Docker.
#
#   sudo ./40-install-release.sh <release.tgz> <node-linux-x64.tar.xz> <version>
#
set -euo pipefail
[ "$(id -u)" -eq 0 ] || { echo "run as root" >&2; exit 1; }
REL_TGZ="${1:?release tarball}"
NODE_TGZ="${2:?node tarball}"
VERSION="${3:?version}"
[[ "$VERSION" =~ ^[0-9A-Za-z._-]+$ ]] || { echo "invalid version" >&2; exit 1; }

SVC_USER=buyer-web
SVC_GROUP=frontend
BASE=/opt/buyer-web
REL="$BASE/releases/$VERSION"
UNIT_SRC="$(cd "$(dirname "$0")/.." && pwd)/etc/buyer-web.service"

if [ ! -x "$BASE/node/bin/node" ]; then
  echo "== Install Node.js under $BASE/node"
  rm -rf "$BASE/node-unpack"
  mkdir -p "$BASE/node-unpack"
  tar -xJf "$NODE_TGZ" -C "$BASE/node-unpack" --strip-components=1
  rm -rf "$BASE/node"
  mv "$BASE/node-unpack" "$BASE/node"
fi
"$BASE/node/bin/node" -v

echo "== Stage $VERSION"
rm -rf "$REL"
install -d -o "$SVC_USER" -g "$SVC_GROUP" -m 0755 "$REL"
tar -xzf "$REL_TGZ" -C "$REL"
chown -R "$SVC_USER:$SVC_GROUP" "$REL"
ln -sfn "$REL" "$BASE/current"
chown -h "$SVC_USER:$SVC_GROUP" "$BASE/current"

install -o root -g root -m 0644 "$UNIT_SRC" /etc/systemd/system/buyer-web.service
systemctl daemon-reload
systemctl enable buyer-web >/dev/null
systemctl restart buyer-web

command -v curl >/dev/null 2>&1 || dnf -y install curl
for _ in 1 2 3 4 5 6 7 8 9 10 11 12; do
  code="$(curl -s --noproxy '*' -m 20 -o /dev/null -w '%{http_code}' http://127.0.0.1:3000/ || echo 000)"
  case "$code" in
    200|301|302|304|307|308) echo "OK    node :3000 → HTTP $code"; break ;;
  esac
  sleep 2
done
case "$code" in
  200|301|302|304|307|308) ;;
  *) echo "FAIL  node :3000 → HTTP $code" >&2; journalctl -u buyer-web -n 40 --no-pager >&2 || true; exit 1 ;;
esac
systemctl reload nginx >/dev/null 2>&1 || systemctl restart nginx
edge="$(curl -s -m 10 -o /dev/null -w '%{http_code}' -H 'Host: buyer.dev.eythal.com' http://127.0.0.1/ || echo 000)"
echo "OK    nginx / → HTTP $edge"
case "$edge" in
  200|301|302|304|307|308) ;;
  *) echo "FAIL  nginx / → HTTP $edge" >&2; exit 1 ;;
esac
echo "Done. $VERSION is live on http://127.0.0.1/ (public TLS is on HAProxy)."
