# Raw silk review / rating search — INBOX v12 task 3

Date: 2026-12-01. Result: **no genuine product review or rating was found. JSON-LD was NOT changed.**

## Why this search was run

GSC Product snippets reported one invalid item on the raw silk page (crawl 2026-11-20): `Raw Silk Yarn`, "Either 'offers', 'review', or 'aggregateRating' should be specified". The owner said the supply comes from Yizhou factories and asked the assistant to find real reviews or ratings for that raw silk. INBOX v12 hard line: never invent a review, rating or review count. If nothing genuine is found, report "not found" and leave the JSON-LD alone.

## Sources checked and what each returned

| # | Source | URL | Result |
|---|---|---|---|
| 1 | Site source code (all pages, `src/app`, `src/lib`) | local | No testimonial, customer review, rating value or star display anywhere. No first-party feedback to reuse. |
| 2 | Christopher Bu homepage / services / contact / about / sustainability | christopherbu.com | Marketing copy only, including "supply raw silk to luxury houses including Louis Vuitton and Hermes". No buyer review, no rating, no review count. This is a claim about customers, not a review by a customer. |
| 3 | Made-in-China supplier search | made-in-china.com | No Christopher Bu / Beijing Qingshanyimu supplier listing with buyer reviews surfaced in public search. Supplier entry page returned Forbidden. |
| 4 | Alibaba International supplier search | supplier.alibaba.com | Supplier onboarding page only. No listing for this entity with review or rating fields was found. |
| 5 | Global Sources supplier search | globalsources.com | Blocked by CloudFront 403. No listing found. |
| 6 | Accio | accio.com | Buyer-side AI sourcing workspace, no supplier listing with reviews. |
| 7 | CNPP brand page for Chris by Christopher Bu | https://www.cnpp.cn/brand/104545.html | Shows "8.9得分 301人评分" (8.9, 301 ratings). **Rejected**: this is a brand leaderboard voting score for a womenswear label, not a buyer rating of the raw silk product. Wrong product and wrong measurement. |
| 8 | Maigoo Yizhou silk companies (Royal Ruixi, Southern Silk Nest, Liu San Jie) | maigoo.com/brand/64171.html, 64172.html, 49574.html, maigoo.com/company/42806.html | Scores such as 8.9/276 raters, 9/479 raters, 8.8/336 raters. **Rejected**: brand-list voting scores for other companies; no evidence any of them supplies Christopher Bu, and none is a review of the raw silk product itself. |
| 9 | 43zhuyi Tmall feedback page | https://www.43zhuyi.com/feedback/821 | Shop dynamic scores 4.8 description / 4.8 service / 4.9 logistics, plus buyer comments. **Rejected**: these are Tmall apparel store ratings (down jackets etc.), not raw silk yarn. One comment even complains the fabric is poor, which would be a negative review of a different product. |
| 10 | Trustpilot / Google reviews search | web search | No Christopher Bu raw silk review profile surfaced. |

## Conclusion

No source provides a genuine, attributable review or rating **of the raw silk product itself** (or of a specific Yizhou factory's raw silk supplied to this brand). The candidates found are all brand leaderboard votes or apparel-store scores for other products. Using any of them in Product JSON-LD would be fabricated attribution and a breach of the evidence red line.

Per INBOX v12 "not found" branch: **no edit was made to any JSON-LD**, no review or rating was added, and the current state stands as previously accepted in REVIEW v10. The GSC Product snippets invalid item is acknowledged but not force-fixed.

## What would unblock a genuine fix

Only one of these would justify adding `review` or `aggregateRating`:

1. A named, real buyer review of this raw silk, with review text, author and date, published on a page we can cite and screenshot.
2. A rated listing of this exact product by this supplier on a B2B platform, with `ratingValue` and `reviewCount` visible and screenshot-able.
3. A first-party review collection system the owner runs, with genuine submissions and a disclosed policy.

If the owner can supply any of these, a follow-up round can add the field with a source note and a screenshot. Until then, leaving the field absent is the correct outcome.

## Red-line self-check

No invented review, rating, review count, author or date. No copy from another product or seller. No JSON-LD change. No source used without a URL above.
