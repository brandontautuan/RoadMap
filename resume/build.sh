#!/usr/bin/env bash
#
# Compile resume .tex files into PDFs using pdflatex.
#
# Usage:
#   ./build.sh                  # compile all *.tex in this directory
#   ./build.sh BrandonTautuanSWE   # compile a specific file (with or without .tex)
#   ./build.sh clean            # remove aux/log/out/pdf build artifacts
#
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

AUX_EXTS=(aux log out fls fdb_latexmk synctex.gz toc)

clean() {
  echo "Cleaning build artifacts..."
  for ext in "${AUX_EXTS[@]}"; do
    find . -maxdepth 1 -type f -name "*.${ext}" -print -delete
  done
  echo "Done."
}

compile_one() {
  local input="$1"
  # Strip any trailing .tex the caller passed
  local base="${input%.tex}"
  local tex_file="${base}.tex"

  if [[ ! -f "$tex_file" ]]; then
    echo "ERROR: $tex_file not found." >&2
    return 1
  fi

  echo "==> Compiling $tex_file"
  # Run twice so cross-references / TOC settle (harmless for these resumes).
  pdflatex -interaction=nonstopmode -halt-on-error "$tex_file" >/dev/null
  pdflatex -interaction=nonstopmode -halt-on-error "$tex_file" >/dev/null

  # Remove aux/log files, keep the PDF.
  for ext in "${AUX_EXTS[@]}"; do
    rm -f "${base}.${ext}"
  done

  if [[ -f "${base}.pdf" ]]; then
    echo "    -> ${base}.pdf"
  else
    echo "    !! ${base}.pdf was not produced" >&2
    return 1
  fi
}

if ! command -v pdflatex >/dev/null 2>&1; then
  echo "ERROR: pdflatex not found in PATH. Install MacTeX (https://tug.org/mactex/) or BasicTeX." >&2
  exit 1
fi

if [[ "${1:-}" == "clean" ]]; then
  clean
  # Also remove generated PDFs on explicit clean.
  find . -maxdepth 1 -type f -name "*.pdf" -print -delete
  exit 0
fi

if [[ $# -eq 0 ]]; then
  shopt -s nullglob
  files=( *.tex )
  shopt -u nullglob
  if [[ ${#files[@]} -eq 0 ]]; then
    echo "No .tex files found in $SCRIPT_DIR" >&2
    exit 1
  fi
  for f in "${files[@]}"; do
    compile_one "$f"
  done
else
  for arg in "$@"; do
    compile_one "$arg"
  done
fi

echo "All requested files compiled."
