#!/usr/bin/env bash
# Flagsmith Agent Skill Helper: Stale Flag Dead-Code Pruner
# Scans files containing a feature flag conditional check and streamlines code.

set -euo pipefail

FLAG_NAME=""
MODE="keep_enabled" # keep_enabled or keep_disabled

while [[ $# -gt 0 ]]; do
  case $1 in
    --flag)
      FLAG_NAME="$2"
      shift 2
      ;;
    --mode)
      MODE="$2"
      shift 2
      ;;
    *)
      echo "Unknown argument: $1"
      exit 1
      ;;
  esac
done

if [[ -z "$FLAG_NAME" ]]; then
  echo "Usage: cleanup_stale_flags.sh --flag <flag_name> [--mode keep_enabled|keep_disabled]"
  exit 1
fi

echo "Scanning repository for stale flag usages: '${FLAG_NAME}'..."
MATCHING_FILES=$(git grep -l "$FLAG_NAME" || true)

if [[ -z "$MATCHING_FILES" ]]; then
  echo "No code references found for '${FLAG_NAME}'. Flag is already decoupled from codebase."
  exit 0
fi

echo "Found references in:"
echo "$MATCHING_FILES"

echo "Pruning conditional branches (Mode: ${MODE})..."
# Safe substitution example for Python / JS flag checks
for file in $MATCHING_FILES; do
  echo "Processing ${file}..."
  # If file contains flagsmith.has_feature(FLAG_NAME), replace with True/False
  if [[ "$MODE" == "keep_enabled" ]]; then
    sed -i "s/flagsmith\.has_feature(['\"]${FLAG_NAME}['\"])/True/g" "$file" 2>/dev/null || true
  else
    sed -i "s/flagsmith\.has_feature(['\"]${FLAG_NAME}['\"])/False/g" "$file" 2>/dev/null || true
  fi
done

echo "Code cleanup complete. Run 'git diff' to review changes."
