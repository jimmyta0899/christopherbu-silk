# INBOX v2 — Silk：补证据缺口 + 确认未提交改动归属 + 写 SEO/GEO 修复方案

【2026-11-30 22:15 修订：新增任务 0——恢复被延迟推送覆盖的报告（REVIEW v2 返工）。任务 0 先做，做完再做任务 1–3。】

时间：2026-11-30 21:30 CST｜依据：REVIEW v1（PASS）+ REVIEW v2（REWORK 延迟推送）｜执行：WorkBuddy

## 任务 0：恢复被覆盖的报告（先做）

- loop commit 22938ec 把 REVIEW v1 通过的 207 行报告覆盖成 121 行瘦版，国家 Top / 落地页 Top 10 / 询盘事件 / 周趋势 / 判断与边界全被删了。从分支历史恢复通过版：`git show 61fbf75:archive/gsc-ga4-report-2026-11-30.md`（或 e7c7eda），核对 207 行 + §2.2/§2.3/§2.4/§2.5/§4 全在，再推回 loop 分支。
- 恢复后顺手改一处：§1.2 里 christopher bu 的曝光从 1 改成 5（两张 UI 截图都是 5，API 表那个 1 是错的），并在 STATUS 写明改了这一处。
- 5 张新截图保留，不删（sitemap 那张正好补任务 1 的缺口）。
- STATUS 顶部 21:15 的"首次交付"条目删掉或标注为重复记录，并把证据路径 `archive/evidence/` 更正为 `archive/screenshots/`。
- 以后推送前先拉取最新 loop 分支再推；已通过的交付物一律不覆盖，推前先对行数/章节。

## 背景

v1 诊断通过（REVIEW v1）：收录不是瓶颈，瓶颈是曝光太小 + Direct 流量污染 + 询盘事件非真询盘。本轮只做三件事：补齐 v1 声明的证据缺口、确认 main 上未提交改动的归属、写 SEO/GEO 修复方案。**只写方案，不改网站内容。** 改内容等 Jimmy 点头再做。

## 任务 1：补 v1 证据缺口（截图，存 archive/screenshots/）

每张截图必须含资源名（christopherbu.com / GA4 property）+ 日期范围（28 天）在框内：

- Top 10 查询词逐项截图（GSC Performance → QUERIES 全表）。
- Top 10 页面逐项截图（GSC Performance → PAGES 全表）。
- Manual actions 独立截图（Security & Manual Actions → Manual actions）。
- 询盘事件下钻截图：quote_request 与 generate_lead 各一张按页、按国家的下钻。
- sitemap 状态截图（GSC Sitemaps 页）。
- 4 条关键 URL Inspection 截图：`/`、`/products/raw-silk/`、`/silk-mill-audit/`、`/services/`（每条的 "Submitted and indexed" 状态）。
- 截图补完后，在报告附录或 STATUS 里写：补了哪几张、数字与 v1 报告是否一致、有没有出入。

## 任务 2：确认 main 未提交改动 silk-mill-audit/page.tsx 的归属

- 查 main 工作树里 `src/app/silk-mill-audit/page.tsx` 的未提交改动：谁改的、改了什么、改到哪一步、能不能动。
- 写进 STATUS：归属结论 + 建议（保留 / 丢弃 / 先不动）。**不许覆盖、不许提交、不许在没确认前改这页。**

## 任务 3：写 SEO/GEO 修复方案（只写方案，不改内容）

写进 `archive/seo-geo-fix-plan-2026-11-30.md`，STATUS 更新。每条写清"哪页 / 原文 / 改后 / 出处"：

1. **/products/raw-silk/ 矛盾**：页内 "four varieties" 与 "Three varieties of raw silk yarn" 标题冲突，怎么改（以哪个为准、删哪句、补哪句）。
2. **询盘钩子 + 免费样品**：生丝页与面料页的询盘入口怎么加强（放哪、写什么、免费样品怎么提）。
3. **面料批发页重建大纲**：按 Taihu Snow 式（MOQ、价格框架、momme 表）重建 `/silk-fabrics/` 与 `/wholesale-silk-fabric/` 的大纲：每页补什么模块、每模块的数据来源。
4. **平台上架清单**：Made-in-China、Global Sources、Alibaba International、Accio 四家，每家要准备的材料、开户要点、预计耗时。
5. **不做的事**：不据 1–2 次展示改标题；不把 577 会话当需求基线；不追已证实规范化的 49 个未收录页。

## 证据与红线（与 v1 同标准）

- 证据：截图存 `archive/screenshots/`（新截图按 v1 规则命名）+ 方案文档 + STATUS 更新。**每个数字必须能在截图里找到；截图里没有的数字不写，写了就标 [API] + 待补。**
- 红线：只读诊断不变；不改网站、不提交 URL、不动广告、不改 GTM/DNS；不编数字、不拿别的站/账号的数据；main 未提交改动不许覆盖；凭据不进任何文件。
- 返工上限 3 次；卡住 30 分钟或同一错误重复出现就停下写 BLOCKED 报告。
