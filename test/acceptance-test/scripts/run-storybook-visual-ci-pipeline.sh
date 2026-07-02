#!/usr/bin/env bash
# Build Storybook, serve once, run Playwright @storybook shards in parallel, one Chromatic upload.
# Expects repo root deps installed (yarn --frozen-lockfile) and Playwright browsers installed.
# Usage (from repo root):
#   test/acceptance-test/scripts/run-storybook-visual-ci-pipeline.sh
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "${SCRIPT_DIR}/../../.." && pwd)"
STORYBOOK_STATIC="${REPO_ROOT}/apps/web/storybook-static"
STORYBOOK_PORT="${STORYBOOK_SERVE_PORT:-4001}"
SHARD_WORKERS="${PLAYWRIGHT_SHARD_WORKERS:-3}"

export STORYBOOK_BASE_URL="http://127.0.0.1:${STORYBOOK_PORT}"
export ENV="${ENV:-uat}"
export CI=true

if [ -z "${CHROMATIC_PROJECT_TOKEN:-}" ]; then
  echo "CHROMATIC_PROJECT_TOKEN unset — skipping Storybook visual pipeline."
  exit 0
fi

cd "${REPO_ROOT}"
yarn workspace web generate:stubs
yarn workspace web build:storybook:ci

# serve:storybook copies storybook.serve.json (cleanUrls:false) so /iframe.html is not 301'd to /iframe.
yarn workspace web run serve:storybook >/tmp/storybook-serve.log 2>&1 &
SERVE_PID=$!

cleanup() {
  kill "${SERVE_PID}" 2>/dev/null || true
}
trap cleanup EXIT

echo "Waiting for Storybook at ${STORYBOOK_BASE_URL} ..."
for _ in $(seq 1 30); do
  if curl -sf "${STORYBOOK_BASE_URL}/index.json" >/dev/null; then
    break
  fi
  sleep 2
done

if ! curl -sf "${STORYBOOK_BASE_URL}/index.json" >/dev/null; then
  echo "Storybook did not become ready. serve log:"
  tail -50 /tmp/storybook-serve.log || true
  exit 1
fi

cd "${REPO_ROOT}/test/acceptance-test"
yarn bddgen:test

SHARD_ARGS=(
  "--project=storybook-desktop --shard=1/2"
  "--project=storybook-desktop --shard=2/2"
  "--project=storybook-mobile --shard=1/2"
  "--project=storybook-mobile --shard=2/2"
)

PIDS=()
export PLAYWRIGHT_WORKERS="${SHARD_WORKERS}"
for args in "${SHARD_ARGS[@]}"; do
  # shellcheck disable=SC2086
  yarn exec -- playwright test ${args} &
  PIDS+=("$!")
done

FAILED=0
for pid in "${PIDS[@]}"; do
  if ! wait "${pid}"; then
    FAILED=1
  fi
done

if [ "${FAILED}" -ne 0 ]; then
  echo "One or more Storybook Playwright shards failed."
  exit 1
fi

yarn chromatic --playwright --only-changed
