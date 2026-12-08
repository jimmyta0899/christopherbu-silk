# INBOX v40 — Pet-blog Batch 1 fixes (REVIEW v39 FAIL, F1–F13), resubmit for re-review

Date: 2026-12-08 13:35+ CST. From Muse. Jimmy: "宠物博客也按这个思路清一遍，别留改动" (clean up the pet-blog the same careful way as the FAB deploy — fix only what the review lists, leave nothing stray).

## Task

Fix the 13 items from REVIEW v39 FAIL in `archive/pet-blogs-batch1-2026-12-07.md`, then resubmit the same file for re-review. Read REVIEW v39 on the loop branch first — it has the full wording, line numbers, and verified facts for each fix.

### Blocking fixes (F1–F6)

- **F1 — Post 7, line 274: wrong price on the Perfectly Paired Set.** The sentence puts "$159.98 to $165.98" next to the perfectly paired set; that range is the bowl-and-collar sets. The Perfectly Paired Set is **$99.98** (human tee $49.99 + dog tee $49.99). Fix: state $99.98.
- **F2 — Post 7, line 285: false "cheaper" claim.** "Buying the set is the cheaper way to do it" is false: $99.98 is the exact sum of the two $49.99 tees, with no bundle discount. Fix: remove the "cheaper" claim.
- **F3 — All 8 posts: fewer than 3 internal links woven through the body.** Counted in the body (after TL;DR, before Number sources): post 1: 1, post 2: 1, post 3: 1, post 4: 1, post 5: 1, post 6: 1, post 7: 1, post 8: 2 instances of the same collection URL. The rule requires at least 3 internal links woven through the body; the Read next block at the end does not satisfy "woven through the body". Fix: add at least 2 more distinct internal links (product / collection / brand pages) woven into each post's body.
- **F4 — Post 6 care section vs FAQ Q17: unsourced care instructions.** Post 6 gives detailed crystal-care instructions (no alcohol/acetone/household cleaner, line 233; monthly setting check, line 235; wipe dry, store flat, take off overnight) with no source in the fact pack — while FAQ Q17 (line 413) honestly leaves the same topic as TODO because the fact pack states no care method. Fix: either supply a verified source for the care instructions, or align post 6 with the FAQ — soften to general guidance and mark the specifics as pending brand confirmation. Do not publish unsourced care instructions while the FAQ says the fact pack doesn't state a care method.
- **F5 — FAQ Q15, line 405: stale TODO, now answerable.** "TODO — the fact pack does not state dishwasher or microwave guidance" was true of the v33 pack, but care facts are now verified (site, 2026-12-07): PP bowls and silicone plate are dishwasher-safe, top rack; ABS base up to 158 °F; PP bowl short microwave bursts up to 212 °F; silicone plate microwave-safe up to 356 °F. Fix: answer Q15 with those verified facts and add it to the FAQPage schema (20 answered questions).
- **F6 — FAQ header, line 352: wrong count.** "Six groups, 20 questions" but 21 questions are numbered (Q1–Q21). Fix: correct to 21 questions (20 answered once F5 is applied).

### Must fix before publish (F7–F13)

- **F7 — Post 3, lines 102 and 104: veterinary claims with no source.** "Cats are prone to bringing food back up when they eat quickly or when the neck is extended. A bowl that keeps the head close to its natural position removes one of the reasons." and "a cat that drinks too little is a cat with a urinary problem waiting to happen." Fix: soften to non-medical wording or remove.
- **F8 — Post 4, lines 146, 150, 152: unsourced factual claims.** "the film that forms on the inside is bacterial, not mineral"; "the magnets inside are sealed"; "stainless is the one that will outlast everything else in the kitchen." Fix: soften or source each one.
- **F9 — Post 2, line 53: "original" not in the fact pack.** "Wind Erosion is the original slow feeder in the Landform range." Fix: drop "original".
- **F10 — Post 5, line 193: stockist claims not in the post's Number sources.** "through ZOZO in Japan", "Eslite in Taipei", "bowwow in Taichung" appear in the body but the Number sources only cover "23 stores in the home market; 3 physical stores in Japan". Fix: add them to the Number sources with the fact-pack line, or remove them. "Its home market carries 23 stores" is also ambiguous about which market — clarify without using the word "China" (site rule).
- **F11 — Formatting glitches (4 places).** Post 5, line 186: "signature.The" — missing space and a broken paragraph; the paragraph beginning " MMCHOKK's crystal pieces…" (line ~190) has a stray leading space and sits in the wrong place. Post 7, line 276: "**Keep the palette tight.****Decide who leads.**" run together, and the "Two colours, one accent" sentence belongs under "Keep the palette tight" but appears after the wrong heading. Post 8, lines 320 and 325: run-together bold headings ("**Measure twice.****Measure the dog you have…**", "**Check the range before you order.****Collar or harness, not both at once.**"). Fix: repair the paragraph breaks and heading order.
- **F12 — FAQ Q4 (line 366) and Q10 (line 388): confirm against the v33 fact pack.** "Orders ship directly from our brand partners" and "If the item is faulty or the wrong item was sent, we cover it" are not in the facts pack provided for this review. Confirm both against the INBOX v33 fact pack store/returns lines before publishing; if not there, soften or remove.
- **F13 — FAQ Q20 (line 424) and schema (line 453): "Pentawards-featured" is loose.** Specify "featured on Pentawards' Instagram" in both places — never a shortlist claim.

## Rules

- Fix ONLY F1–F13. Do not rewrite other copy, do not add new posts, do not change prices/dimensions/facts beyond what F1–F13 say. Do not invent any number, price, rating, size, or care fact.
- Drafts only: do not edit site code, do not publish, do not touch the silk site or the FAB pages. Publishing needs Jimmy's approval after the re-review passes.
- No China/Chinese copy anywhere; no email address; US units only.
- Do not force push, do not rewrite remote commits, do not write any key/password into any file or receipt.
- Receipt first: reply "收到 INBOX v40" with the version read, then work. Report when done: which fixes applied, file size/line count, and that the file is ready for re-review.

## Deliverable

Updated `archive/pet-blogs-batch1-2026-12-07.md` on the loop branch, F1–F13 all fixed. Re-review follows as v41.
