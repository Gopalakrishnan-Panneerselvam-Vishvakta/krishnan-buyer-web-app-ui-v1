#!/usr/bin/env bash
# SSH setup for the buyer UI on-prem workflows (Linux/macOS + WinApps Git Bash).
# Expects: BUYER_VM_SSH_KEY, VM_HOST, VM_USER, VM_KNOWN_HOSTS, RUNNER_TEMP, GITHUB_OUTPUT
set -euo pipefail
[ -n "${BUYER_VM_SSH_KEY:-}" ] || { echo "::error::Environment secret BUYER_VM_SSH_KEY is not set"; exit 1; }
[ -n "${VM_KNOWN_HOSTS:-}" ] || {
  echo "::error::Environment variable BUYER_VM_KNOWN_HOSTS is empty. Set the ssh-ed25519 host key line for onpremvsspldevbuyerwebin1rlx01."
  exit 1
}

D="$RUNNER_TEMP/ssh"
rm -rf "$D"
mkdir -p "$D"
chmod 700 "$D" 2>/dev/null || true

as_ssh_path() {
  if command -v cygpath >/dev/null 2>&1; then
    cygpath -m "$1"
  else
    printf '%s' "$1"
  fi
}

KEY_FILE="$D/key"
KH_FILE="$D/known_hosts"
CFG_FILE="$D/config"
(umask 077; printf '%s\n' "$BUYER_VM_SSH_KEY" > "$KEY_FILE"; printf '%s\n' "$VM_KNOWN_HOSTS" > "$KH_FILE")
chmod 600 "$KEY_FILE" "$KH_FILE" 2>/dev/null || true

if command -v icacls.exe >/dev/null 2>&1; then
  KEY_WIN="$(cygpath -w "$KEY_FILE" 2>/dev/null || printf '%s' "$KEY_FILE")"
  OWNER="$(whoami)"
  icacls.exe "$KEY_WIN" /inheritance:r >/dev/null
  icacls.exe "$KEY_WIN" /grant:r "${OWNER}:(R)" >/dev/null
fi

KEY_PATH="$(as_ssh_path "$KEY_FILE")"
KH_PATH="$(as_ssh_path "$KH_FILE")"
CFG_PATH="$(as_ssh_path "$CFG_FILE")"

cat > "$CFG_FILE" <<EOF
Host vm
  HostName $VM_HOST
  User $VM_USER
  IdentityFile $KEY_PATH
  IdentitiesOnly yes
  BatchMode yes
  StrictHostKeyChecking yes
  UserKnownHostsFile $KH_PATH
  ConnectTimeout 15
  ServerAliveInterval 30
EOF

echo "config=$CFG_PATH" >> "$GITHUB_OUTPUT"

if ! ssh -F "$CFG_PATH" vm 'echo "connected to $(hostname) as $(id -un)"'; then
  echo "::error::SSH to $VM_USER@$VM_HOST failed. Check that the runner can reach onpremvsspldevbuyerwebin1rlx01."
  exit 1
fi
