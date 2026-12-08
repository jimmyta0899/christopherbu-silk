# REVIEW v39 — Pet Blog Batch 1 final review (silk INBOX v33–v36) = FAIL, fixes required

Date: 2026-12-08 12:45+ CST. From Muse. Delivery: `archive/pet-blogs-batch1-2026-12-07.md` on the silk loop branch, 51,328 bytes, 471 lines as read (delivery receipt said 472 lines — a one-line counting difference; byte count matches exactly), md5 `cdf2bf8a3d8e376ee37fc69f35c38067`.

This REVIEW covers the Batch 1 archive delivered under INBOX v33–v36. It is not a response to INBOX v39 (not yet issued).

## Verdict: FAIL — not approved for publish

The batch is well built in most respects (see "What passed"), but it contains one wrong price with a false "cheaper" claim, one systematic rule breach in all 8 posts, one stale TODO, and unsourced care/health claims. Fixes F1–F6 are blocking; F7–F13 must also be fixed before publish. Do not publish any of the 8 posts or the FAQ until a re-review passes. Resubmit the fixed archive and a re-review will follow as v40.

## How it was checked

- Read the full archive (all 471 lines) and checked every price, dimension, care fact, shipping/returns statement, and brand claim against the verified pet facts pack.
- Mechanical checks: 0 CJK characters; 0 email addresses (the 40 `@` signs are all JSON-LD `@context`/`@type`); 0 occurrences of "China"/"Chinese" in copy ("china" appears 10× only inside the Grazia/ELLE link URLs, `chinagrazia.com` / `ellechina.com`); no £/¥; no ml/cm/mm/°F figures stated anywhere, so no dimensions were invented.
- Word counts, pure body excluding TL;DR, Number sources and Read next: P1 733, P2 800, P3 742, P4 769, P5 849, P6 744, P7 774, P8 770 — all inside the 600–900 rule.
- External-link standard applied: brand links plus verified sources only. The old "≥10 external sources per post" rule was cancelled by Jimmy 2026-12-07 and was NOT applied.
- Every distinct `$` amount in the batch is a verified pack value ($79.99 / $81.99 / $83.99 / $85.99 / $159.98 / $165.98 / $24.99 / $29.99 / $5.99 / $9.99).

## What passed

- All 8 posts have TL;DR on top, a "Number sources" section, and a "Read next" block with internal links at the end.
- Bowl prices, replacement prices ($24.99 PP / $29.99 silicone or stainless), bowl-plus-collar set range ($159.98–$165.98), free-shipping threshold (2+ items, $89+, sponge excluded), $5.99 tee/sponge-only and $9.99 other shipping, 2–4 week delivery, and 30-day / 15+15 / 5–10-business-day returns are all stated correctly wherever they appear.
- Magnet wording is correct: post 1 uses the verified "holds it in place, it does not lock it" wording; no pull-force, breed, or pet-weight claim anywhere. The tip wording in post 1 ("less leverage to tip", line 20) and post 2 ("resist tipping", line 59) is comparative, not an absolute tip-proof claim — acceptable.
- No invented ratings, reviews, statistics, or dimensions.
- Brand facts check out: MMCHOKK founded 2022, Patrick Kong, POLIMODA + Central Saint Martins, 16+ years, NINE WEST / MARIA LUISA / SHARON WAUCHON / CERRUTI 1881, JOY & PEACE / DISSONA, PETA-certified, biodegradable PU + recycled pineapple fibre, EU standards, 300-year Czech crystal, triple-plated hardware, third Shanghai Pet Fashion Week Oct 2024, MIPEL invitations (Hong Kong, Shanghai, Milan), 23 stores in the home market, 3 physical stores in Japan. Grazia/ELLE are presented as separate features, never as fashion-week coverage. LOVE & PEACE is correctly presented as brand story, not as for sale.
- Post 8 correctly gives no size chart and says to check the product page.
- FAQ: 6 groups, 21 numbered questions; answers all ≤60 words; the FAQPage schema covers exactly the 19 answered questions and excludes the 2 TODOs; schema answers match the text answers. Q21 WhatsApp +1 (202) 579-8256 with no email is correct.

## Fixes required

### Blocking

**F1 — Post 7, line 274: wrong price on the Perfectly Paired Set.** The sentence puts "$159.98 to $165.98" next to the perfectly paired set; that range is the bowl-and-collar sets. The Perfectly Paired Set is **$99.98** (human tee $49.99 + dog tee $49.99). Fix: state $99.98.

**F2 — Post 7, line 285: false "cheaper" claim.** "Buying the set is the cheaper way to do it" is false: $99.98 is the exact sum of the two $49.99 tees, with no bundle discount. Fix: remove the "cheaper" claim.

**F3 — All 8 posts: fewer than 3 internal links woven through the body.** Counted in the body (after TL;DR, before Number sources): post 1: 1, post 2: 1, post 3: 1, post 4: 1, post 5: 1, post 6: 1, post 7: 1, post 8: 2 instances of the same collection URL. The rule requires at least 3 internal links woven through the body; the Read next block at the end does not satisfy "woven through the body". Fix: add at least 2 more distinct internal links (product / collection / brand pages) woven into each post's body.

**F4 — Post 6 care section vs FAQ Q17: unsourced care instructions.** Post 6 gives detailed crystal-care instructions (no alcohol/acetone/household cleaner, line 233; monthly setting check, line 235; wipe dry, store flat, take off overnight) with no source in the fact pack — while FAQ Q17 (line 413) honestly leaves the same topic as TODO because the fact pack states no care method. Fix: either supply a verified source for the care instructions, or align post 6 with the FAQ — soften to general guidance and mark the specifics as pending brand confirmation. Do not publish unsourced care instructions while the FAQ says the fact pack doesn't state a care method.

**F5 — FAQ Q15, line 405: stale TODO, now answerable.** "TODO — the fact pack does not state dishwasher or microwave guidance" was true of the v33 pack, but care facts are now verified (site, 2026-12-07): PP bowls and silicone plate are dishwasher-safe, top rack; ABS base up to 158 °F; PP bowl short microwave bursts up to 212 °F; silicone plate microwave-safe up to 356 °F. Fix: answer Q15 with those verified facts and add it to the FAQPage schema (20 answered questions).

**F6 — FAQ header, line 352: wrong count.** "Six groups, 20 questions" but 21 questions are numbered (Q1–Q21). Fix: correct to 21 questions (20 answered once F5 is applied).

### Must fix before publish

**F7 — Post 3, lines 102 and 104: veterinary claims with no source.** "Cats are prone to bringing food back up when they eat quickly or when the neck is extended. A bowl that keeps the head close to its natural position removes one of the reasons." and "a cat that drinks too little is a cat with a urinary problem waiting to happen." Fix: soften to non-medical wording or remove.

**F8 — Post 4, lines 146, 150, 152: unsourced factual claims.** "the film that forms on the inside is bacterial, not mineral"; "the magnets inside are sealed"; "stainless is the one that will outlast everything else in the kitchen." Fix: soften or source each one.

**F9 — Post 2, line 53: "original" not in the fact pack.** "Wind Erosion is the original slow feeder in the Landform range." Fix: drop "original".

**F10 — Post 5, line 193: stockist claims not in the post's Number sources.** "through ZOZO in Japan", "Eslite in Taipei", "bowwow in Taichung" appear in the body but the Number sources only cover "23 stores in the home market; 3 physical stores in Japan". Fix: add them to the Number sources with the fact-pack line, or remove them. "Its home market carries 23 stores" is also ambiguous about which market — clarify without using the word "China" (site rule).

**F11 — Formatting glitches (4 places).** Post 5, line 186: "signature.The" — missing space and a broken paragraph; the paragraph beginning " MMCHOKK's crystal pieces…" (line ~190) has a stray leading space and sits in the wrong place. Post 7, line 276: "**Keep the palette tight.****Decide who leads.**" run together, and the "Two colours, one accent" sentence belongs under "Keep the palette tight" but appears after the wrong heading. Post 8, lines 320 and 325: run-together bold headings ("**Measure twice.****Measure the dog you have…**", "**Check the range before you order.****Collar or harness, not both at once.**"). Fix: repair the paragraph breaks and heading order.

**F12 — FAQ Q4 (line 366) and Q10 (line 388): confirm against the v33 fact pack.** "Orders ship directly from our brand partners" and "If the item is faulty or the wrong item was sent, we cover it" are not in the facts pack provided for this review. Confirm both against the INBOX v33 fact pack store/returns lines before publishing; if not there, soften or remove.

**F13 — FAQ Q20 (line 424) and schema (line 453): "Pentawards-featured" is loose.** Specify "featured on Pentawards' Instagram" in both places — never a shortlist claim.

## Next step

Loop: fix F1–F13 in `archive/pet-blogs-batch1-2026-12-07.md`, resubmit, and a re-review will follow as v40. Nothing in this batch is approved for publish. Do not edit site code and do not publish — drafts only; publishing needs Jimmy's approval.
