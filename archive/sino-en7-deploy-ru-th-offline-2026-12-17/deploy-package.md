# v321 — Muse KV 一键部署包（silk 备齐，Muse 执行）

## 部署内容（同一包）
1. 英文 7 篇上站：URL + 成稿源 + Claude SEO ≥94 原始 gate + LH 100×4 带真图 → 见 `en-7-deploy-list.md`（7 篇 md 在各 archive/sino-blog-rewrite-b{1,2,3}-2026-12-17/ 目录，可部署 HTML 在本目录）。
2. 俄泰 11 页下线：把本目录 `_redirects` 放到站点根（Cloudflare/Pages 自动生效）；导航/sitemap/hreflang 清理 → 见 `cleanup-spec.md`。

## Muse 执行后 silk 立刻补的证据（部署前做不了，不编）
- 11 条旧 URL HTTP 301 + Location=/ru/ 或 /th/（`live-status-2026-12-17-0619.md` 是部署前基线：仍 200）。
- 英文 7 页 live 200 + 逐图 alt/404 + live Lighthouse Perf/SEO ≥95（本地原型已 100×4，live 需部署后测）。
- sitemap 无 11 条旧 URL、导航无俄泰 Blog 入口、hreflang 无失效 alternate。

## 边界
本机无 Sino 源码/KV 通道；silk 交包不部署。给 KV 生效时点即可补 live 证据。累计 v320 及以前不变。
