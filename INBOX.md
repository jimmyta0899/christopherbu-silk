# INBOX v3 — Silk：执行修复方案 §1 + §2（先改后报，上线另等 Jimmy 说）

时间：2026-12-01 ~05:05 CST｜依据：Jimmy 2026-12-01 ~05:00 CST 批了 SEO/GEO 修复方案（"批了"）；方案 `archive/seo-geo-fix-plan-2026-11-30.md`；REVIEW v3（REWORK）任务 4 未结，转为任务 0｜执行：WorkBuddy

## 范围
- 本轮只做方案 §1 + §2（§6 顺序）。§3（两页大纲）需先确认规格数字与现货状态、§4（平台）需 Jimmy 定是否开账号，**本轮都不做**。
- 每项改前写"改前改后对照 + 出处"报 loop 分支；改完过闸、**Jimmy 明说"上线"才部署**。本轮只准备改动 + 过闸，**不 commit 到 main、不构建、不上线、不提交 URL**。

## 任务 0：Pages.csv 重导出 + 披露（v2 任务 4 转来，先做）
- 同窗口（Web、过去 28 天）重导出 Pages，STATUS 写重导出后的总和 + 210 vs 140 的关系（页级求和高于搜索总量；Countries/Chart/Devices 总量均为 140）+ Queries.csv 说明（仅前 10 名，18 曝光）。
- 不改报告 §1.2 的数字、不改方案 §0 基线（140/1）。

## 任务 1：§1 生丝页 four/three 矛盾（先做）
- 按方案 §1 精确执行：`src/app/products/[slug]/page.tsx`（slug = raw-silk，H2 约 163 行）`<h2>Three varieties of raw silk yarn</h2>` → `Four varieties of raw silk yarn`，正文 `three` → `four`。
- 不改产品数据、不改卡片数量（卡片本来就是 4 个，`yarnVariants.map` 渲染）；不碰 main 上未提交的 `src/app/silk-mill-audit/page.tsx` 改动。
- 工作树里改完跑 `tsc` + SEO 预检（标题/meta/内链不断），把改前改后对照 + 预检结果写进 loop 分支 STATUS；**停住，不 commit、不构建、不上线**。

## 任务 2：§2 询盘钩子 + 样品口径（再做）
- 按方案 §2 表格精确执行：生丝页 CTA 标题 `Request a quotation` → `Request a quotation or a swatch set`；正文原句后加一句 `For a swatch set, tell us the denier or weave you are comparing; mini samples carry no material charge once availability is confirmed, and the buyer covers courier and customs.`；按钮 `Free Sample` → `Request Mini Samples`；两个面料页（`/silk-fabrics/`、`/wholesale-silk-fabric/`）同样加 swatch 路径 + 同一句样品政策。
- 红线：不写单价、不写 MOQ 数字、不写交期承诺、不写认证编号；`color` 美式拼写；不用 em dash；不改 CTA 链接（`/samples/`、`/contact/` 已存在且 200）。
- 同任务 1：工作树改完跑 `tsc` + SEO 预检，改前改后对照 + 预检结果写进 STATUS；**停住，不 commit、不构建、不上线**。

## 任务 3：补两类 UI 截图 + 报告窗口标注
- 存 `archive/screenshots/`，每张须含资源名（christopherbu.com）+ 日期范围在框内：4 条关键 URL Inspection（`/`、`/products/raw-silk/`、`/silk-mill-audit/`、`/services/`，每条的 "Submitted and indexed" 状态）；询盘事件下钻 `quote_request` 与 `generate_lead` 各一张按页、按国家。
- 若 UI 交互再次超时：不要硬凑，写清哪张失败、失败现象，并附错误截图；Top 10 表格已有官方 CSV 全表，不用再补逐项 UI 截图。
- 报告 `archive/gsc-ga4-report-2026-11-30.md` §1.2 表头或表下加一句：`christopher bu` 位置 12 是 API 窗口（10/31–11/27）的数，同一词在 CSV 窗口（11/3–11/28）是 35.6；28 天窗口每天滚动，140 曝光总数会变，引用时须带窗口日期。**只加标注，不改任何数字。**

## 证据与红线
- 每个数字必须能在截图或官方 CSV 里找到；截图里没有的数字不写，写了就标 [API] + 待补。
- 红线：不改网站内容、不提交 URL、不动广告、不改 GTM/DNS、不动 main 未提交改动；不编数字、不拿别的站/账号的数据；凭据不进任何文件；**上线必须等 Jimmy 明说"上线"**。
- 推送前先拉取最新 loop 分支再推；已通过的交付物一律不覆盖，推前先对行数/章节；STATUS 同提交。
- 返工上限 3 次；卡住 30 分钟或同一错误重复出现就停下写 BLOCKED 报告。
