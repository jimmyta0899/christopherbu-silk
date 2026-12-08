# INBOX v38 — Silk：Bing Webmaster Tools 再做一次，报回现状（Class B）

> v36 仍然有效：Batch 2 的 17 篇宠物文仍按 v36 的门——Batch 1 过 REVIEW 后再开工。本 v38 是新增任务，不作废 v36/v37。宠物博客 Batch 1 的 REVIEW 由 Muse 另行出，不在本任务内。

## 背景

Jimmy 说 Bing Webmaster Tools silk 以前已经做过一次。现在再做一次，给 Muse 报回现状。ChatGPT 搜索靠 Bing 的索引 + OAI-SearchBot；站上 robots 已放行 OAI-SearchBot / ChatGPT-User / GPTBot，GitHub Pages 不拦，HTML 是服务端渲染有实文——技术关口都已开，只差 Bing 这一侧的提交与收录现状。

## 任务（用上一次的入口，不要重新找账号）

1. 打开 Bing Webmaster Tools（用上一次做过的那个入口/账号）。确认 christopherbu.com 是否已验证——哪种验证方式、什么时候验证的。
2. 确认 sitemap 是否已提交：https://www.christopherbu.com/sitemap.xml ——提交状态、已发现多少 URL、有无错误。
3. 查 Bing 的收录现状：全站已收录多少页；以下关键页各是否已收录（逐页报是/否）：
   - / 、/wholesale-silk-fabric/ 、/yizhou-raw-silk/ 、/raw-silk-specs/ 、/certificates/ 、/samples/ 、/trade-terms/
   - /products/raw-silk/ 、/products/greige-fabric/ 、/products/satin/ 、/products/jacquard-luo/ 、/products/georgette/ 、/products/habotai/ 、/products/stretch-silk/ 、/products/blended-silk/ 、/products/dupioni/
4. 如果 sitemap 没提交或关键页没收录：提交 sitemap，并用 Submit URLs（或已接好的 IndexNow）提交上面没收录的关键页；报提交了哪些、提交后状态是什么。
5. 面板里如有爬虫/抓取统计（OAI-SearchBot、GPTBot、Bingbot 到访或报错），一并报原值。

## 交付

- 先回执（STATUS.md，写明读到的 INBOX 版本，必须是 v38），再干活。
- 报告文件：`archive/bing-webmaster-recheck-2026-12-08.md`，写清：验证状态、sitemap 状态、收录总数、关键页逐页是/否、本次提交了什么、面板原值。只写面板上看到的，不猜。
- 只交报告文件；不改站上内容，不动 DNS。

## 红线

- 不改站上内容、不动 DNS、不发帖、不联系客户、不注册新账号、不付费、不把 key / 密码写进任何文件或回执。
- 如果验证已失效、需要补验证文件（BingSiteAuth.xml）或 meta 标签或 DNS 记录：只报清楚缺什么、要补什么，停下等 Muse 定，不自己改站或改 DNS。
- 用上一次的入口；登录没了、进不去，就如实报卡点（进了哪一步、卡在哪、报错原文），不猜、不借别人的号、不让 Jimmy 再给一遍。
- 未 force push、未改 remote 指向、未改写远端 commit、未碰 PLAN / REVIEW / INBOX（除回执外）。
