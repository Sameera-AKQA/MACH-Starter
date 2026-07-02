#!/usr/bin/env bash
# Shared Bitbucket bootstrap: pinned Volta, Yarn install, CI env.
# Must be sourced in pipeline steps (`. scripts/ci/bitbucket-setup.sh`), not run with bash,
# so PATH exports persist for following commands in the same step.
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "${SCRIPT_DIR}/../.." && pwd)"
cd "${REPO_ROOT}"

export VOLTA_VERSION="${VOLTA_VERSION:-2.0.2}"
export VOLTA_HOME="${VOLTA_HOME:-$HOME/.volta}"
export PATH="$VOLTA_HOME/bin:$PATH"
export CI=true

if ! command -v volta >/dev/null 2>&1; then
  curl -fsSL https://get.volta.sh | bash -s -- --skip-setup
fi

volta install node
volta install yarn

yarn --frozen-lockfile
