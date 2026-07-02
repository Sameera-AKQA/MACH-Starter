#!/usr/bin/env bash
# Serve static Storybook, run Playwright @storybook tests, then upload to Chromatic.
# Usage (from repo root):
#   test/acceptance-test/scripts/run-storybook-visual-ci.sh --project=storybook-desktop --shard=1/2
#
# When STORYBOOK_CI_SKIP_SERVE=1 / STORYBOOK_CI_SKIP_CHROMATIC=1 (set by run-storybook-visual-ci-pipeline.sh),
# only the Playwright shard runs — one shared serve and one Chromatic upload for the full pipeline.
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "${SCRIPT_DIR}/../../.." && pwd)"
STORYBOOK_STATIC="${REPO_ROOT}/apps/web/storybook-static"
STORYBOOK_PORT="${STORYBOOK_SERVE_PORT:-4001}"

export STORYBOOK_BASE_URL="http://127.0.0.1:${STORYBOOK_PORT}"
export ENV="${ENV:-uat}"
export CI=true

if [ "${STORYBOOK_CI_SKIP_SERVE:-0}" != "1" ]; then
  if [ ! -d "${STORYBOOK_STATIC}" ]; then
    echo "Missing ${STORYBOOK_STATIC} — run: yarn workspace web build:storybook"
    exit 1
  fi

  # `serve` strips .html by default (301 iframe.html → /iframe → 404). serve:storybook copies
  # storybook.serve.json → storybook-static/serve.json with cleanUrls:false first.
  # Do not use `yarn workspace web exec serve ... -p PORT` — Yarn 1 does not forward -p/-l.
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

  if [ ! -d "${REPO_ROOT}/test/acceptance-test/.features-gen" ]; then
    cd "${REPO_ROOT}/test/acceptance-test"
    yarn bddgen:test
  fi
fi

cd "${REPO_ROOT}/test/acceptance-test"
# ENV/CI/STORYBOOK_BASE_URL already exported above. Do not use bare `cross-env`/`playwright` (not on PATH)
# or `yarn exec playwright` without `--` — Yarn 1 drops --project/--shard and runs every Playwright project.
export PLAYWRIGHT_WORKERS="${PLAYWRIGHT_WORKERS:-6}"
yarn exec -- playwright test "$@"

if [ "${STORYBOOK_CI_SKIP_CHROMATIC:-0}" != "1" ]; then
  if [ -n "${CHROMATIC_PROJECT_TOKEN:-}" ]; then
    yarn chromatic --playwright --only-changed
  else
    echo "CHROMATIC_PROJECT_TOKEN unset — skipping Chromatic upload."
  fi
fi
