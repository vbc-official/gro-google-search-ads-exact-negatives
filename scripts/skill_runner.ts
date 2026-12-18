import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
