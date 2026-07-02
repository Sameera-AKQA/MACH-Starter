#!/usr/bin/env bash
# Resolve BASE_URL* for E2E in Bitbucket CI.
# PR / feature branches → Vercel branch preview URLs (via VERCEL_GIT_REPO_SLUG / BITBUCKET_REPO_SLUG).
# main / master → production *.vercel.app URLs.
# Explicit shell BASE_URL always wins (not overwritten).
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "${SCRIPT_DIR}/../.." && pwd)"

preview_hostname() {
  local project_name="$1"
  local branch="$2"
  node "${REPO_ROOT}/scripts/ci/vercel-preview-hostname.mjs" "${project_name}" "${branch}"
}

resolve_e2e_base_urls() {
  if [ -n "${BASE_URL:-}" ]; then
    return 0
  fi

  local branch="${VERCEL_GIT_COMMIT_REF:-${BITBUCKET_BRANCH:-}}"
  local repo_slug="${VERCEL_GIT_REPO_SLUG:-${BITBUCKET_REPO_SLUG:-akqa-mach-starter}}"

  if [ -z "${branch}" ]; then
    return 0
  fi

  local contentful_project="${repo_slug}-contentful"
  local contentstack_project="${repo_slug}-contentstack"
  local kontent_project="${repo_slug}-kontentai"

  if [ "${branch}" = "main" ] || [ "${branch}" = "master" ]; then
    export BASE_URL="https://${contentful_project}.vercel.app"
    export BASE_URL_CONTENTFUL="https://${contentful_project}.vercel.app"
    export BASE_URL_CONTENTSTACK="https://${contentstack_project}.vercel.app"
    export BASE_URL_KONTENT="https://${kontent_project}.vercel.app"
    return 0
  fi

  local contentful_host contentstack_host kontent_host
  contentful_host="$(preview_hostname "${contentful_project}" "${branch}")"
  contentstack_host="$(preview_hostname "${contentstack_project}" "${branch}")"
  kontent_host="$(preview_hostname "${kontent_project}" "${branch}")"

  export BASE_URL="https://${contentful_host}.vercel.app"
  export BASE_URL_CONTENTFUL="https://${contentful_host}.vercel.app"
  export BASE_URL_CONTENTSTACK="https://${contentstack_host}.vercel.app"
  export BASE_URL_KONTENT="https://${kontent_host}.vercel.app/es"
}
