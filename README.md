# High-Intent Google Search Campaigns and Negative Keyword Hygiene (Chiến dịch Google Search ý định cao và vệ sinh từ khóa phủ định)

> **Category / Danh mục:** Growth, Paid Ads & CRO | **Repository:** `vbc-official/gro-google-search-ads-exact-negatives` | **License:** MIT

- **EN:** Builds high-intent Google Search campaign structures and systematic negative keyword hygiene processes to eliminate wasted spend and boost ROAS.
- **VI:** **Chiến dịch Google Search ý định cao và vệ sinh từ khóa phủ định** - Xây dựng cấu trúc chiến dịch Google Search nhắm ý định mua cao kết hợp quy trình lọc từ khóa phủ định bài bản để loại bỏ chi tiêu lãng phí và nâng cao ROAS.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **High-Intent Google Search Campaigns and Negative Keyword Hygiene** (**Chiến dịch Google Search ý định cao và vệ sinh từ khóa phủ định**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Search Terms reports reveal high spend on irrelevant informational, competitor, or job-seeker queries.
- Broad match or phrase match campaigns are cannibalizing branded or high-converting exact match terms.
- Launching a new paid search account on a constrained budget that cannot afford exploratory waste.

**Sample Prompts (EN / VI):**
- *"Use `gro-google-search-ads-exact-negatives` to execute High-Intent Google Search Campaigns and Negative Keyword Hygiene for my current project."*
- *"Áp dụng skill `gro-google-search-ads-exact-negatives` (Chiến dịch Google Search ý định cao và vệ sinh từ khóa phủ định) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for High-Intent Google Search Campaigns and Negative Keyword Hygiene."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Match keyword match types to bidding maturity: start tight with Exact/Phrase, expand to Broad only with value-based bidding.
- Isolate Brand, Non-Brand High-Intent, and Competitor campaigns to control budget and ROAS truthfully.
- Treat Search Terms mining as a non-negotiable weekly hygiene ritual.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Search Terms Report (30-90d)** | CSV export with Query, Match Type, Impressions, Clicks, Cost, Conversions, and Conversion Value. |
| **Campaign & Bidding Settings** | Current bid strategies (Max Conversions, tCPA, tROAS), match types, and daily budgets. |
| **Offer & Landing Page Map** | List of core commercial intents and their corresponding dedicated landing page URLs. |
| **Disqualified Intent List** | Known non-converting modifiers (e.g., free, jobs, salary, login, pdf, diy, tutorial). |

**Sample JSON Payload (`input.json`):**
```json
{
  "Search Terms Report (30-90d)": "<CSV export with Query, Match Type, Impressions, >",
  "Campaign & Bidding Settings": "<Current bid strategies (Max Conversions, tCPA, t>",
  "Offer & Landing Page Map": "<List of core commercial intents and their corres>",
  "Disqualified Intent List": "<Known non-converting modifiers (e.g., free, jobs>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Separate Brand from Non-Brand Traffic
  - Verify that branded terms are isolated in their own campaign with strict exact-match negative exclusions in all non-brand campaigns.
  - Check impression share and CPC inflation on branded terms to prevent overpaying for organic demand.

### Step 2: Audit Search Terms for Wasted Spend
  - Sort queries by Cost descending where Conversions = 0 over the last 60-90 days.
  - Categorize waste into root-cause n-grams (single words or 2-word phrases) rather than blocking only full strings.

### Step 3: Build Shared Negative Keyword Lists
  - Create account-level negative lists for Universal Junk (jobs, careers, free, support, login) and Competitor Exclusions.
  - Assign Exact, Phrase, and Broad negative match types deliberately to avoid accidentally blocking valid queries.

### Step 4: Restructure Ad Groups by Single-Theme Intent
  - Group tightly related exact and phrase keywords (5-15 per ad group) sharing one landing page and ad angle.
  - Align Responsive Search Ad (RSA) headlines with the exact query intent and pin only where compliance requires.

### Step 5: Establish Weekly Hygiene Cadence
  - Schedule a weekly 30-minute Search Terms review to promote winning queries to Exact Match and negate new waste.
  - Monitor Quality Score components (Expected CTR, Ad Relevance, Landing Page Experience) monthly.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Zero-Conversion Cut Rule: Flag any non-converting query or n-gram once spend reaches 1.5x-2.0x Target CPA.
- Always add Brand terms as Exact/Phrase negatives inside Non-Brand and PMax campaigns (via Brand Exclusions).
- Use Phrase or Exact negatives for specific multi-word exclusions; use Broad negatives only for single unambiguous junk tokens.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Adding broad-match negative keywords that accidentally block high-converting commercial queries.
- [!] Allowing Search Partners or Display Expansion to remain enabled inside Search campaigns.
- [!] Reporting blended Search ROAS that masks failing Non-Brand campaigns behind cheap Brand clicks.

### Verification Checklist
- [ ] N-gram waste analysis quantifying recoverable monthly ad spend.
- [ ] Categorized shared negative keyword lists ready for Google Ads Editor upload.
- [ ] Restructured Brand vs. Non-Brand campaign and ad group map.
- [ ] Weekly Search Terms SOP with promotion and negation thresholds.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/gro-google-search-ads-exact-negatives.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\gro-google-search-ads-exact-negatives` (Windows) or `~/.gemini/config/plugins/gro-google-search-ads-exact-negatives` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/gro-google-search-ads-exact-negatives/` into `.agents/skills/gro-google-search-ads-exact-negatives` or `.claude/skills/gro-google-search-ads-exact-negatives`.

### Repository Layout / Cấu trúc tệp
```text
gro-google-search-ads-exact-negatives/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/gro-google-search-ads-exact-negatives/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
