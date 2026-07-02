#!/usr/bin/env bash
#
# Open the most recently generated k6 HTML report.
#
set -euo pipefail

PKG_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$PKG_DIR"

shopt -s globstar nullglob 2>/dev/null || true
files=(results/**/*.html)

if [[ ${#files[@]} -eq 0 ]]; then
  echo "No HTML reports found under results/. Run a test first (e.g. yarn test:smoke)." >&2
  exit 1
fi

latest="$(ls -t "${files[@]}" | head -n1)"
echo "Opening ${latest}"
open "$latest" 2>/dev/null || xdg-open "$latest" 2>/dev/null || echo "$latest"
