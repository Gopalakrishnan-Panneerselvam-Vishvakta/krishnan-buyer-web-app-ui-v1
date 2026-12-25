#!/usr/bin/env bash
# Compare shared platform docs with the companion buyer repository.
# Usage: ./scripts/check-doc-sync.sh
# Override companion path: COMPANION_REPO=../other-repo ./scripts/check-doc-sync.sh

set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
COMPANION="${COMPANION_REPO:-$ROOT/../buyer-web-app-ui-v1}"

if [[ ! -d "$COMPANION" ]]; then
  echo "Companion repo not found: $COMPANION" >&2
  echo "Set COMPANION_REPO to the sibling buyer-web-app-ui-v1 checkout." >&2
  exit 1
fi

IDENTICAL=(
  docs/RESPONSIBILITY-MATRIX.md
  docs/DOCUMENTATION-SYNC.md
  docs/API-CONTRACTS.md
  docs/CONTRACT-GOVERNANCE.md
  docs/TECH-STACK.md
  .cursor/rules/planning-workflow.mdc
)

failed=0

for rel in "${IDENTICAL[@]}"; do
  local="$ROOT/$rel"
  remote="$COMPANION/$rel"
  if [[ ! -f "$local" ]]; then
    echo "MISSING (local):  $rel" >&2
    failed=1
    continue
  fi
  if [[ ! -f "$remote" ]]; then
    echo "MISSING (remote): $rel in $COMPANION" >&2
    failed=1
    continue
  fi
  if diff -q "$local" "$remote" >/dev/null; then
    echo "OK  $rel"
  else
    echo "DRIFT  $rel" >&2
    diff -u "$local" "$remote" >&2 || true
    failed=1
  fi
done

if [[ "$failed" -ne 0 ]]; then
  echo >&2
  echo "Documentation drift detected. See docs/DOCUMENTATION-SYNC.md" >&2
  exit 1
fi

echo "All shared docs in sync with $COMPANION"
