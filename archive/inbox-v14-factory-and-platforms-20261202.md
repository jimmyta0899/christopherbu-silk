# INBOX v14 report — factory website check + the 11 platforms / stuck registration

Date: 2026-12-02 (01:xx CST). Scope: INBOX v14 (supersedes v13, carries v13 task 1, adds task 2). Status: **status report only**. No registration, login, form, payment or URL submission. No JSON-LD change. No deploy, no push to main, no gh-pages.

## Task 1 — identify the Yizhou supplier factory's website: CANNOT IDENTIFY

**Verdict: cannot identify with confidence. Per INBOX v14 step 1, STOP. Step 2 (check the factory website for reviews) was NOT performed, because there is no verified factory website to check. No factory was guessed.**

### What was checked (in order)

**1. Site's own references — no named factory, no factory website link anywhere:**

| Source | What it says about supply | Named factory / website? |
|---|---|---|
| `src/app/yizhou-raw-silk/page.tsx` | Cites government and standard pages only: hcyzq.gov.cn (Yizhou district gov), mzj.hechi.gov.cn, people.com.cn, gxnews, openstd.samr.gov.cn (GB/T 1797-2008). Methodology line: "Reeled silk is a commodity with published standards, so this page cites the standard rather than a supplier's brochure." The reeling steps are "the standard process, not one mill's line." | None. Deliberately no supplier brochure. |
| `src/app/about/page.tsx` | "sourcing of raw silk, greige fabric and dupioni from mills **across the Yizhou silk district**"; "The mills we work with across this district supply raw silk to luxury houses including Louis Vuitton and Hermès" | None. District-wide plural, no company name. |
| `src/app/contact/page.tsx` | "OEKO-TEX and GOTS certification available directly from local manufacturers on request"; entity Beijing Qingshanyimu Trading Co., Ltd. | None. |
| `src/lib/organization-schema.ts` | sameAs = Instagram / Facebook / LinkedIn only; comment: "industry directories (Europages / Kompass etc.): add real URL after profile approval, do not write before verified." | None. |
| `public/llms.txt` | "Silk is sourced from mills across the Yizhou silk district." | None. |
| `OFFSITE-SUBMISSION-SHEET-2026-11-22.md` / `DIRECTORY-TRACKER-2026-11-28.md` | Yizhou office phone +86-778-3180018, labelled "Yizhou production office", source = owner statement | Not a company name; no website. |

Screenshot: `loop-assets/review/v14/v14-about-mills-generic-20261202.png` shows the live `/about/` page with the generic "mills across the Yizhou silk district" wording.

**2. Public sources — searched, no supply relationship found between any named Yizhou factory and Christopher Bu / Beijing Qingshanyimu:**

| Search | URL / result | Finding |
|---|---|---|
| `0778-3180018` silk Yizhou factory | yellowurl.cn / likuso.com / texindex.com.cn | Phone prefix 0778-318 matches several Yizhou factories (e.g. Maoyuan 0778-3183216/3181218), but no source ties any of them to Christopher Bu. Prefix alone is not proof. |
| Beijing Qingshanyimu + Yizhou + supplier | CNPP brand page `https://www.cnpp.cn/brand/104545.html` | Only the Beijing trading entity and its womenswear brand. No factory partner named. |
| Christopher Bu + Yizhou raw silk supplier factory | christopherbu.com homepage / about / contact; baike.baidu.com | Only the same generic "mills across the district" language. Baidu Baike covers the designer's biography, not silk supply. |
| Yizhou silk companies on directories | Maigoo etc. — Royal Ruixi, Southern Silk Nest, Liu San Jie, Dongfang Silu, Qiyuan, Maoyuan, Tongfu | All rejected per v12 task 3 and INBOX v14: no evidence any supplies Christopher Bu. |

### Conclusion for task 1

The supplier is described only as multiple mills across the Yizhou silk district. No single factory, no factory website, and no verifiable supply relationship to any named company exists in the checked sources. Per the hard red line, no review or rating search was run on a guessed site, and no review/rating was invented. **Result: "cannot identify"; no usable factory review/rating exists to add to JSON-LD. JSON-LD unchanged.**

To unblock: the owner must name the specific factory and give its website, or supply a document that names it. Only then can step 2 be run against a real site.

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

- No review, rating, author or date invented; no factory guessed; step 2 skipped because step 1 failed.
- No JSON-LD change, no deploy, no push to main, no gh-pages.
- No registration, login, form fill, payment, or URL submission. No credential written to any file.
- Screenshots are real files in `loop-assets/review/v14/`; Europages cookie banner partly covers the quick-answer text, so the free claim is also backed by the page title and the GROWTH-DIAGNOSIS quotation of the official help URL.
- The "11 platforms" number is explicitly marked as a reconstruction from the tracker, not a verbatim source phrase.

## Await Muse REVIEW v15.
