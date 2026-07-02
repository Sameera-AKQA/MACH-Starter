#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "${SCRIPT_DIR}/../.." && pwd)"
cd "${REPO_ROOT}"

if [ "${CI_SKIP_E2E:-}" = "1" ] && [ -z "${BASE_URL:-}" ]; then
  echo "CI_SKIP_E2E=1 — skipping E2E acceptance (BASE_URL unset)."
  exit 0
fi

# shellcheck source=require-e2e-env.sh
. scripts/ci/require-e2e-env.sh
bash scripts/ci/playwright-install.sh

branch="${VERCEL_GIT_COMMIT_REF:-${BITBUCKET_BRANCH:-}}"
if [ "${branch}" = "main" ] || [ "${branch}" = "master" ]; then
  export ENV="${ENV:-prod}"
else
  export ENV="${ENV:-uat}"
fi
export CI=true
yarn workspace @repo/acceptance-test test:e2e:ci:acceptance
