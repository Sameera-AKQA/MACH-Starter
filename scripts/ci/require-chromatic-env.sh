#!/usr/bin/env bash
# Require CHROMATIC_PROJECT_TOKEN, or CI_SKIP_CHROMATIC=1 opt-out (prints and exits 0).
set -euo pipefail

if [ "${CI_SKIP_CHROMATIC:-}" = "1" ] && [ -z "${CHROMATIC_PROJECT_TOKEN:-}" ]; then
  echo "CI_SKIP_CHROMATIC=1 — skipping Chromatic / Storybook visual pipeline."
  exit 0
fi

if [ -z "${CHROMATIC_PROJECT_TOKEN:-}" ]; then
  echo "ERROR: CHROMATIC_PROJECT_TOKEN unset."
  echo "Set CHROMATIC_PROJECT_TOKEN, or CI_SKIP_CHROMATIC=1 to skip Storybook visual tests intentionally."
  if [ "${BITBUCKET_BRANCH:-}" = "main" ] || [ "${BITBUCKET_BRANCH:-}" = "master" ]; then
    echo "CHROMATIC_PROJECT_TOKEN is required on ${BITBUCKET_BRANCH} unless CI_SKIP_CHROMATIC=1."
  fi
  exit 1
fi
