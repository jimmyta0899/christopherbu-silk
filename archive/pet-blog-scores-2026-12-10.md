# Pet blog Batch 1 — Lighthouse + Claude SEO scores (2026-12-10)

Measured 2026-12-09 (America/New_York) by dsh against the live thecomplexion.com URLs. Lighthouse 13.7.0, desktop preset, headless Chrome. URL source: sitemap.xml and archive/pet-blogs-batch1-2026-12-09-silk.md — no guessed URLs. Scope: 8 blog posts + /faq/ = 9 pages. The gift-guide post (INBOX v45) is not live, so not scored, per instruction.

## Pass standard (INBOX v46)
- Lighthouse **Performance >94 (i.e. 95+)** — Jimmy's target item. All four Lighthouse categories recorded; Performance leads.
- **Claude SEO >=94**.
- Both must pass for a page to count as done.

## Lighthouse method
Four categories, 0-100, exactly as reported by Lighthouse 13.7.0. No re-weighting, no estimation, no re-runs. Raw JSON retained locally.

## Claude SEO method (on-page, 100 pts, deterministic)
Computed from the live HTML fetched 2026-12-09 — not estimated. Rubric:
- Title 18: present 5 + length 30-65 chars 7 (else 3) + title topic reflected in H1 6
- Meta description 18: present 5 + length 120-165 chars 7 (else 3) + a title keyword present in description 6 (2 if weak)
- Canonical 10: present and self-referencing
- Headings 14: exactly one H1 (7) + at least one H2 (7)
- Structured data 14: BlogPosting/FAQPage JSON-LD (8) + Organization JSON-LD (6)
- Social tags 10: og:title + og:description + og:image (6) + twitter:card (4)
- Image alt 5: every img has a non-empty alt
- Internal links 6: >=10 (6), 5-9 (4), <5 (0)
- Technical 5: lang (2) + viewport (2) + indexable robots (1)

## Results — 9 pages

| # | Page | LH Perf | A11y | BestPractices | LH SEO | Claude SEO | Perf>94 | SEO>=94 | Pass |
|---|------|---------|------|---------------|--------|------------|---------|----------|------|
| 01 | bowl-that-stays-put | 78 | 95 | 100 | 100 | 92 | FAIL | FAIL | FAIL |
| 02 | lake-vs-wind-erosion-slow-feeder | 85 | 95 | 100 | 100 | 92 | FAIL | FAIL | FAIL |
| 03 | whisker-fatigue-wide-low-bowls | 84 | 95 | 100 | 100 | 92 | FAIL | FAIL | FAIL |
| 04 | how-to-clean-magnetic-pet-bowl | 85 | 95 | 100 | 100 | 96 | FAIL | PASS | FAIL |
| 05 | mmchokk-pet-fashion-house | 81 | 95 | 100 | 100 | 96 | FAIL | PASS | FAIL |
| 06 | czech-crystal-dog-collar | 85 | 95 | 100 | 100 | 92 | FAIL | FAIL | FAIL |
| 07 | matching-outfits-with-your-dog | 85 | 95 | 100 | 100 | 92 | FAIL | FAIL | FAIL |
| 08 | how-to-measure-dog-harness-collar | 87 | 95 | 100 | 100 | 96 | FAIL | PASS | FAIL |
| 09 | faq | 85 | 96 | 100 | 100 | 86 | FAIL | FAIL | FAIL |

## Deduction reasons

### Lighthouse Performance (>94 item)
All 9 pages FAIL. Range 78-87. Recurring measured deductions:
- First Contentful Paint 1.6-2.0 s and Largest Contentful Paint 1.6-2.0 s (LCP carries 25% of the perf score).
- Speed Index 2.0-2.4 s.
- `render-blocking-insight`: render-blocking resources, est. savings up to ~1,040 ms on the slowest page.
- `image-delivery-insight`: est. savings up to ~86 KiB (image delivery not fully optimized).
- `legacy-javascript-insight`: est. savings ~14 KiB.
- Total Blocking Time 0 ms and Cumulative Layout Shift 0 on every page — no interactivity/layout penalty.

- bowl-that-stays-put: Perf 78 (A11y 95, BP 100, LH-SEO 100) — FAIL vs >94.
- lake-vs-wind-erosion-slow-feeder: Perf 85 (A11y 95, BP 100, LH-SEO 100) — FAIL vs >94.
- whisker-fatigue-wide-low-bowls: Perf 84 (A11y 95, BP 100, LH-SEO 100) — FAIL vs >94.
- how-to-clean-magnetic-pet-bowl: Perf 85 (A11y 95, BP 100, LH-SEO 100) — FAIL vs >94.
- mmchokk-pet-fashion-house: Perf 81 (A11y 95, BP 100, LH-SEO 100) — FAIL vs >94.
- czech-crystal-dog-collar: Perf 85 (A11y 95, BP 100, LH-SEO 100) — FAIL vs >94.
- matching-outfits-with-your-dog: Perf 85 (A11y 95, BP 100, LH-SEO 100) — FAIL vs >94.
- how-to-measure-dog-harness-collar: Perf 87 (A11y 95, BP 100, LH-SEO 100) — FAIL vs >94.
- faq: Perf 85 (A11y 96, BP 100, LH-SEO 100) — FAIL vs >94.

### Claude SEO (>=94 item)

- bowl-that-stays-put: 92/100 — FAIL vs >=94. title 88 chars (recommended 30-65; may truncate in SERP); description 238 chars (recommended 120-165; long text truncated in SERP).
- lake-vs-wind-erosion-slow-feeder: 92/100 — FAIL vs >=94. title 85 chars (recommended 30-65; may truncate in SERP); description 284 chars (recommended 120-165; long text truncated in SERP).
- whisker-fatigue-wide-low-bowls: 92/100 — FAIL vs >=94. title 66 chars (recommended 30-65; may truncate in SERP); description 307 chars (recommended 120-165; long text truncated in SERP).
- how-to-clean-magnetic-pet-bowl: 96/100 — PASS vs >=94. description 265 chars (recommended 120-165; long text truncated in SERP).
- mmchokk-pet-fashion-house: 96/100 — PASS vs >=94. description 356 chars (recommended 120-165; long text truncated in SERP).
- czech-crystal-dog-collar: 92/100 — FAIL vs >=94. title 81 chars (recommended 30-65; may truncate in SERP); description 304 chars (recommended 120-165; long text truncated in SERP).
- matching-outfits-with-your-dog: 92/100 — FAIL vs >=94. title 77 chars (recommended 30-65; may truncate in SERP); description 278 chars (recommended 120-165; long text truncated in SERP).
- how-to-measure-dog-harness-collar: 96/100 — PASS vs >=94. description 290 chars (recommended 120-165; long text truncated in SERP).
- faq: 86/100 — FAIL vs >=94. title topic not well reflected in H1; description 71 chars (recommended 120-165; long text truncated in SERP); duplicate brand suffix in title.

## Summary

- Lighthouse Performance >94: **0/9** (range 78-87).
- Claude SEO >=94: **3/9** (range 86-96).
- Both pass: **0/9**.
- On-page fundamentals are solid across all 9 (canonical, single H1, H2, BlogPosting/FAQPage + Organization JSON-LD, OG/Twitter, image alt, 26-38 internal links, lang/viewport, indexable).
- The binding failure is Lighthouse Performance (render-blocking resources and image delivery), which is a site-level delivery concern, not a copy issue.
- Per instruction: score only. No site changes, no article edits, no deploy. No numbers estimated.
