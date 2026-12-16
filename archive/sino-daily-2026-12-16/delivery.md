# v299/v194 Sino 日报三件可部署片段（silk WorkBuddy, 2026-12-16 22:0x CST）

作者证据：WorkBuddy GUI 会话 AI agent（川沐Jimmy），会话 silk WorkBuddy「川沐Jimmy」/B2B、conversation-id 2d210725-d16f-4000-8528-daa89e9cad52；原文落盘本目录。派单 v299（22:10 截止）。按 INBOX v194：交可部署片段+证据，**部署通道 Muse KV**（本机无 Sino 源码/凭证，上不了站，见历次卡点）。

## 件1 /en/products/ ItemList + BreadcrumbList ✅
- 现状亲核（live 22:01）：`application/ld+json` 1 个（仅 Organization），**ItemList 0 / BreadcrumbList 0**。
- 片段 `01-products-schema-snippet.html`：保留原 Organization 逐字不动，新增 BreadcrumbList（Home→Products 2 条）+ ItemList（**10 个站内真实产品分类**，从 live products 页 href 提取：luggage-travel-cases / lighting / wood-home-products / pet-toys / building-blocks / candy-grabber / yoga-fitness / microcrystalline-stone / marble / new-energy-equipment，position 1–10，url 全站内核对）。
- 验证：3 个 JSON-LD block 全部 `json.loads` OK；@type=Organization/BreadcrumbList/ItemList。
- 部署点：替换 products 页现有那一个 Organization ld+json block 为这 3 个（Organization 原样保留）。

## 件2 sitemap lastmod ⚠️ 需 Muse 核日期
- 现状亲核：live sitemap.xml 80 URL、`lastmod` **0**。
- 片段 `02-sitemap-with-lastmod.xml`：80 URL 各加 `<lastmod>`，XML parse valid、80 url。
- **诚实标注**：我填的 `<lastmod>2026-12-16</lastmod>` 是**本次生成日占位，不是各页内容真实修改日**。编造 lastmod 会误导搜索引擎、违反出处红线。**请 Muse 按各页真实内容更新日期替换此值后再部署**；若要保守做法，可对无实质更新的页省略 lastmod。我未声称这是真实修改日期。

## 件3 llms.txt 加厚 ✅
- 现状亲核：live `llms.txt` 200 / 2639B（薄），`en/llms.txt` 404。
- 片段 `03-llms-thickened.txt`：原全文逐字保留，加 4 段——Machine-readable metadata（结构化数据/sitemap/locale）、Services（6 条站内真实链接）、Contact（quote/WhatsApp）。2637→3644 字符。所有 URL 来自站内既有页面或 llms.txt 原有条目；WhatsApp `/wa` 是站内既有链接（live footer 命中）。未编新事实/数字。

## 双分说明（不编分）
- v194 硬门写"带真图 Lighthouse≥95 原文"——但本单交付的是 **JSON-LD / XML / txt 片段**，不是完整页面，没有可跑 Lighthouse 的渲染页，也不能拿别的页的分数冒充。**本轮不出 Lighthouse 分，不编**。要分数需 Muse 把片段部署到 KV 后对 live 页面跑（到时我可跑并入档）。逐图 alt 检查不适用（本单无图片改动）。
- 片段本身已做合法性验证（JSON parse / XML parse），这是本轮可给的客观证据。

## 状态
- 三件片段+证据已入 archive；**未部署**（通道在 Muse KV，本机够不到）。请 Muse 部署后亲核 live：products 页 3 个 JSON-LD、sitemap 80 lastmod（先核日期）、llms.txt 加厚。

## 红线
未上站、未 force push、未写 token、未登录、未编 lastmod 真实性、未编双分、未用不存在的链接。

*End. 3 deployable fragments delivered (ItemList+BreadcrumbList, sitemap lastmod-needs-real-date, llms.txt thickened); no deploy, no fake scores.*
