#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "${SCRIPT_DIR}/../.." && pwd)"
cd "${REPO_ROOT}"

if [ "${CI_SKIP_CHROMATIC:-}" = "1" ] && [ -z "${CHROMATIC_PROJECT_TOKEN:-}" ]; then
  echo "CI_SKIP_CHROMATIC=1 — skipping Chromatic upload."
  exit 0
fi

bash scripts/ci/require-chromatic-env.sh

# TurboSnap (--only-changed) needs git history to detect changed files.
git fetch --unshallow 2>/dev/null || true
git fetch origin main:refs/remotes/origin/main 2>/dev/null || true

ARCHIVES_DIR="test/acceptance-test/test-results/chromatic-archives"

if [ ! -d "${ARCHIVES_DIR}" ]; then
  echo "ERROR: ${ARCHIVES_DIR} missing — Storybook visual shard steps did not produce Chromatic archives."
  exit 1
fi

# Exit non-zero on failure so the step shows failed in Bitbucket.
# Non-blocking in CI: bitbucket-pipelines.yml sets on-fail: strategy: ignore for this step.
yarn workspace @repo/acceptance-test chromatic
