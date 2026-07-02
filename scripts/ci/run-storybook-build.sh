#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "${SCRIPT_DIR}/../.." && pwd)"
cd "${REPO_ROOT}"

if [ "${CI_SKIP_CHROMATIC:-}" = "1" ] && [ -z "${CHROMATIC_PROJECT_TOKEN:-}" ]; then
  echo "CI_SKIP_CHROMATIC=1 — skipping Storybook build (CHROMATIC_PROJECT_TOKEN unset)."
  exit 0
fi

bash scripts/ci/require-chromatic-env.sh

yarn workspace web generate:stubs
yarn workspace web build:storybook:ci
yarn workspace @repo/acceptance-test bddgen:test
