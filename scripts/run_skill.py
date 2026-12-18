#!/usr/bin/env python3
"""Python runner and input validator for gro-google-search-ads-exact-negatives."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "328",
  "slug": "gro-google-search-ads-exact-negatives",
  "title": "High-Intent Google Search Campaigns and Negative Keyword Hygiene",
  "description": "Builds high-intent Google Search campaign structures and systematic negative keyword hygiene processes to eliminate wasted spend and boost ROAS.",
  "category": "Growth, Paid Ads & CRO",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Search Terms Report (30-90d)",
      "detail": "CSV export with Query, Match Type, Impressions, Clicks, Cost, Conversions, and Conversion Value."
    },
    {
      "field": "Campaign & Bidding Settings",
      "detail": "Current bid strategies (Max Conversions, tCPA, tROAS), match types, and daily budgets."
    },
    {
      "field": "Offer & Landing Page Map",
      "detail": "List of core commercial intents and their corresponding dedicated landing page URLs."
    },
    {
      "field": "Disqualified Intent List",
      "detail": "Known non-converting modifiers (e.g., free, jobs, salary, login, pdf, diy, tutorial)."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Separate Brand from Non-Brand Traffic",
      "actions": [
        "Verify that branded terms are isolated in their own campaign with strict exact-match negative exclusions in all non-brand campaigns.",
        "Check impression share and CPC inflation on branded terms to prevent overpaying for organic demand."
      ]
    },
    {
      "stepTitle": "Audit Search Terms for Wasted Spend",
      "actions": [
        "Sort queries by Cost descending where Conversions = 0 over the last 60-90 days.",
        "Categorize waste into root-cause n-grams (single words or 2-word phrases) rather than blocking only full strings."
      ]
    },
    {
      "stepTitle": "Build Shared Negative Keyword Lists",
      "actions": [
        "Create account-level negative lists for Universal Junk (jobs, careers, free, support, login) and Competitor Exclusions.",
        "Assign Exact, Phrase, and Broad negative match types deliberately to avoid accidentally blocking valid queries."
      ]
    },
    {
      "stepTitle": "Restructure Ad Groups by Single-Theme Intent",
      "actions": [
        "Group tightly related exact and phrase keywords (5-15 per ad group) sharing one landing page and ad angle.",
        "Align Responsive Search Ad (RSA) headlines with the exact query intent and pin only where compliance requires."
      ]
    },
    {
      "stepTitle": "Establish Weekly Hygiene Cadence",
      "actions": [
        "Schedule a weekly 30-minute Search Terms review to promote winning queries to Exact Match and negate new waste.",
        "Monitor Quality Score components (Expected CTR, Ad Relevance, Landing Page Experience) monthly."
      ]
    }
  ],
  "rules": [
    "Zero-Conversion Cut Rule: Flag any non-converting query or n-gram once spend reaches 1.5x-2.0x Target CPA.",
    "Always add Brand terms as Exact/Phrase negatives inside Non-Brand and PMax campaigns (via Brand Exclusions).",
    "Use Phrase or Exact negatives for specific multi-word exclusions; use Broad negatives only for single unambiguous junk tokens."
  ],
  "pitfalls": [
    "Adding broad-match negative keywords that accidentally block high-converting commercial queries.",
    "Allowing Search Partners or Display Expansion to remain enabled inside Search campaigns.",
    "Reporting blended Search ROAS that masks failing Non-Brand campaigns behind cheap Brand clicks."
  ],
  "checklist": [
    "N-gram waste analysis quantifying recoverable monthly ad spend.",
    "Categorized shared negative keyword lists ready for Google Ads Editor upload.",
    "Restructured Brand vs. Non-Brand campaign and ad group map.",
    "Weekly Search Terms SOP with promotion and negation thresholds."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
