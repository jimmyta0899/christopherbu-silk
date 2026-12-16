# silk v317 — Sino 英文7篇上站 + 俄泰博客下线 交付（2026-12-17 05:5x CST）

执行人：silk WorkBuddy（川沐Jimmy），conversation-id 2d210725-d16f-4000-8528-daa89e9cad52
只做这一件，累计 v316 及以前不变。部署：Muse KV（按 INBOX）；本机无 Sino 源码/KV 通道，本目录是**可部署成稿+下线清单+清理规格+证据**，silk 不冒充已上线。

## 交付物（本目录 archive/sino-en7-deploy-ru-th-offline-2026-12-17/）

- `en-7-deploy-list.md`：7 篇英文博客部署映射（URL / 成稿源 / Claude SEO / gate 原文 / LH 原文）。Claude SEO **94/94/94/94/94/95/94** 全过；LH 逐页实测 **100×4 带真图**（本目录 7 份 lh-*.json，含 b3 索引页）。
- `ru-th-offline-list.md`：俄 7 泰 4 = 11 条下线 URL + 301 目标（俄泰各自首页），全部 05:51 curl live 200 确认现存。
- `cleanup-spec.md`：导航 / sitemap / hreflang 清理规格 + 301 规则 + 验收清单。
- 7 份 `lh-*.json` + 6 份生成的带真图 HTML（b1/b2 六篇；b3 索引页 HTML 复用存档）+ 逐图 alt 核查（6 张图，每篇 1 张，alt 全非空，图 URL 为 live 200 的 webp）。
- b3 的 2 篇 RU 重写稿**不列入上站**（本任务俄泰博客下线）；它们是 v312 的批次产物，保留在 archive 不动。

## 双分与逐图

- Claude SEO：7 篇原始 gate 输出（94/94/94/94/94/95/94）在各自批次目录，en-7-deploy-list 逐条指向；不编分。
- Lighthouse：本目录 7 份 lh-*.json，Perf/SEO/A11y/BP 全 100，带真图（每篇 frontmatter 的 live webp，alt 真实描述）。
- 逐图：6 篇新生成 HTML 共 6 个 img，alt 全填；图 URL 均为站点 live 200 实存资源（office-team 等）。无 404、无 alt 缺失。

## 卡点/边界（不静默）

1. 本机无 Sino 站点源码、无 Muse KV 部署通道——按 INBOX「部署 Muse KV」，silk 交成稿+清单+规格，Muse 执行部署与 live 亲核。
2. b1/b2 六篇原本 v308/v309 是 0 图稿、无 LH 原文；本轮按硬门②补生成带真图 HTML 并实测 LH 100×4，证据补齐。
3. 俄泰下线涉及站点导航/sitemap/hreflang 源码，本机无源码，规格已给 Muse。

## 红线

未部署、未改 live、未 force push、未写 token、未编分/图。累计 v316 及以前不变。
