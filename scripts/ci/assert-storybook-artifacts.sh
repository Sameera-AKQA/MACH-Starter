#!/usr/bin/env bash
# Fail fast when Storybook build artifacts did not reach a downstream shard step.
set -euo pipefail

missing=0

if [ ! -d apps/web/storybook-static ]; then
  echo "ERROR: Missing apps/web/storybook-static (Storybook build artifact)."
  missing=1
fi

if [ ! -d test/acceptance-test/.features-gen ]; then
  echo "ERROR: Missing test/acceptance-test/.features-gen (bddgen artifact)."
  missing=1
fi

if [ "${missing}" -ne 0 ]; then
  echo "Ensure the Storybook — build static step completed and published artifacts."
  exit 1
fi
