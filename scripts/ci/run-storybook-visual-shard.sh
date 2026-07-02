#!/usr/bin/env bash
# Bitbucket shard runner: validate artifacts, serve Storybook, run one Playwright shard.
# Usage: run-storybook-visual-shard.sh <project> <shard>
# Example: run-storybook-visual-shard.sh storybook-desktop 1/2
set -euo pipefail

PROJECT="${1:?project required (e.g. storybook-desktop)}"
SHARD="${2:?shard required (e.g. 1/2)}"

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "${SCRIPT_DIR}/../.." && pwd)"

cd "${REPO_ROOT}"

if [ "${CI_SKIP_CHROMATIC:-}" = "1" ] && [ -z "${CHROMATIC_PROJECT_TOKEN:-}" ]; then
  echo "CI_SKIP_CHROMATIC=1 — skipping Storybook visual shard."
  exit 0
fi

bash scripts/ci/require-chromatic-env.sh

bash scripts/ci/assert-storybook-artifacts.sh

bash scripts/ci/playwright-install.sh

export ENV="${ENV:-uat}"
export CI=true
export STORYBOOK_CI_SKIP_CHROMATIC=1
export PLAYWRIGHT_WORKERS="${PLAYWRIGHT_SHARD_WORKERS:-6}"
# Local static serve — must win over env-config/uat.env (Vercel Storybook URL).
export STORYBOOK_BASE_URL="http://127.0.0.1:${STORYBOOK_SERVE_PORT:-4001}"

bash test/acceptance-test/scripts/run-storybook-visual-ci.sh --project="${PROJECT}" --shard="${SHARD}"
