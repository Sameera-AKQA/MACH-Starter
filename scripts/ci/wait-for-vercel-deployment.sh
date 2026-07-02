#!/usr/bin/env bash
# Wait for the Vercel deployment that matches the current Bitbucket commit before E2E.
# 1. Vercel API (when VERCEL_TOKEN is set): poll until deployment state is READY for BITBUCKET_COMMIT.
# 2. HTTP probe: poll BASE_URL with protection-bypass headers until 2xx.
set -euo pipefail

wait_for_vercel_e2e_target() {
  if [ "${CI_SKIP_VERCEL_WAIT:-}" = "1" ]; then
    echo "CI_SKIP_VERCEL_WAIT=1 — skipping Vercel deployment wait."
    return 0
  fi

  if [ "${CI:-}" != "true" ]; then
    return 0
  fi

  local base_url="${BASE_URL:-}"
  if [ -z "${base_url}" ] || [[ "${base_url}" != *".vercel.app"* ]]; then
    return 0
  fi

  local timeout_sec="${E2E_VERCEL_WAIT_TIMEOUT_SEC:-1200}"
  local poll_sec="${E2E_VERCEL_WAIT_POLL_SEC:-15}"
  local commit_sha="${BITBUCKET_COMMIT:-${VERCEL_GIT_COMMIT_SHA:-}}"
  local branch="${VERCEL_GIT_COMMIT_REF:-${BITBUCKET_BRANCH:-}}"
  local repo_slug="${VERCEL_GIT_REPO_SLUG:-${BITBUCKET_REPO_SLUG:-akqa-mach-starter}}"
  local cms_target="${E2E_CMS_TARGET:-contentful}"
  local project_name

  case "${cms_target}" in
    contentstack) project_name="${repo_slug}-contentstack" ;;
    kontent) project_name="${repo_slug}-kontentai" ;;
    *) project_name="${repo_slug}-contentful" ;;
  esac

  local bypass="${VERCEL_AUTOMATION_BYPASS_SECRET:-}"
  case "${cms_target}" in
    contentstack) bypass="${E2E_VERCEL_PROTECTION_BYPASS_CONTENTSTACK:-${bypass}}" ;;
    kontent) bypass="${E2E_VERCEL_PROTECTION_BYPASS_KONTENT:-${bypass}}" ;;
    contentful) bypass="${E2E_VERCEL_PROTECTION_BYPASS_CONTENTFUL:-${bypass}}" ;;
  esac
  bypass="${E2E_VERCEL_PROTECTION_BYPASS:-${bypass}}"

  echo "Waiting for Vercel deployment (${project_name}) before E2E..."
  echo "  BASE_URL=${base_url}"
  if [ -n "${commit_sha}" ]; then
    echo "  commit=${commit_sha}"
  fi
  if [ -n "${branch}" ]; then
    echo "  branch=${branch}"
  fi

  local vercel_token="${VERCEL_TOKEN:-${VERCEL_API_TOKEN:-}}"
  if [ -n "${vercel_token}" ] && [ -n "${commit_sha}" ]; then
    wait_for_vercel_api_ready "${vercel_token}" "${project_name}" "${commit_sha}" "${timeout_sec}" "${poll_sec}"
    if [ -n "${VERCEL_API_DEPLOYMENT_URL:-}" ]; then
      base_url="${VERCEL_API_DEPLOYMENT_URL}"
      export BASE_URL="${VERCEL_API_DEPLOYMENT_URL}"
      case "${cms_target}" in
        contentstack) export BASE_URL_CONTENTSTACK="${VERCEL_API_DEPLOYMENT_URL}" ;;
        kontent) export BASE_URL_KONTENT="${VERCEL_API_DEPLOYMENT_URL}/es" ;;
        contentful) export BASE_URL_CONTENTFUL="${VERCEL_API_DEPLOYMENT_URL}" ;;
      esac
      echo "Using Vercel deployment URL from API: ${BASE_URL}"
    fi
  else
    if [ -z "${vercel_token}" ]; then
      echo "VERCEL_TOKEN unset — skipping API wait; probing BASE_URL only."
      echo "Set VERCEL_TOKEN in Bitbucket for commit-aware deployment waits."
    fi
  fi

  wait_for_vercel_url_ready "${base_url}" "${bypass}" "${timeout_sec}" "${poll_sec}"
  echo "Vercel deployment is ready for E2E."
}

wait_for_vercel_api_ready() {
  local token="$1"
  local project_name="$2"
  local commit_sha="$3"
  local timeout_sec="$4"
  local poll_sec="$5"
  local started_at
  started_at="$(date +%s)"
  local team_query=""

  if [ -n "${VERCEL_TEAM_ID:-}" ]; then
    team_query="&teamId=${VERCEL_TEAM_ID}"
  elif [ -n "${VERCEL_TEAM_SLUG:-}" ]; then
    team_query="&slug=${VERCEL_TEAM_SLUG}"
  fi

  while true; do
    local now elapsed
    now="$(date +%s)"
    elapsed=$((now - started_at))
    if [ "${elapsed}" -ge "${timeout_sec}" ]; then
      echo "ERROR: Timed out after ${timeout_sec}s waiting for Vercel API deployment READY (${project_name}, sha=${commit_sha})."
      exit 1
    fi

    local response
    response="$(
      curl -fsS \
        -H "Authorization: Bearer ${token}" \
        "https://api.vercel.com/v6/deployments?app=${project_name}&sha=${commit_sha}&limit=5${team_query}" \
        2>/dev/null || true
    )"

    if [ -n "${response}" ]; then
      local state url
      state="$(
        VERCEL_WAIT_JSON="${response}" node -e "
          const data = JSON.parse(process.env.VERCEL_WAIT_JSON || '{}');
          const deployment = (data.deployments || [])[0];
          if (!deployment) process.exit(0);
          process.stdout.write(String(deployment.state || deployment.readyState || ''));
        " 2>/dev/null || true
      )"
      url="$(
        VERCEL_WAIT_JSON="${response}" node -e "
          const data = JSON.parse(process.env.VERCEL_WAIT_JSON || '{}');
          const deployment = (data.deployments || [])[0];
          if (!deployment?.url) process.exit(0);
          process.stdout.write(deployment.url);
        " 2>/dev/null || true
      )"

      case "${state}" in
        READY)
          if [ -n "${url}" ]; then
            VERCEL_API_DEPLOYMENT_URL="https://${url}"
            echo "Vercel API: deployment READY at ${VERCEL_API_DEPLOYMENT_URL}"
          else
            echo "Vercel API: deployment READY."
          fi
          return 0
          ;;
        ERROR|CANCELED|BLOCKED)
          echo "ERROR: Vercel deployment ${state} for ${project_name} (sha=${commit_sha})."
          exit 1
          ;;
        BUILDING|QUEUED|INITIALIZING|"")
          if [ -n "${state}" ]; then
            echo "Vercel API: deployment ${state} — retrying in ${poll_sec}s (${elapsed}s elapsed)..."
          else
            echo "Vercel API: no deployment for commit yet — retrying in ${poll_sec}s (${elapsed}s elapsed)..."
          fi
          ;;
        *)
          echo "Vercel API: deployment state '${state}' — retrying in ${poll_sec}s (${elapsed}s elapsed)..."
          ;;
      esac
    else
      echo "Vercel API: request failed — retrying in ${poll_sec}s (${elapsed}s elapsed)..."
    fi

    sleep "${poll_sec}"
  done
}

wait_for_vercel_url_ready() {
  local base_url="$1"
  local bypass="$2"
  local timeout_sec="$3"
  local poll_sec="$4"
  local started_at cookie_jar
  started_at="$(date +%s)"
  cookie_jar="$(mktemp)"
  local curl_headers=()

  if [ -n "${bypass}" ]; then
    curl_headers+=(-H "x-vercel-protection-bypass: ${bypass}")
    curl_headers+=(-H "x-vercel-set-bypass-cookie: true")
  fi

  while true; do
    local now elapsed http_code
    now="$(date +%s)"
    elapsed=$((now - started_at))
    if [ "${elapsed}" -ge "${timeout_sec}" ]; then
      rm -f "${cookie_jar}"
      echo "ERROR: Timed out after ${timeout_sec}s waiting for ${base_url} to respond."
      exit 1
    fi

    # Protected Vercel previews return 307 + Set-Cookie on the first request; follow redirects with cookies.
    http_code="$(
      curl -sL -c "${cookie_jar}" -b "${cookie_jar}" -o /dev/null -w "%{http_code}" \
        "${curl_headers[@]}" \
        --max-time 30 \
        "${base_url}/" \
        2>/dev/null || echo "000"
    )"

  # curl -L may concatenate redirect codes (e.g. 307200); keep the final 3-digit status.
    http_code="${http_code: -3}"

    if [[ "${http_code}" =~ ^2[0-9][0-9]$ ]]; then
      rm -f "${cookie_jar}"
      echo "HTTP probe: ${base_url} responded ${http_code}."
      return 0
    fi

    echo "HTTP probe: ${base_url} responded ${http_code} — retrying in ${poll_sec}s (${elapsed}s elapsed)..."
    sleep "${poll_sec}"
  done
}
