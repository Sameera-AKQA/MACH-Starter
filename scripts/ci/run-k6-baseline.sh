#!/usr/bin/env bash
# Manual / scheduled k6 load test against staging.
# Profile: baseline (default) | smoke | load | api
set -euo pipefail

PROFILE="${1:-baseline}"

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "${SCRIPT_DIR}/../.." && pwd)"
cd "${REPO_ROOT}"

if [ "${CI_SKIP_K6:-}" = "1" ]; then
  echo "CI_SKIP_K6=1 — skipping k6 load test."
  exit 0
fi

# Reuse any existing Vercel bypass secret for the protected staging deployment.
export K6_VERCEL_PROTECTION_BYPASS="${K6_VERCEL_PROTECTION_BYPASS:-${E2E_VERCEL_PROTECTION_BYPASS_CONTENTFUL:-${VERCEL_AUTOMATION_BYPASS_SECRET:-}}}"

export ENV="${ENV:-uat}"
export CI=true

# Install the k6 binary if it is not already on PATH.
if ! command -v k6 >/dev/null 2>&1; then
  # k6 >= 0.57 transpiles TypeScript natively; the tests in this package are .ts.
  K6_VERSION="${K6_VERSION:-v1.3.0}"
  case "$(uname -m)" in
    x86_64 | amd64) K6_ARCH=amd64 ;;
    aarch64 | arm64) K6_ARCH=arm64 ;;
    *)
      echo "Unsupported architecture: $(uname -m)" >&2
      exit 1
      ;;
  esac
  PKG="k6-${K6_VERSION}-linux-${K6_ARCH}"
  echo "Installing k6 ${K6_VERSION} (${K6_ARCH})..."
  curl -fsSL -o /tmp/k6.tgz "https://github.com/grafana/k6/releases/download/${K6_VERSION}/${PKG}.tar.gz"
  tar -xzf /tmp/k6.tgz -C /tmp
  export PATH="/tmp/${PKG}:${PATH}"
fi

k6 version

case "${PROFILE}" in
  baseline) yarn workspace @repo/k6-performance-test test:baseline ;;
  smoke) yarn workspace @repo/k6-performance-test test:smoke ;;
  load) yarn workspace @repo/k6-performance-test test:load ;;
  api) yarn workspace @repo/k6-performance-test test:api ;;
  *)
    echo "Unknown profile: ${PROFILE} (expected baseline|smoke|load|api)" >&2
    exit 1
    ;;
esac
