#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="328"
SKILL_SLUG="gro-google-search-ads-exact-negatives"
REPO_URL="https://github.com/vbc-official/gro-google-search-ads-exact-negatives.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Search Terms Report (30-90d)" "CSV export with Query, Match Type, Impressions, Clicks, Cost, Conversions, and Conversion Value."
  printf '  - %s: %s\n' "Campaign & Bidding Settings" "Current bid strategies (Max Conversions, tCPA, tROAS), match types, and daily budgets."
  printf '  - %s: %s\n' "Offer & Landing Page Map" "List of core commercial intents and their corresponding dedicated landing page URLs."
  printf '  - %s: %s\n' "Disqualified Intent List" "Known non-converting modifiers (e.g., free, jobs, salary, login, pdf, diy, tutorial)."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] N-gram waste analysis quantifying recoverable monthly ad spend."
  printf '%s\n' "2. [ ] Categorized shared negative keyword lists ready for Google Ads Editor upload."
  printf '%s\n' "3. [ ] Restructured Brand vs. Non-Brand campaign and ad group map."
  printf '%s\n' "4. [ ] Weekly Search Terms SOP with promotion and negation thresholds."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
