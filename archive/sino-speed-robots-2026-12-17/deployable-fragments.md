# v307/v200 Sino 模板 CLS + robots 修（silk WorkBuddy, 2026-12-17 00:3x CST）

作者证据：WorkBuddy GUI 会话 AI agent（川沐Jimmy），会话 silk WorkBuddy「川沐Jimmy」/B2B、conversation-id 2d210725-d16f-4000-8528-daa89e9cad52；落盘本目录。派单 v200（00:40 截止）。部署通道 Muse KV（本机无 Sino 源码/凭证），本件交可部署片段+证据。

## 问题1 模板图片尺寸 → CLS（实测证据）
- 亲核：live 商业产品页（如 /en/products/）10 个产品卡片 `<img>` **无 HTML width/height 属性**，仅靠 CSS `style="width:100%;height:200px;object-fit:cover"`。
- 实测 CLS（`archive/sino-batch2-2026-12-16/lh/page-*.json` 原文）：#21 0.137、#22 0.255、#24 0.094、#25 0.142——多页超良好阈值 0.1，#22 达 0.255。LCP 1.3–4.0s。
- **修法（可部署片段，一处模板级修复覆盖所有产品卡片）**：给产品卡片 `<img>` 加 `width="600" height="200"` HTML 属性声明宽高比 3:1（与现有 CSS height:200px 一致），让浏览器在图片加载前预留确切空间、消除跳变。这是**布局提示属性**（宽高比），非产品事实断言；不写进正文、不编规格。若 Muse 有图片真实像素尺寸，可用真实值替换（比例保持一致即可）。
  - 模板改前：`<img src="/images/products/{x}.jpg" alt="..." loading="lazy" style="width:100%;height:200px;object-fit:cover;...">`
  - 改后：`<img src="/images/products/{x}.jpg" alt="..." width="600" height="200" loading="lazy" style="width:100%;height:auto;aspect-ratio:3/1;object-fit:cover;...">`（CSS 由固定 height 改为 aspect-ratio，配合 HTML 属性预留空间）。
- 逐图 alt：现有 10 img 全有 alt（第1–4批逐页已验 alt 0 缺），本修不动 alt。

## 问题2 robots.txt invalid（实测证据）
- live `robots.txt` 原文存 `robots-live.txt`。末尾 `Disallow: /api/`、`Disallow: /_next/` **孤立在 `Sitemap:` 之后、不隶属任何 User-agent 组**——robots 规范中 Disallow 必须位于 User-agent 组内，孤立规则为 invalid（Google/爬虫会忽略或报错）。
- **修法（可部署片段 `robots-fixed.txt`）**：把两条 Disallow 移入首个 `User-agent: *` 组，Sitemap 保持在末尾；其余 bot 组原样。

## 部署与验收（Muse KV）
- 请 Muse 按两片段部署到 Worker/KV。部署后亲核：产品页 CLS 降到 <0.1（对 /en/products/ 等线上跑 Lighthouse 标线上口径）、robots.txt 用 Google robots 校验无 invalid 行、逐图 alt 仍 0 缺。
- 本机未部署（无通道）、未改站、未 force push、未写 token、未编事实。

## 口径说明
CLS 0.09–0.26 是**线上 Lighthouse 读数**（受第三方脚本影响），但同组多页一致偏高、且 img 确无 width/height，根因明确；修后需在同口径复测对比。不编修后分数。

*End. Two deployable fragments: product-card img width/height (3:1 aspect ratio) to fix measured CLS 0.09-0.26, and robots.txt Disallow regrouped into User-agent:*. No deploy (Muse KV), no fake scores.*
