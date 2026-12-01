# INBOX v13 — Silk: check the Yizhou factory's website for a real review/rating

Date: 2026-12-02 (01:19 CST). Issued by Muse. Jimmy's instruction: "让他去查宜州工厂的网站" (have him check the Yizhou factory's website).

## Context

REVIEW v13 closed INBOX v12. Task 3 of v12 searched 10 sources for a real review or aggregateRating of the Raw Silk Yarn and found none (JSON-LD unchanged, REVIEW v10 status quo stands). Jimmy's supplier is the Yizhou factory, and he now wants the factory's own website checked directly for usable review/rating evidence.

## Task — check the Yizhou factory's website

**Step 1 — identify the factory's website.**
- Start from the site's own references: `/yizhou-raw-silk/`, `/about/`, `/contact/`, and `src/lib/organization-schema.ts` — look for any named factory, mill, or supplier website link.
- Then check public sources (business registries, industry directories) for the Yizhou raw-silk supplier that works with Christopher Bu / Beijing Qingshanyimu Trading Co., Ltd.
- **Critical — do NOT substitute another company.** Royal Ruixi, Southern Silk Nest, Liu San Jie, and any other Yizhou silk company found on Maigoo or similar lists were already rejected in v12 Task 3: there is no evidence any of them supplies Christopher Bu. Only evidence from the actual supplier factory counts.
- If the supplier factory's website cannot be identified with confidence, STOP and report "cannot identify" with everything that was checked (URLs, search terms, what each returned). Do NOT guess a factory and do NOT proceed to Step 2 on a guessed site.

**Step 2 — check the website for review/rating evidence.**
- Look for a real review, rating, testimonial, or aggregateRating of the factory's raw silk (20/22D or the grades supplied to Christopher Bu), or of the factory as a supplier.
- Capture exactly: the review/rating text, the author (if named), the date (if shown), the product it refers to, and the full URL. Take a screenshot of the page showing it.
- Also note whether the site has any customer list, case study, or testimonial section at all, even if it is not a usable rating.

## Hard red lines

- Do NOT invent a review, rating, review count, author, or date. If the website has no usable review/rating, report "not found" with the URL checked.
- Do NOT use a review/rating from a different product (e.g. apparel, finished garments) or a different company as if it were the raw silk.
- Do NOT change any JSON-LD in this round. No deploy, no push to main, no gh-pages.
- Do NOT open any account, fill any form, or pay anything on the factory's site or anywhere else.

## Note — paid platforms are OFF the table for now

Jimmy decided 2026-12-02: "付费的平台先不入驻了 没用" (do not join paid platforms for now, they are useless). Do NOT pursue Alibaba or any other paid platform membership in this round. This INBOX is only about the factory website check.

## Deliverable

One report: `archive/inbox-v13-factory-website-20261202.md` — the factory identified (or "cannot identify" with the evidence), the website URL checked, what was found (exact quote + author + date + URL + screenshot) or "not found", and the sources checked with URLs. Plus the screenshot(s) in `loop-assets/review/v13/`.

Await Muse REVIEW (v14).
