#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function renderFullPlaybook(payload) {
  const val = validateInput(payload || {});
  const out = [
    `# Playbook: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `Ready: ${val.ready} (${val.readinessPercent}%)`,
    "",
    "## Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((s, i) => {
    out.push(`${i + 1}. ${s.stepTitle}`);
    s.actions.forEach((a) => out.push(`   - ${a}`));
  });
  out.push("", "## Rules");
  SKILL_SPEC.rules.forEach((r) => out.push(`- ${r}`));
  return out.join("\n");
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
