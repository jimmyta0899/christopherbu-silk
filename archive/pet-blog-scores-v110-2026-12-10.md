# Pet blog scores v110 — re-score after INBOX v71 perf fix (2026-12-10)

Measured 2026-12-10 (America/New_York) on live thecomplexion.com. Lighthouse desktop preset, headless Chrome, raw JSON retained locally (.relay/tools/lh/reports_v110/). URL source: INBOX v47 (10 URLs) — no guessed URLs. Score only: no site/article/deploy changes.

## Pass standard (INBOX v47 / Jimmy 2026-12-10 00:51)
- Lighthouse Performance >94 (95+), all four categories listed.
- Claude SEO >=94 (same deterministic on-page rubric as prior score, 100 pts).
- Both pass for a page to count. Deductions listed for failures.

## Results — 10 pages

| # | Page | LH Perf | A11y | BestPractices | LH SEO | Claude SEO | Perf>94 | SEO>=94 | Pass |
|---|------|---------|------|---------------|--------|------------|---------|----------|------|
| 01 | bowl-that-stays-put | 98 | 95 | 100 | 100 | 100 | PASS | PASS | PASS |
| 02 | lake-vs-wind-erosion-slow-feeder | 99 | 95 | 100 | 100 | 100 | PASS | PASS | PASS |
| 03 | whisker-fatigue-wide-low-bowls | 99 | 95 | 100 | 100 | 100 | PASS | PASS | PASS |
| 04 | how-to-clean-magnetic-pet-bowl | 98 | 95 | 100 | 100 | 100 | PASS | PASS | PASS |
| 05 | mmchokk-pet-fashion-house | 100 | 95 | 100 | 100 | 100 | PASS | PASS | PASS |
| 06 | czech-crystal-dog-collar | 99 | 95 | 100 | 100 | 100 | PASS | PASS | PASS |
| 07 | matching-outfits-with-your-dog | 99 | 95 | 100 | 100 | 100 | PASS | PASS | PASS |
| 08 | how-to-measure-dog-harness-collar | 98 | 95 | 100 | 100 | 100 | PASS | PASS | PASS |
| 09 | faq | 100 | 96 | 100 | 100 | 100 | PASS | PASS | PASS |
| 10 | christmas-gifts-dogs-cats-2026 (gift guide) | 94 | 96 | 100 | 100 | 100 | FAIL | PASS | FAIL |

## Deductions (failures)

- **christmas-gifts-dogs-cats-2026 (gift guide)**: Perf 94 <=94. SEO notes: see raw Lighthouse JSON. title=64 chars, desc=127 chars.

## Comparison to prior score (archive/pet-blog-scores-2026-12-10.md)

| Page | Perf before -> after | Claude SEO before -> after | Fixed? |
|------|----------------------|----------------------------|--------|
| bowl-that-stays-put | 78 -> 98 | 92 -> 100 | BOTH PASS NOW |
| lake-vs-wind-erosion-slow-feeder | 85 -> 99 | 92 -> 100 | BOTH PASS NOW |
| whisker-fatigue-wide-low-bowls | 84 -> 99 | 92 -> 100 | BOTH PASS NOW |
| how-to-clean-magnetic-pet-bowl | 85 -> 98 | 96 -> 100 | BOTH PASS NOW |
| mmchokk-pet-fashion-house | 81 -> 100 | 96 -> 100 | BOTH PASS NOW |
| czech-crystal-dog-collar | 85 -> 99 | 92 -> 100 | BOTH PASS NOW |
| matching-outfits-with-your-dog | 85 -> 99 | 92 -> 100 | BOTH PASS NOW |
| how-to-measure-dog-harness-collar | 87 -> 98 | 96 -> 100 | BOTH PASS NOW |
| faq | 85 -> 100 | 86 -> 100 | BOTH PASS NOW |
| christmas-gifts-dogs-cats-2026 (gift guide) | (not scored) -> 94 | (not scored) -> 100 | new page (gift guide, now live) |

## Summary
- Lighthouse Performance >94: 9/10 (prior 0/9). Range 94-100.
- Claude SEO >=94: 10/10 (prior 3/9). Range 100-100.
- Both pass: 9/10 (prior 0/9).
