# INBOX v14 report — factory website check + the 11 platforms / stuck registration

Date: 2026-12-02 (01:xx CST). Scope: INBOX v14 (supersedes v13, carries v13 task 1, adds task 2). Status: **status report only**. No registration, login, form, payment or URL submission. No JSON-LD change. No deploy, no push to main, no gh-pages.

## Task 1 — factory website check: supplier identity CORRECTED, website checked, NO review/rating found

**Correction first.** The first draft of this report answered "cannot identify factory". That was wrong and is retracted. The supplier side was already confirmed and documented on 2026-11-07 in `sprint-kit/supplier-dossier-2026-11-07.md` (internal single source of truth) and `sprint-kit/ai-seo-plan-2026-11-06.md` §9. The owner's 2026-11-07 ruling, recorded verbatim in the dossier section 1.2: **"宜州所有的工厂都是我们的供应商" (all factories in Yizhou are our suppliers)**. The business is a district-level source integrator, not an agent for one named mill. Publicly the rule is "district only, never name a factory". My draft ignored that file, treated confirmed suppliers as unverified outsiders, and wrongly asked the owner to name a factory. This chapter supersedes it.

### Which suppliers are confirmed (internal source; do NOT name publicly)

| Supplier | Legal entity | Evidence | Website |
|---|---|---|---|
| Dongfang Silu | 河池市东方丝路丝绸有限责任公司, GOTS-30270 holder, Guangxi Hengye group | verified: GOTS public database, industry press, business registry | No working international site (gxhysilk.com failed HTTPS on 2026-11-07) |
| Jialian / YINSHINE | 广西嘉联丝绸, export brand YINSHINE | verified: yinshinesilk.com measured 2026-11-07 | **https://yinshinesilk.com** — the only supplier with a modern website |
| Hongji | full name still blank | name only, no first-hand data | none |

The public website correctly names no factory: `/about/` says "mills across the Yizhou silk district", which is the approved district-level wording, not evidence of missing knowledge. `organization-schema.ts` sameAs has no supplier URL by design. The site's own source files are NOT the place to look for supplier identity; the internal dossier is.

### Step 2 — checked the identified supplier website for review/rating evidence

Checked all on 2026-12-02, read-only:

| URL | What it contains | Review / rating / testimonial / aggregateRating found? |
|---|---|---|
| `https://yinshinesilk.com/` | Company profile: YINSHINE is Jialian Silk's export brand, est. 2003; 4,900+ acres, 34 rapier looms, 1M+ m fabric/yr, 700+ staff; certification badges; product categories; "How We Work"; buyer pain-point section | **None.** No star rating, no customer review text, no named buyer case study, no testimonial section. |
| `https://yinshinesilk.com/pages/raw-silk` | 6A raw silk spec table: 13/19/20/22D, max 11% moisture, natural white, bales/cartons; traceability and sampling paragraphs | **None.** |
| `https://yinshinesilk.com/pages/why-us` | Five sourcing-risk sections, four product lines, compliance documents, cooperation modes, "Reference MOQ: 10 pcs/SKU" | **None.** No customer list or case study section either. |

HTML-level check of the homepage: no `aggregateRating`, no review widget (jdgm / yotpo / stamped / loox / okendo / reviews.io all absent). Every "review" string in visible text is the verb meaning "to assess" (e.g. "options are reviewed for technical feasibility", "quality checkpoints ... support review", "GOTS Scope Available for Review"), not a buyer review. The earlier raw grep hits on "star"/"review" came from Shopify inline script noise, not review markup.

Screenshot note: two headless captures of yinshinesilk.com ended in "Abnormal renderer termination", so no screenshot is claimed for those pages. The full page text was retrieved successfully and is the evidence used here. The about-page screenshot `v14-about-mills-generic-20261202.png` remains valid evidence that the public site uses the approved district-level wording.

### Conclusion for task 1 (corrected)

Supplier identity is known (district-level, all Yizhou mills available; three internally confirmed, only YINSHINE has a website). The one supplier website that exists was checked for review/rating evidence and **none exists**: no ratingValue, no reviewCount, no review text, no named buyer testimonial, no customer case-study section. Therefore **no genuine rating or review can be added to the raw silk Product JSON-LD from a supplier source. JSON-LD unchanged.** This matches the v12 task 3 conclusion ("not found") and REVIEW v13's acceptance of the status quo; it does not force a fix.

To change this outcome, the owner would have to supply a real third-party or buyer review of this raw silk with text, author and date, or a rated listing of this exact product. No guessing and no borrowing from another product or seller.

## Task 2 — the 11 platforms and the stuck registration

### 2.1 Which 11 platforms, and where the list came from

No single file contains the literal phrase "11 platforms". The list is reconstructed from `sprint-kit/DIRECTORY-TRACKER-2026-11-28.md` (directory tracker, built 2026-11-28 by reading the 11-22 / 11-23 / 11-28 logs and GEO reports). That tracker states "7 directories + 1 completed item" and puts four generic directories in one row. Expanding that row gives 11 individual platforms:

| # | Platform | Tracker status | Fee basis (from GROWTH-DIAGNOSIS-2026-11-22.md) |
|---|---|---|---|
| 1 | **Europages** | Account created, form NOT submitted — stuck | Free standard profile (official help page) |
| 2 | Kompass | Zero action | Free basic listing; full contact details paid from EUR 299/yr (unverified price) |
| 3 | Fibre2Fashion | Zero action | Free basic; selling offer free, 48h listing; buyer contact paid |
| 4 | wlw (Wer liefert was) | Zero action, entry unverified | Free basic; paid from EUR 299/mo (unverified) |
| 5 | IndiaMART | Zero action, overseas path unverified | Free listing claimed |
| 6 | Thomasnet | Zero action, China applicability unverified | Not verified |
| 7 | Manta | Zero action, low priority | Generic directory |
| 8 | Hotfrog | Zero action, low priority | Generic directory |
| 9 | Brownbook | Zero action, low priority | Generic directory |
| 10 | Cylex | Zero action, low priority | Generic directory |
| 11 | LinkedIn company page | **DONE and live** | Free |

Rows 7-10 are the tracker's single "generic directories (Manta / Hotfrog / Brownbook / Cylex)" row. That row being one line and the tracker saying "7 + 1" is why the number 11 is not written anywhere verbatim. This is a reconstruction, flagged as such, not a claimed exact quote.

Related but separate lists in `GROWTH-DIAGNOSIS-2026-11-22.md`: 5 free-submit directories (items 1-5 above), 4 vertical directories (Textile Directory, Textile Pages, Textile Infomedia, Textile Inside) never opened or verified, and 4 paid membership bodies (China Silk Association, CCCT, AAPN, SEAMS). Those were candidates, not the tracker's 11. Do not merge them into the count.

### 2.2 The "euro" one

**Europages.** Confirmed: `OFFSITE-SUBMISSION-SHEET-2026-11-22.md` §1 is titled "Europages"; `organization-schema.ts` comment names "Europages / Kompass"; the tracker row 1 is Europages. Official help page `https://help.europages.com/en/supplier/can-i-register-my-company-on-ep-for-free` is titled "Can I register my company on europages for free?" with quick answer beginning "Yes, you can register your company on europages for free". Screenshot: `loop-assets/review/v14/v14-europages-free-help-20261202.png`.

Its status: account created on 11-22 (Derrick Tang / info@christopherbu.com), company-profile fields filled and checked, **form never submitted**. It is not a finished backlink or sameAs entry. `organization-schema.ts` sameAs still has no Europages URL, correctly.

### 2.3 Which registration is stuck, exactly where, and why

**Platform: Europages.** Stuck at the company-profile / email-verification step on 2026-11-22. Exact blockers, from the 11-22 log and the tracker:

1. The first verification code `872281` was typed into only 5 of the 6 boxes (entered as 87228); submission reported invalid / already used.
2. `Resend` produced the same code `872281`, not a fresh one. Re-entering the full 6 digits still failed, judged consumed/locked by the first submit.
3. The `Country` dropdown had a z-index problem and could not be clicked open. The GEO report's own words: "不能算已完成外链" (cannot count as a completed backlink).

Nothing was submitted. No later log (11-23 through 12-02) records a retry, so it is still stuck.

### 2.4 What is needed to finish, and who provides it

- A **fresh registration session** at Europages: tracker next-step says "Back to registration" to obtain a new verification code; do not keep retrying on the stale page.
- Type the 6-digit code **one box at a time** (the 11-22 lesson: bulk typing only filled the first box).
- For `Country`: try keyboard selection or a different browser if the dropdown still will not respond.
- **Jimmy's approval** to redo the registration: the tracker approval checkbox "☐ 重走注册" is still unticked. This round did not register, log in or start it.
- Verification email access: on 11-22 the code was readable in the Gmail forward (`chris@christopherbu.com`) from the `info@christopherbu.com` account. Access depends on Jimmy's existing mailbox session; no credential is stored in any file.

### 2.5 Is it a paid platform?

**No.** Europages has a free standard profile per its own help page (screenshot above). Paid tiers exist but registration itself is free. Jimmy's 2026-12-02 decision "paid platforms off the table for now" therefore does **not** block Europages. It remains available pending his go-ahead to redo the registration. By contrast, Kompass full contact data, wlw and Alibaba are paid routes — those stay stopped.

## Red-line self-check

- No review, rating, author or date invented; no factory guessed. Supplier identity taken from the 2026-11-07 internal dossier, not from public-directory guesswork. Task 1 step 2 was carried out against the one confirmed supplier website (yinshinesilk.com) and returned "not found".
- No JSON-LD change, no deploy, no push to main, no gh-pages.
- No registration, login, form fill, payment, or URL submission. No credential written to any file.
- Screenshots: the about-page and Europages help-page captures are real files in `loop-assets/review/v14/`. Two headless captures of yinshinesilk.com failed with renderer termination; no screenshot is claimed for that site, the page text is the evidence. Europages cookie banner partly covers the quick-answer text, so the free claim is also backed by the page title and the GROWTH-DIAGNOSIS quotation of the official help URL.
- The "11 platforms" number is explicitly marked as a reconstruction from the tracker, not a verbatim source phrase.

## Await Muse REVIEW v15.
