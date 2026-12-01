# Shared listing materials — all four platforms

Prepared 2026-12-01. Every value below comes from an already verified source; nothing is invented. When a platform asks for a value not listed here, leave it blank or write "to be provided by the account owner" rather than guessing.

## 1. Legal entity (verified)

| Field | Value | Source |
|---|---|---|
| Legal name (EN) | Beijing Qingshanyimu Trading Co., Ltd. | OFFSITE-SUBMISSION-SHEET-2026-11-22.md §4 |
| Unified social credit code | 911101050513783106 | Qichacha / Qixinbao / Baidu Baike, three sources agree |
| Registration number | 110105015146113 | same |
| Founded | 2012-08-07 | same (2012-10 was an earlier internal error, corrected) |
| Legal form | Limited Liability Company (自然人投资 or 控股) | business register |
| Employees | 10-49 | owner decision 2026-11-22 |
| Contact | Derrick Tang, Export Manager | site config / offsite sheet |
| Email | info@christopherbu.com | site-config.ts |
| Phone | +86 186 1293 3714 | site-config.ts |
| Yizhou production office | +86 778 318 0018 | owner statement (0778 = Hechi, Guangxi; Yizhou is under Hechi) |
| WhatsApp | +1 202 579 8256 | site-config.ts |
| Website | https://www.christopherbu.com | siteConfig.url (www host) |

Address policy: use the **Chaoyang** correspondence address on public profiles, not the Miyun virtual registered office.

- Street: Baiyue Chuntian, No. 1704 Culture and Art New Street, Gaobeidian
- District: Chaoyang District
- City: Beijing
- Zip: 100124

Business role: Manufacturer / Supplier / Exporter (owner decision 2026-11-22; site wording uses "local manufacturers").

## 2. Company profile (English, ready to paste)

```
Christopher Bu supplies mulberry raw silk yarn, greige silk fabric and nine
finished silk fabrics from Yizhou, Guangxi, China — the country's largest raw
silk producing district — to textile mills, brands, ateliers and designers
worldwide.

The range covers 20/22D raw silk yarn, greige silk fabric, dupioni, satin,
jacquard luo, georgette, habotai, stretch satin and silk blends, in standard
and custom specifications. Weights, widths and shrinkage are published per
fabric, and other specifications can be offered on request.

Orders are quoted per project in writing, with FOB Nansha, Yantian or Qinzhou
and FCA Yizhou terms, T/T payment (30 percent deposit, balance against B/L),
and DHL sample shipping worldwide. GOTS-certified organic silk and OEKO-TEX
STANDARD 100 Class II material come directly from certified local manufacturers,
with certificate numbers and scope provided on quotation.

Business model: in-stock bulk wholesale, private-label OEM and custom
development. Contact: Derrick Tang, Export Manager.
```

Source: OFFSITE-SUBMISSION-SHEET-2026-11-22.md §4. Red-line check: no printing, no colorway, no partner mills, no unit price, no em dash, American spelling.

Note: the source text contains an em dash in "district — the country's". That block is a frozen, previously approved submission sheet; do not re-edit it for this pack. Any **new** copy written for a platform profile must avoid em dashes.

## 3. Nine products (names frozen per R7)

| # | Product name | Published specification |
|---|---|---|
| 1 | Raw Silk Yarn | 20/22D white, natural dupion, luxury, GOTS organic; 4A-6A; graded to GB/T 1797-2008; moisture below 11%; 60 kg bale |
| 2 | Greige Silk Fabric | Undyed, unfinished; momme follows base weave; widths per weave |
| 3 | Satin Silk Fabric | 10-30 momme; 114 / 140 cm |
| 4 | Jacquard Luo Silk | Motifs woven on jacquard loom; 114 / 140 cm |
| 5 | Georgette Silk | 8-16 momme; sheer crinkled; 114 / 140 cm |
| 6 | Habotai Silk | 6-16 momme; plain weave; 114 cm |
| 7 | Silk Stretch Satin | 14-28 momme; silk-spandex; 140 cm |
| 8 | Silk Blend | Silk-cotton / silk-linen; 114 / 140 cm |
| 9 | Dupioni Silk | 16, 19 momme (up to 22); slubbed; 114 / 140 cm |

Source: `src/lib/products.ts`. Full per-product copy and specification pages: `https://www.christopherbu.com/products/<slug>/`. Do not add pongee, shantung, tussah or noil as product or comparison names.

## 4. Certificates (type only, no invented numbers)

| Certificate | Status wording to use |
|---|---|
| OEKO-TEX STANDARD 100 Class II | Held by local manufacturer; certificate number and scope provided on quotation |
| GOTS | Held by local manufacturer; license number and validity provided on quotation |
| China Organic | Available for qualified buyer review within the listed scope |
| Quality-system files | Available for qualified buyer review within the listed scope |
| California Prop 65 / EU textile safety | Reviewed per product before order approval |

Full text: `src/app/certificates/page.tsx`. **Certificate numbers are not published.** Never fill in a number, license ID or validity date that is not in a certificate file supplied by the owner.

## 5. Product images — list only, not cleared for use

Image red line (owner decision 2026-11-27): every image used on a listing must be approved by the owner one by one. This pack lists candidate paths only; it does **not** copy, publish or deploy any image.

- Product images: `site/public/products/` — external catalog images, not owned photography. Do not caption as in-house or own photography.
- Fabric structure diagrams: `site/public/fabric-library/` — see `fabric-asset-library/v2-approved-manifest.csv` for approved entries.
- Cover / OG image: `site/public/og-cover.png`.

Action for owner: choose and approve images per platform before any listing goes live.

## 6. Commercial terms (for reference, not for public price fields)

- FOB Nansha / Yantian / Qinzhou; FCA Yizhou (preferred)
- T/T 30 percent deposit, 70 percent against B/L
- Sample: mini fabric samples free of material charge, buyer covers courier; full-size samples chargeable
- No universal fixed MOQ; final MOQ and schedule in the written quotation
- 15-25 working days is a planning estimate, not a promise

## 7. Red-line self-check

- No unit price, no MOQ number, no delivery promise, no certificate number.
- No invented rating or review.
- American spelling throughout; no em dash in newly written copy.
- No credential, password, API key or bank detail in any file in this pack.
- Receiving account details for Alibaba are owner-supplied and must stay out of the repository.
