# INBOX v16 report — 11 platforms, executed (free listings only)

Date: 2026-12-02 (02:46 to 06:00 CST). Round two: the first draft was written before Jimmy finished the email verifications and before Fibre2Fashion went live. This version records what actually happened after he confirmed the verifications.

Final status: **6 created or live** (Europages profile, Fibre2Fashion account, Hotfrog listing, Brownbook listing, Kompass/KSales account, LinkedIn), **1 blocked by platform geography** (wlw, DACH-only), **1 dead domain** (Cylex), **1 free path confirmed but not reachable for a China new company** (Thomasnet), **2 not verified** (IndiaMART 403, Manta not attempted). Brownbook and Kompass/KSales registrations were completed by Jimmy himself after the automated paths were blocked; the assistant verified and finished the onboarding where applicable.

## Results, one by one

### 1. Europages — DONE (company profile created)

- The account was already registered on 11-22; the blocker was always the company profile, not the account. Re-registering returned "This email is already registered".
- Logged in with the existing account (6-digit email code; Jimmy opened the email himself, the assistant did not read the mailbox). Password typed in browser only, not written to any file.
- Company profile created with verified data only:
  - Beijing Qingshanyimu Trading Co., Ltd. / Export Manager / https://www.christopherbu.com
  - Baiyue Chuntian, No. 1704 Culture and Art New Street, Gaobeidian / 100124 / Beijing / CN
  - Description: the approved OFFSITE-SUBMISSION-SHEET section 4 English profile, em dashes removed. **Confirmed present on the live profile**: the "About your business" section shows the full text ("Christopher Bu supplies mulberry raw silk yarn, greige silk fabric and nine finished silk fabrics from Yizhou, Guangxi, China...").
  - Industries saved and visible on the profile page: Industrial & Manufacturing, Business Services & Operations.
- Page state: "Member since November 2026". The blue verification panel reads **"You're only 75% away from verification!"** and "Complete your profile to get verified" — that means the profile is roughly 25% complete with 75% still remaining, NOT "75% verified". (Correcting the earlier misreading.)
- Remaining for full verification: company logo (needs per-image approval) and phone verification (needs the SMS code on a phone).
- URL: https://www.europages.co.uk/en/user-frontend/profile
- Evidence: `v16-europages-profile-final-state-20261202.png` (**the one to look at**: shows the full About text, both saved Industries, the "You're only 75% away from verification!" panel and the still-unverified phone), `v16-europages-profile-with-description-20261202.png`, `v16-europages-profile-created-20261202.png` (pre-submission, About empty), `v16-europages-email-code-step-20261202.png`

### 2. Fibre2Fashion — DONE (account created, dashboard reached)

- Free basic tier confirmed on the page: "Join as a basic member... It's simple and free", "Post buying and selling offers for free".
- Email verification link clicked by Jimmy; registration form then completed with verified data:
  - Derrick Tang / Beijing Qingshanyimu Trading Co., Ltd.
  - Address: Baiyue Chuntian, No. 1704 Culture and Art New Street, Gaobeidian, Chaoyang District, Beijing 100124, China
  - Country: China, City: Beijing, Phone: 18612933714
  - Job Title: Manager / Senior Manager; Job Function: Marketing / Sales
  - Business Industry: Yarn; Business Type: Manufacturer / Exporter
  - Website: https://www.christopherbu.com
- Landed on the Business Dashboard (`https://dashboard.fibre2fashion.com`). Jimmy confirmed "f2f 已经在操作界面了".
- Evidence: `v16-fibre2fashion-verify-email-step-20261202.png`

### 3. Hotfrog — DONE, listing LIVE (free tier, unclaimed)

- Account: Derrick Tang / info@christopherbu.com, email verification completed by Jimmy.
- Business listing submitted at `/admin/add` with verified data only:
  - Trading Name: Christopher Bu / Building No: 1704
  - Address 1: Baiyue Chuntian, Culture and Art New Street / Address 2: Gaobeidian / Address 3: Chaoyang District
  - Town/City: Beijing / State: Beijing / ZIP: 100124
  - Category: **Textiles** (selected from Hotfrog's own category autocomplete)
  - Contact number: +86 186 1293 3714 / Email: info@christopherbu.com / Website: https://www.christopherbu.com
- Submission returned **"Thanks for adding your business!"**. The public page is reachable without claiming: `https://www.hotfrog.com/company/AaIzqAKFcFKAB8prdxJpgQ/christopher-bu/beijing/textiles`.
- **Managed listing content (free, editable after submission):**
  - Description added: title "Silk yarn and silk fabric supply from Yizhou, China" plus a 690-character body based on the approved OFFSITE section 4 profile, em dashes removed.
  - Eight tags: raw silk yarn, greige silk fabric, mulberry silk, dupioni silk, silk satin, jacquard luo, georgette silk, habotai silk.
  - **Three social accounts added and confirmed rendering on the live page: Instagram, Facebook, LinkedIn** (URLs taken from `site-config.ts`, the same three used on the website).
- **Bug found and fixed during this pass:** the listing carried a second phone number `+86 778 318 0018` that was never entered deliberately. It has been deleted; the live page now shows only `+86 186 1293 3714`. Verified on the public page after a cache-busting reload.
- **Site attribution is Hotfrog USA** (dashboard shows a US flag; the add-business form has no country field, so the country comes from the subdomain, not from user input). Hotfrog runs ~40 independent country sites; the UK/Europe equivalents (hotfrog.co.uk, .de, .fr, .it, .es) are separate sites with **separate accounts** and require a local address and postcode, so a Beijing address cannot be listed there without inventing data.
- **Logo and Images is a Premium Feature on this account.** In the admin sidebar it is rendered as a disabled item titled "Premium Feature", together with Videos, Special Offers, Payment Methods, Reviews, Testimonials, Articles, Documents and FAQs. Logo upload only opens after the paid Claim. Nothing was purchased and no claim was submitted.
- Evidence: `v16-hotfrog-live-page-with-social-20261202.png` (**the one to look at**: live page with one phone number and all three socials), `v16-hotfrog-account-created-verify-email-20261202.png`, `v16-hotfrog-business-added-thanks-20261202.png`, `v16-hotfrog-dashboard-pending-us-20261202.png`

### 4. LinkedIn company page — VERIFIED LIVE (not recreated)

- https://www.linkedin.com/company/christopherbu/ loads publicly: "Christopher Bu", Textile Manufacturing, 11-50 employees, Privately Held, website christopherbu.com.

### 5. wlw (Wer liefert was) — BLOCKED: platform only accepts DACH companies

- Registration at wlw.de shares the Visable account system with Europages (same form, same "email already registered" response).
- Logged in successfully, reached "Create your company profile", filled company name, VAT, street, address line, postal code, city, email, website, phone.
- **The "Country of company registration" dropdown contains only three options: Germany, Austria, Switzerland.** There is no China and no way to enter another country. wlw is a DACH-only marketplace by design.
- Consequence: a China-registered company cannot complete this profile. Not a technical failure, a platform policy limit. No profile created.
- Evidence: `v16-wlw-dach-only-country-20261202.png` (screenshot of the three-option dropdown)

### 6. Brownbook — DONE (listing live and claimed by Jimmy)

- Cloudflare gate passed after Jimmy's verification.
- The assistant filled Step 1 (Christopher Bu / Textile Mills / address / Beijing / China / 100124 / phone / info@christopherbu.com / https://www.christopherbu.com), but Step 2's "Next" button stayed disabled: reCAPTCHA was solved twice, input events were re-triggered, and Tab-blur was tried. Automated submission was genuinely blocked; that state was reported honestly, not claimed as done.
- **Jimmy completed the submission and the claim manually.** Verified by the assistant on 2026-12-02 08:3x: the account dashboard shows exactly one business, `Christopher Bu`, with the Chaoyang address and a green "live/claimed" dot; the flow ended at `/business/56178790/56178790/claim-completed` showing "Claim Complete — Your listing is live".
- Public listing URL: `https://www.brownbook.net/business/56178790/christopher-bu` — confirmed reachable, shows info@christopherbu.com, https://www.christopherbu.com and the LinkedIn company page.
- **No payment.** The claim-complete page offers a Blinx upsell ("30 day trial, then $5 a month"); it was not clicked. Free Brownbook listing stands on its own.
- Evidence: `v16-brownbook-listing-live-20261202.png` (public listing page).

### 7. Kompass — DONE (via the new KSales onboarding)

- The old entry point `https://www.kompass.com/en/register/` still returns a frame error ("Frame with ID 0 is showing error page"), which is why it was reported blocked earlier.
- **Jimmy registered through the new KSales/Kompass front end** (`https://app.ksales.ai/onboarding`, login via `account.kompass.com`) and confirmed the account on 2026-12-02 09:0x. The assistant completed the onboarding preferences in his logged-in session:
  - Company: `Beijing Qingshanyimu Trading Co., Ltd.` (verified legal name).
  - Company sector: `SEO05` — the only Kompass top-level category containing textiles and clothing. NOTE: this is a bundled label reading "Textiles, Clothing, Leather, Watchmaking, Jewellery". We do **not** trade in leather, watchmaking or jewellery; those three came from Kompass's fixed taxonomy, which has no standalone Textiles option. This was applied only to the KSales onboarding preference, not a published claim of those product lines.
  - Role: `Sales Admin Director/Manager`.
  - Prospecting preferences: industry SEO05; decision makers Purchasing Director/Manager, R&D Director/Manager, Production Director/Manager (all relevant to a raw-silk and fabric supplier looking for mills and brands).
  - Company size filter deliberately left unset to avoid guessing.
- Result: landed on the KSales Prospects dashboard at `https://app.ksales.ai/prospects` — account `Derrick Tang`, 10 free credits, 40 company prospects and 6 contacts surfaced by the selected criteria. Onboarding completed end to end.
- **No payment.** Upgrade / Sales Accelerator / Contact credits were not used; the free credit balance is untouched.
- Evidence: `v16-ksales-kompass-onboarding-done-20261202.png`.

### 8. Cylex — DEAD

- https://www.cylex.com/ redirects to a domain-for-sale page ("cylex.com — Domain For Sale | Atom"). The directory no longer exists at this domain. Should be removed from the 11.

### 9. Thomasnet — free tier exists, but no path for a new China company

- Public page confirms: "Claim your company profile for free", FAQ "Is a Company Profile on Thomasnet.com Free? Yes!", free profile includes content, team members, analytics, limited categories. Industry list includes "Textiles, Apparel and Leather".
- But the flow is **"Claim Your Company"** — it matches an existing supplier record in Thomas's North American database. A newly registered Chinese company has no record to claim, and the Sign Up route leads to an Auth0 account gate that does not by itself create a supplier listing.
- Not completed. v16 said verify China applicability first and report if it fails; it fails.

### 10. IndiaMART — NOT VERIFIED (seller registration returns 403)

- `https://seller.indiamart.com/register` returned HTTP 403 to this session. The homepage loads, but the seller path is blocked and GSTIN is normally required for Indian sellers; the overseas-company route remains unconfirmed.
- Nothing submitted.

### 11. Manta — NOT ATTEMPTED

- Homepage fetch was blocked at the tool level in the earlier round; no registration attempted. Prior note stands: generic directory, low priority.

## Red lines held

- Free listings only. No payment, no premium tier, no paid upgrade.
- No invented company data: only legal name, credit code where asked, founded date, info@christopherbu.com, the Chaoyang address, the website, and the approved English profile were used. Where a field was optional and unverified (logo, extra categories), it was left blank.
- No password, code or API key written to this branch. Passwords were typed into the browser only.
- Verification emails were never read by the assistant. Europages, Fibre2Fashion, Hotfrog and Brownbook verification/claim steps were done by Jimmy himself.
- No JSON-LD change, no deploy, no push to main, no gh-pages, no site code change.

## What Jimmy still needs to do

1. **Hotfrog**: nothing blocking. The listing is submitted and sits PENDING. Optional paid Claim unlocks logo and extra content; not purchased and not recommended without your decision.
2. **Europages** (optional): upload an approved logo, and if you want 100% verification, enter the SMS code on a phone.
3. **Kompass/KSales**: nothing blocking — onboarding done, Prospects dashboard live. Optional: review the 40 prospects for real textile buyers; the current filter is broad (all China, bundled SEO05).
4. **wlw**: nothing to do — it does not accept China companies. Recommend dropping it from the 11.
5. **Cylex**: dead domain, drop it.
6. **Thomasnet**: needs an existing North American supplier record to claim; a new China company cannot enter. Recommend dropping or treating as unavailable.
7. **IndiaMART / Manta**: confirm whether you want these pursued; both need an overseas-eligibility check that is still open.

Net: of the original 11, **6 are real** (Europages profile, Fibre2Fashion, Hotfrog listing, Brownbook listing, Kompass/KSales account, LinkedIn already live), **2 are platform-impossible for a China company** (wlw, Thomasnet), **1 is a dead domain** (Cylex), **2 are unverified** (IndiaMART, Manta). Brownbook's listing is live and claimed, and the Kompass account was registered, both completed by Jimmy manually after automated paths were blocked.

Await Muse REVIEW.
