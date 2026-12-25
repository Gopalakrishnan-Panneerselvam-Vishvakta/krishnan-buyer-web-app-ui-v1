#!/usr/bin/env bash
# Load a committed deployment profile and run a command.
# Usage: ./scripts/with-env.sh <profile> <command...>
# Profiles: local | cloud-dev | on-prem-dev | cloud-prod

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
VALID_PROFILES=(local cloud-dev on-prem-dev cloud-prod)

usage() {
  echo "Usage: $0 <profile> <command...>" >&2
  echo "Profiles: ${VALID_PROFILES[*]}" >&2
  exit 1
}

[[ $# -ge 2 ]] || usage

PROFILE="$1"
shift

is_valid_profile() {
  local p="$1"
  for valid in "${VALID_PROFILES[@]}"; do
    [[ "$p" == "$valid" ]] && return 0
  done
  return 1
}

is_valid_profile "$PROFILE" || {
  echo "Unknown profile: $PROFILE" >&2
  usage
}

ENV_FILE="${ROOT_DIR}/env/${PROFILE}.env"

[[ -f "$ENV_FILE" ]] || {
  echo "Env file not found: $ENV_FILE" >&2
  exit 1
}

# Export all KEY=VALUE pairs from the profile file (comments and blank lines ignored)
set -a
# shellcheck disable=SC1090
source "$ENV_FILE"
set +a

export BUYER_APP_ENV="$PROFILE"

# Next.js production build/start require NODE_ENV=production
case " $* " in
  *" next build "*|*" next start "*) export NODE_ENV=production ;;
esac

cd "$ROOT_DIR"
exec "$@"
