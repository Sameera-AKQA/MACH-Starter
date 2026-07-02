#!/usr/bin/env bash
# Nightly CMS matrix target: contentful | contentstack | kontent
set -euo pipefail

TARGET="${1:?CMS target required: contentful, contentstack, or kontent}"

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "${SCRIPT_DIR}/../.." && pwd)"
cd "${REPO_ROOT}"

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

case "${TARGET}" in
  contentful)
    yarn workspace @repo/acceptance-test test:e2e:cms:contentful
    ;;
  contentstack)
    yarn workspace @repo/acceptance-test test:e2e:cms:contentstack
    ;;
  kontent)
    yarn workspace @repo/acceptance-test test:e2e:cms:kontent
    ;;
  *)
    echo "Unknown CMS target: ${TARGET}"
    exit 1
    ;;
esac
