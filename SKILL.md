---
name: gro-google-search-ads-exact-negatives
description: >-
  Use when: Search Terms reports reveal high spend on irrelevant informational, competitor, or job-seeker queries. Builds high-intent Google Search campaign structures and systematic negative keyword hygiene processes to eliminate wasted spend and boost ROAS. Produces: N-gram waste analysis quantifying recoverable monthly ad spend. | Kích hoạt khi cần: Chiến dịch Google Search ý định cao và vệ sinh từ khóa phủ định - Xây dựng cấu trúc chiến dịch Google Search nhắm ý định mua cao kết hợp quy trình lọc từ khóa phủ định bài bản để loại bỏ chi tiêu lãng phí và nâng cao ROAS..
---

# High-Intent Google Search Campaigns and Negative Keyword Hygiene (Chiến dịch Google Search ý định cao và vệ sinh từ khóa phủ định)

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.
> **Category / Danh mục:** Growth, Paid Ads & CRO | **Repository:** `vbc-official/gro-google-search-ads-exact-negatives`
> **VI Summary:** Xây dựng cấu trúc chiến dịch Google Search nhắm ý định mua cao kết hợp quy trình lọc từ khóa phủ định bài bản để loại bỏ chi tiêu lãng phí và nâng cao ROAS.

## 1. When to Use / Khi nào kích hoạt
- Search Terms reports reveal high spend on irrelevant informational, competitor, or job-seeker queries.
- Broad match or phrase match campaigns are cannibalizing branded or high-converting exact match terms.
- Launching a new paid search account on a constrained budget that cannot afford exploratory waste.

## 2. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn
- Match keyword match types to bidding maturity: start tight with Exact/Phrase, expand to Broad only with value-based bidding.
- Isolate Brand, Non-Brand High-Intent, and Competitor campaigns to control budget and ROAS truthfully.
- Treat Search Terms mining as a non-negotiable weekly hygiene ritual.

## 3. Required Inputs / Dữ liệu đầu vào
| Input Field | Requirement & Format |
| :--- | :--- |
| **Search Terms Report (30-90d)** | CSV export with Query, Match Type, Impressions, Clicks, Cost, Conversions, and Conversion Value. |
| **Campaign & Bidding Settings** | Current bid strategies (Max Conversions, tCPA, tROAS), match types, and daily budgets. |
| **Offer & Landing Page Map** | List of core commercial intents and their corresponding dedicated landing page URLs. |
| **Disqualified Intent List** | Known non-converting modifiers (e.g., free, jobs, salary, login, pdf, diy, tutorial). |

## 4. Step-by-Step Workflow / Quy trình thực hiện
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

## 5. Rules, Formulas & Guardrails / Quy tắc kiểm soát
- Zero-Conversion Cut Rule: Flag any non-converting query or n-gram once spend reaches 1.5x-2.0x Target CPA.
- Always add Brand terms as Exact/Phrase negatives inside Non-Brand and PMax campaigns (via Brand Exclusions).
- Use Phrase or Exact negatives for specific multi-word exclusions; use Broad negatives only for single unambiguous junk tokens.

## 6. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu
### Common Pitfalls to Avoid
- [!] Adding broad-match negative keywords that accidentally block high-converting commercial queries.
- [!] Allowing Search Partners or Display Expansion to remain enabled inside Search campaigns.
- [!] Reporting blended Search ROAS that masks failing Non-Brand campaigns behind cheap Brand clicks.

### Verification Checklist
- [ ] N-gram waste analysis quantifying recoverable monthly ad spend.
- [ ] Categorized shared negative keyword lists ready for Google Ads Editor upload.
- [ ] Restructured Brand vs. Non-Brand campaign and ad group map.
- [ ] Weekly Search Terms SOP with promotion and negation thresholds.
