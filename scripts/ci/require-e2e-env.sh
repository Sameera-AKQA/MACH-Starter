#!/usr/bin/env bash
# Require BASE_URL for E2E, or an explicit CI_SKIP_E2E=1 opt-out (prints and exits 0).
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# shellcheck source=resolve-e2e-base-url.sh
. "${SCRIPT_DIR}/resolve-e2e-base-url.sh"
resolve_e2e_base_urls

if [ "${CI_SKIP_E2E:-}" = "1" ] && [ -z "${BASE_URL:-}" ]; then
  echo "CI_SKIP_E2E=1 — skipping E2E (BASE_URL unset)."
  exit 0
fi

if [ -z "${BASE_URL:-}" ]; then
  echo "ERROR: BASE_URL unset."
  echo "Set BASE_URL in repository variables, or ensure BITBUCKET_BRANCH / VERCEL_GIT_COMMIT_REF is set for preview URL resolution."
  echo "Use CI_SKIP_E2E=1 to skip E2E intentionally."
  if [ "${BITBUCKET_BRANCH:-}" = "main" ] || [ "${BITBUCKET_BRANCH:-}" = "master" ]; then
    echo "On ${BITBUCKET_BRANCH}, production URLs are derived from VERCEL_GIT_REPO_SLUG / BITBUCKET_REPO_SLUG when BASE_URL is unset."
  fi
  exit 1
fi

branch="${VERCEL_GIT_COMMIT_REF:-${BITBUCKET_BRANCH:-}}"
if [ -n "${branch}" ] && [ "${branch}" != "main" ] && [ "${branch}" != "master" ]; then
  echo "E2E target (Vercel preview): ${BASE_URL}"
fi

if [[ "${BASE_URL}" == *".vercel.app"* ]]; then
  if [ -z "${VERCEL_AUTOMATION_BYPASS_SECRET:-}" ] \
    && [ -z "${E2E_VERCEL_PROTECTION_BYPASS_CONTENTFUL:-}" ] \
    && [ -z "${E2E_VERCEL_PROTECTION_BYPASS_CONTENTSTACK:-}" ] \
    && [ -z "${E2E_VERCEL_PROTECTION_BYPASS_KONTENT:-}" ] \
    && [ -z "${E2E_VERCEL_PROTECTION_BYPASS:-}" ]; then
    echo "ERROR: BASE_URL targets Vercel (*.vercel.app) but no bypass secret is set."
    echo "Set VERCEL_AUTOMATION_BYPASS_SECRET or E2E_VERCEL_PROTECTION_BYPASS_*."
    exit 1
  fi
fi

# shellcheck source=wait-for-vercel-deployment.sh
. "${SCRIPT_DIR}/wait-for-vercel-deployment.sh"
wait_for_vercel_e2e_target
