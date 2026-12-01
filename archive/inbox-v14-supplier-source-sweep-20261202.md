# Exhaustive source sweep — Yizhou silk supplier reviews/rating (2026-12-02 follow-up)

This is a supplement to `archive/inbox-v14-factory-and-platforms-20261202.md` task 1, prompted by the user's question "have all Yizhou silk web pages been checked?" Answer: the previous rounds were NOT exhaustive. This round closed the gaps. **Verdict unchanged: no genuine review or rating of the raw silk product exists; JSON-LD unchanged.**

## Why this sweep was needed

v12 task 3 rejected Maigoo/CNPP scores as "other companies with no supply relationship". That reason was wrong: Southern Silk Nest (南方丝巢) belongs to Jialian (嘉联 / YINSHINE), and Liu San Jie (刘三姐) belongs to Hongji (宏基), both confirmed suppliers in `supplier-dossier-2026-11-07.md` §1.1. The correct reason to reject them is different and is stated below. This sweep re-checked every supplier-side public page found in the dossier and beyond.

## Complete source list with verdicts

### A. Confirmed supplier websites

| # | Source | URL | Checked | Result |
|---|---|---|---|---|
| 1 | YINSHINE home | https://yinshinesilk.com/ | full text | No review, rating, testimonial, aggregateRating or customer case section. "review" occurrences are the verb (feasibility review, compliance review). |
| 2 | YINSHINE raw silk page | https://yinshinesilk.com/pages/raw-silk | full text | Spec table only (6A, 13/19/20/22D, max 11% moisture, bales/cartons). No review/rating. |
| 3 | YINSHINE why-us | https://yinshinesilk.com/pages/why-us | full text | Five sourcing-risk sections, four product lines, certifications, MOQ 10 pcs/SKU. No review/rating/customer list. |
| 4 | YINSHINE OEM/ODM | https://yinshinesilk.com/pages/oem-odm | full text | FAQ and terms. No review/rating. |
| 5 | YINSHINE full sitemap | https://yinshinesilk.com/sitemap.xml + child maps | maps read | pages map: 19 URLs (contact, policies, about-us, about-jialian-silk, products, raw-silk, silk-fabrics, oem-odm, why-us, certifications, news, material-library, product-library, silk-bedding, zhuang-brocade-collection, silk-apparel, legacy contacts). products map: 125 product URLs, 0 review URLs. blogs map: 1 news blog. agentic map: agents.md. **No review/testimonial page anywhere in the sitemap.** |
| 6 | YINSHINE agents.md | https://yinshinesilk.com/agents.md | full text | Agent shopping instructions (Shop skill, UCP, WebMCP). No review/rating. |
| 7 | Jialian domestic site | http://www.gxjlsc.com/ | full text | Company profile, news (2024-2026), factory-tour descriptions. No review/rating. |
| 8 | Jialian news index | https://www.gxjlsc.com/news/gongsixinwen/ | full list | 25+ news items: awards, inspections, ESG report, product launches. No review/rating. |
| 9 | Hengye group site | https://www.gxhysilk.com/ | fetch failed | Confirmed dead/unreachable, matching dossier §3 record (2026-11-07). Group promoted via esilk.net below. |
| 10 | Dongfang Silu / Hengye on esilk.net | https://www.esilk.net/news_show.aspx?id=87278 ; https://www.esilk.net/esilken/newsen_show.aspx?id=6085 | full text | Industry promotion: 5A 50%, 6A 30%, 2,900 t/yr, 52 looms, ISO9001, GB/T 1798-2008. No review/rating. |
| 11 | Dongfang Silu on China Silk Association news | http://www.silk-e.org.cn/hyzx_silk/202509/t20250902_4391191.html | full text | "Silk Road Mark" white raw silk entered Guangxi agricultural brand list. Brand honours, not buyer reviews. |
| 12 | Baidu Baike — Hengye Cocoon Silk | https://baike.baidu.com/item/河池市恒业茧丝有限责任公司/52153268 | full text | Company facts, awards, production. No review/rating. |

### B. Supplier brands with public scores — REJECTED, with the correct reason

| # | Source | URL | Score shown | Rejection reason |
|---|---|---|---|---|
| 13 | CNPP — Southern Silk Nest (Jialian) | https://www.cnpp.cn/pinpai/64172.html | 9 / 615 raters | Brand-leaderboard voting score for a silk-quilt/home-textile brand. Not a buyer rating of raw silk yarn. Wrong product and wrong measurement. |
| 14 | Maigoo — Southern Silk Nest (Jialian) | https://m.maigoo.com/brand/64172.html | 9 / 479 raters | Same as above. |
| 15 | Maigoo — Liu San Jie (Hongji) | https://m.maigoo.com/brand/49574.html | 8.8 / 389 raters (page last updated 2019-04-24) | Brand-leaderboard vote for quilts/home textiles; stale. Not raw silk. |
| 16 | Maigoo — Hongji company page | https://www.maigoo.com/company/42806.html | 8.7 / 678 reputation index | Company-level reputation, not product review. |
| 17 | Ule.com — Southern Silk Nest quilt | https://item.ule.com/mitem/item/view/534624 | description 4.6 / service 4.3 / delivery 4.5 | Seller scores for a finished silk **quilt**, not raw silk yarn. Wrong product. |
| 18 | Dianpushuo — Liu San Jie quilt | https://www.dianpushuo.com/article-2881-1.html | buyer comments praising quilts | Comments are about finished quilts, not raw silk. Wrong product. |

Note: sources 13-18 are supplier-side and were wrongly dismissed in v12 as "unrelated companies". They are now correctly classified: real supplier brands, but the scores measure brand voting or finished quilt sales, not the raw silk product. Either way they cannot fill `aggregateRating` for Raw Silk Yarn. Using them would be misattribution even though the company relationship is real.

### C. Entities that must NOT be confused with the suppliers

| Name | Found at | Why excluded |
|---|---|---|
| Heng Ye Silk Company | https://source.reevol.com/en/suppliers/heng-ye-silk | Guangzhou, founded 1994, hychinasilk.com. Different company from Guangxi Hengye Silk Group / Yizhou Dongfang Silu. Do not merge or attribute its data. |
| Zhejiang Jialing Silk | https://www.exporthub.com/product/silk-raw-yarn-4387735.html | Hangzhou seller of raw silk yarn. Not Jialian (嘉联) and not a Yizhou supplier. |

## Final conclusion

Checked: both supplier websites (plus full sitemap inventory of ~125 product pages, 19 content pages, 1 blog, 1 agent file), the domestic Jialian site and news index, the dead Hengye site plus two industry promotion pages, a government/association brand page, Baidu Baike, six brand/ecommerce score pages for supplier brands, and two false-positive company profiles. **No genuine review text, no named buyer, no date, no `ratingValue` + `reviewCount` pair, and no testimonial/case-study section for the raw silk product itself exists in any of them.**

The GSC Product snippets invalid item on Raw Silk Yarn remains acknowledged but not force-fixed, per v12 task 3 and REVIEW v13/v15. No JSON-LD change in this round. No review/rating invented. No screenshot fabricated for pages where headless capture failed (yinshinesilk.com renderer termination); all findings are from retrieved page text with URLs above.
