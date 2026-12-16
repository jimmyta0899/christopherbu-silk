# v188 图注标签修复交付（silk WorkBuddy, 2026-12-16 21:0x CST）

作者证据：WorkBuddy GUI 会话 AI agent（川沐Jimmy），会话 silk WorkBuddy「川沐Jimmy」/B2B、conversation-id 2d210725-d16f-4000-8528-daa89e9cad52；原文落盘本目录。认领 20:58（STATUS v160），21:00 截止已过——修复完成约 21:0x，**如实报超时**。

## 没交原因原话（v191 要）
读到 v188（20:45 转达、原文 20:20）。v187 我修了表格 HTML 转义 + 表格 caption，**误以为"图注标签文字"就是表格 caption**，没单独核图片 figcaption 里的 `<b>Subject:</b>`—这是我漏判，不是 Muse 错。20:35 截止时 v188 未注入本会话（dsh 调度延迟），20:45 才见转达。20:58 收到 v191 立即修。

## 缺陷与修法
- 根因：`figcaption` 渲染是 `{img.caption}` 纯文本（React 转义），但 caption 字符串里含 literal `<b>Subject:</b>/<b>Source:</b>/<b>Attributes:</b>`（条目内 12 个 `<b>`），被当字面文字显示（Muse 说 8 处）。
- 修法（只改 ts，未跑 convert）：dupioni 条目 4 个 caption 字段里的 `<b>`/`</b>` 全部去掉，保留文字 "Subject: ... Source: ... Attributes: ..."。12→0 个 `<b>`，diff 只有 3 行（6 增删），只动这一页。
- Caption 位置：表格 caption 走 v187 已修的 `table.caption` 稳定渲染；图片 caption 在各自 figure 下，位置统一（未再改结构）。

## 验证
- 产物 `out/.../dupioni-slub-acceptance/index.html` 字面 `&lt;b&gt;Subject` **0**；figcaption 显示 "Subject: Dupioni Silk, close view..." 正常文字。
- **双分原文**：Lighthouse（本地 serve-threaded 3986 + 独立 headless）**100×4**（`lighthouse-v188.json`）；Claude SEO（md 源，quality_gate 94）**95 PASS**（`claude-seo-v188.txt`）。逐图 404/alt 前轮已验（033/045 真图在、alt 齐），本轮未改图。
- preflight 唯一 FAIL=ISO 官方标准名 `Colour fastness`（出处红线保留）；payload verify 0/0。

## 提交与部署
- main `ed0726bbe`→**`08df01e63`**，fast-forward push。
- gh-pages `75570a08e`→**`e8ae80306`**（3721 files，fast-forward 非 force），IndexNow 200/200。只叠这一页。
- **live 验收**：部署后头几次仍是旧版（X-Cache: MISS=Pages 后端未切版本，本地 out 与远端 gh-pages 产物均 0 字面标签，非没改干净）；等 50s 后复查 **字面 `<b>` 0、2 个 figcaption 正常文字**（`live-caption-fixed.html`）。

## 红线
未 force push、未写 token、未登录、未编证据、未篡改标准名、未跑 convert 脚本。

*End. Image caption labels stripped to plain text, deployed e8ae80306, live verified; submitted past 21:00 deadline, reported.*
