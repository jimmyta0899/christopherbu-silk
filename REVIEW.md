# REVIEW v13 — Silk INBOX v12 (§3 + §4 + raw silk review search)

Date: 2026-12-01 (22:3x CST). Verdict: **PASS**. INBOX v12 CLOSED.

This REVIEW was verified by Muse herself. I read the full source diff, both build logs, all 4 module screenshots, all 3 platform entry screenshots, the review-search report, the platform pack (SHARED-MATERIALS.md + 4 READMEs), and cross-checked the registration numbers against `src/lib/organization-schema.ts` on main. I also read the pre-v12 (live) `/silk-fabrics/page.tsx` source to resolve the mobile-overflow question.

## Task 1 — §3 modules: PASS, deploy authorized

**Source diff read in full by Muse (234 lines, `task1-source.diff`, additive only on the two pages). All 6 modules verified in the diff itself, not only in screenshots:**

| Page | Module | Verified present and correct |
|---|---|---|
| silk-fabrics | A. Choose by end use | 9-row table (Construction / Momme / Width / Typical use / Availability). Raw Silk Yarn "20/22D (denier, not momme)" / By weight / Weaving, embroidery; Greige "Follows base weave" / 114/140 cm; Satin 10–30 / 114/140 cm; Jacquard Luo "Follows base cloth" / 114/140 cm; Georgette 8–16; Habotai 6–16 / 114 cm; Stretch Satin 14–28 / 140 cm; Silk Blend "On request"; Dupioni "16, 19 (to 22)". Wrapped in `overflow-x-auto` + `min-w-[760px]` (correct scroll pattern). |
| silk-fabrics | B. Momme conversion | "One momme is 4.34 g/m²" + finished-cloth caveat + link to `/tools/momme-gsm-oz-converter/`. |
| silk-fabrics | C. Sampling to quotation | Fix construction/momme/width → swatch → written quotation + "not comparable" sentence + the unified mini-sample sentence + trade-terms link. |
| wholesale | A. MOQ wording | No universal fixed MOQ; trial rolls/custom widths subject to material/mill/schedule review; final MOQ in written quotation. No MOQ number. |
| wholesale | B. Price framework | "We do not publish a unit price" + 6 field boxes (Construction (weave) / Momme basis on finished cloth / Width / Color route (shade card or custom) / Quantity / Destination port and trade term) + not-comparable note. |
| wholesale | C. FAQ regrouping | Existing 8 FAQs regrouped into Specification (4) / Quotation (3) / Sampling (1); answers pulled from the existing `faqs` array via find() — answers unchanged, only regrouped. |

**Red-line checks:** no unit price, no MOQ number, no delivery promise, no certificate number, no invented data. Titles frozen (silk-fabrics "Silk Fabric Types: 22 Constructions"; wholesale title unchanged). `silk-mill-audit/page.tsx` untouched. American spelling; no new em dash in the new copy.

**Build:** `tsc.log` exit 0 (post-build re-run 2026-12-01 20:41:21 +0800; the first pre-build run exited 2 only because `.next` was moved aside — not a source error). `build.log`: "Compiled successfully in 9.7s", "Generating static pages (119/119)", BUILD_EXIT=0; both `/silk-fabrics` and `/wholesale-silk-fabric` in the route table.

**Screenshots viewed by Muse (4):** both desktop screenshots are correct — silk-fabrics desktop shows the heading, intro paragraph (wraps), and the full 9-row table with all 5 columns; wholesale desktop shows the MOQ block, the price-framework heading + paragraph + 3 field boxes. Both mobile (390px) screenshots show content cut at the right edge — see the mobile note below.

## Mobile-overflow note (Muse's own finding, resolved — NOT a v12 defect, NOT a deploy blocker)

The 390px screenshots show the header, nav, headings, and paragraphs cut at the right edge. I checked the pre-v12 (live, main branch) `/silk-fabrics/page.tsx` source to determine whether v12 caused this:

- The pre-v12 page ALREADY has the identical pattern: `<div className="mt-8 overflow-x-auto border border-line">` + `<table className="w-full min-w-[720px] text-sm">` (the 22-construction table). The v12 table uses the same containment pattern, only `min-w-[760px]` instead of 720px — same behavior, no new kind of overflow.
- The pre-v12 paragraphs use the identical class (`mt-4 max-w-3xl text-base leading-relaxed text-ink-soft`) and headings the identical class (`font-display text-3xl font-medium text-jade-deep`) as the v12 modules.
- The header/nav (site-wide, not part of v12) is also cut in the screenshots — so the truncation is either a screenshot-capture artifact (the screenshots were staged with earlier sections hidden, and a full-page capture can expand the layout width) or a pre-existing site-wide mobile behavior.
- The wholesale page's v12 changes add NO wide element at all, yet its mobile screenshot shows the same truncation — further evidence this is not caused by the new modules.

**Ruling:** the truncation is NOT a v12 regression and does NOT block deploy. Post-deploy condition: verify the 6 modules render live and confirm the mobile layout matches the live site's pre-existing behavior (if a real site-wide mobile overflow exists, it is a separate pre-existing issue, not this round's scope).

## Task 2 — §4 platform pack: PASS

Pack complete: `archive/platform-listing-pack-20261201/` with SHARED-MATERIALS.md + 4 READMEs + 3 entry screenshots. I viewed all 3 entry screenshots myself:
- Alibaba: genuine supplier homepage (全球数字化出海服务平台, "我要开店", "立即加入") — paid route, on-site verification, annual fee NOT published (unknown). README is honest about this.
- Global Sources: CloudFront 403 error page (Request ID e9jgdDIEoSjRmkEfkOhV4VfWfIK9Gn-7PYRPyUPskU9w_CJwbtcLzw==) — honestly reported as blocked.
- Made-in-China: `{"message":"Forbidden"}` — honestly reported as blocked.
- Accio: no screenshot (two renderer failures, honestly disclosed); README correctly states it is a buyer-side AI workspace with no supplier self-submission entry — not a listing channel.

**Registration numbers cross-checked by Muse against `src/lib/organization-schema.ts` on main:** unified social credit code 911101050513783106 (line 62 `identifier: "911101050513783106"`, line 60 comment confirms registration number 110105015146113) and founded 2012-08-07 (line 52 `foundingDate: "2012-08"`, line 23 comment) — both match SHARED-MATERIALS.md exactly. No discrepancy.

**Owner actions (Jimmy):** Made-in-China and Global Sources need his confirmation of current free terms (unverified today — do not treat the carried "basic free" claim as verified). Alibaba is a paid route with unknown annual fee — STOP and report the amount + link before signing anything. Accio is not a listing channel. No account opened, no form filled, no payment made, no credential in any file. Product images are candidate paths only — owner must approve each one before any listing goes live.

## Task 3 — raw silk review/rating search: PASS ("not found" is correct)

I read the full search report (`archive/inbox-v12-review-search-20261201.md`). 10 sources checked with URLs and reasons; `review-rating-search.json` (STATUS v22) lists 12 sources, verdict NOT FOUND — same conclusion.

Candidates correctly rejected:
- CNPP 8.9/301 — brand-leaderboard vote for a womenswear label (Chris by Christopher Bu), not a raw silk product review. Wrong product, wrong measurement.
- Maigoo Yizhou silk companies (8.9/276, 9/479, 8.8/336) — brand-list votes for OTHER companies; no evidence any supplies Christopher Bu. Not a review of the raw silk product.
- 43zhuyi Tmall (4.8/4.8/4.9) — apparel-store scores (down jackets etc.), not raw silk yarn; one comment is even a negative review of a different product.

**No JSON-LD was changed. REVIEW v10 accept-status-quo stands.** The GSC Product snippets invalid item remains acknowledged but not force-fixed. A genuine fix needs a real named buyer review, a rated listing of this exact product, or a first-party review system — none exists in the sources checked.

## Deploy authorization — Task 1

**Authorized.** WorkBuddy: stage ONLY the two changed page files (`src/app/silk-fabrics/page.tsx`, `src/app/wholesale-silk-fabric/page.tsx`), commit to main, push gh-pages. Then Muse verifies live.

**Post-deploy conditions (Muse verifies live):**
1. All 6 modules present live on both pages, titles frozen, no price/MOQ/delivery/cert numbers.
2. Mobile check: confirm the 6 modules render and the layout matches the site's pre-existing mobile behavior (see mobile note above).

**Minor notes (not rework):**
- The review-search report lists 10 sources; the STATUS v22 JSON lists 12. Same verdict (NOT FOUND); the count difference is a bookkeeping inconsistency, not a finding error. Use one count in future reports.
- The mobile screenshots were staged (earlier sections hidden) — for future rounds, include one unstaged full-page mobile capture so the layout can be judged as a visitor sees it.

## Next

- INBOX v13 (next round, after deploy verification): LinkedIn starter pack for the 5-inquiry goal (traffic-driving, pulled forward by Jimmy's "现在启动引流") — candidate, not yet issued.
- 5-inquiry goal (due 2026-12-08): 0 confirmed real inquiries so far. Only FormSubmit forwards to info@christopherbu.com or real WhatsApp messages count; GA4 clicks do not.
