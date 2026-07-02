#!/usr/bin/env bash
#
# Run a k6 script with env-config loaded and the Grafana k6 web dashboard +
# HTML report enabled. Scripts are TypeScript; k6 (>=0.57) transpiles them
# natively.
#
# Usage: run-k6.sh <test-file.ts> [extra k6 args...]
#   ENV=local|sit|uat|prod  (default: uat)
#
set -euo pipefail

PKG_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$PKG_DIR"

TEST_FILE="${1:-}"
if [[ -z "$TEST_FILE" ]]; then
  echo "Usage: run-k6.sh <test-file.ts> [extra k6 args...]" >&2
  exit 64
fi
shift

ENV_NAME="${ENV:-uat}"

# Load KEY=VALUE pairs from a file, without overriding anything already set in
# the environment. Precedence (highest first): shell > .env > env-config/<ENV>.env
load_env_file() {
  local file="$1"
  [[ -f "$file" ]] || return 0
  while IFS= read -r raw || [[ -n "$raw" ]]; do
    local line="${raw%$'\r'}"
    case "$line" in
      '' | \#*) continue ;;
    esac
    [[ "$line" != *"="* ]] && continue
    local key="${line%%=*}"
    key="${key// /}"
    if [[ -z "${!key:-}" ]]; then
      export "${key}=${line#*=}"
    fi
  done <"$file"
}

load_env_file ".env"
load_env_file "env-config/${ENV_NAME}.env"

if ! command -v k6 >/dev/null 2>&1; then
  cat >&2 <<'EOF'
ERROR: k6 is not installed or not on PATH.
  macOS:  brew install k6
  Docker: docker run --rm -i grafana/k6 run - < <script>
  Docs:   https://grafana.com/docs/k6/latest/set-up/install-k6/
EOF
  exit 127
fi

if [[ -z "${BASE_URL:-}" ]]; then
  echo "ERROR: BASE_URL is empty for ENV=${ENV_NAME}." >&2
  echo "Set it in env-config/${ENV_NAME}.env or export BASE_URL=... before running." >&2
  exit 78
fi

TS="$(date +%Y%m%d-%H%M%S)"
TEST_NAME="$(basename "$TEST_FILE")"
TEST_NAME="${TEST_NAME%.*}"
RESULTS_DIR="${K6_RESULTS_DIR:-results}/${TEST_NAME}"
mkdir -p "$RESULTS_DIR"
REPORT_PATH="${RESULTS_DIR}/${TEST_NAME}-${ENV_NAME}-${TS}.html"

# Grafana k6 web dashboard (live) + self-contained HTML report (shareable).
export ENV="$ENV_NAME"
export K6_WEB_DASHBOARD="${K6_WEB_DASHBOARD:-true}"
export K6_WEB_DASHBOARD_EXPORT="${K6_WEB_DASHBOARD_EXPORT:-$REPORT_PATH}"

echo "──────────────────────────────────────────────────────────"
echo " k6 run     : ${TEST_FILE}"
echo " ENV        : ${ENV_NAME}"
echo " BASE_URL   : ${BASE_URL}"
echo " dashboard  : http://127.0.0.1:5665 (live, while running)"
echo " HTML report: ${K6_WEB_DASHBOARD_EXPORT}"
echo "──────────────────────────────────────────────────────────"

k6 run "$@" "$TEST_FILE"
