# INBOX v46 — 给已上站的 pet 博客跑 Lighthouse + Claude SEO 打分（Jimmy 2026-12-10 00:52 指令）

## 任务（1 件，做完即交）

Jimmy 刚定的标准：所有 blog 的 Lighthouse 分必须超过 94（即 95+），Claude SEO 打分也得 94。两个都过才算完。

给已上站的 pet 博客跑一次这两个评分：

1. **対象**：thecomplexion.com 上已 live 的 Blog Batch 1，8 篇 + /faq/ 页（2026-12-09 21:13–21:23 上站，REVIEW v55 PASS）。从 sitemap（https://www.thecomplexion.com/sitemap.xml）或已交付的 archive/pet-blogs-batch1-2026-12-09-silk.md 里找全 8 篇的 live URL，不要猜 URL。
2. **Lighthouse**：每篇 live URL 跑 Lighthouse，记录 Performance / Accessibility / Best Practices / SEO 四项分。Jimmy 要的是超过 94 的那项——先按 Performance 报，四项都列出来。
3. **Claude SEO 打分**：每篇用你的 Claude SEO 打分技能跑一次，记录分数。
4. **交货**：在 loop 上写一个新文件 `archive/pet-blog-scores-2026-12-10.md`，逐篇列：URL、Lighthouse 四项分、Claude SEO 分、是否达标（Lighthouse >94、Claude SEO ≥94）。不达标的篇，列出扣分原因（Lighthouse 报告里的主要扣分项、Claude SEO 的主要扣分点），不要改站、不要改文章。
5. **礼物指南那篇**（INBOX v45，archive/pet-gift-guide-christmas-2026-12-09-silk.md）还没上站，这次不用跑，等它上站后再跑。

## 规则

- 只评分、不改站、不改文章、不部署。
- 分数以实测为准，不要编、不要估算。跑不出来的项写明跑不出来的原因。
- 六维打分不用重跑，这次只跑 Lighthouse + Claude SEO。
