# 俄泰博客下线 — 导航 / sitemap / hreflang 清理规格（供 Muse KV 部署执行）

范围：俄 7 泰 4 共 11 个博客 URL（见 ru-th-offline-list.md），与英文 7 篇上站同包部署。

## 1. 301 重定向（11 条）
每条旧 URL → 对应语言首页：
- `/ru/blog/<slug>/` 与 `/ru/blog/` → `/ru/`
- `/th/blog/<slug>/` 与 `/th/blog/` → `/th/`
用 301（永久），不用 302；保留旧链接可访问但内容跳首页，符合 INBOX「旧链接跳俄泰首页」。

## 2. 导航清理
- 俄站（`/ru/`）与泰站（`/th/`）导航中移除 Blog/博客入口（含顶部导航、页脚、栏目卡）；英文站导航保留 Blog。
- 检查：`fixed-ru.html` / `fixed-th.html`（`_sino_fix_live/` 快照）里若有 `/ru/blog/` `/th/blog/` 链接则删。

## 3. sitemap 清理
- 从 sitemap 删除 11 条 URL（俄7+泰4），英文 7 篇上站后新增 7 条英文博客 URL。
- 净变化：-11 +7。旧 URL 不得留在 sitemap（301 目标页会被判 redirect）。

## 4. hreflang 清理
- 凡英文博客页的 hreflang 注解里指向 `/ru/blog/<slug>/` / `/th/blog/<slug>/` 的 alternate 全部移除（那 11 页下线，不能继续标注互译关系）。
- 英文 7 篇的 hreflang 只保留实际存在的语言版本；俄泰博客不存在后不得互相指。

## 5. 验收（部署后由 Muse/live 亲核）
- 11 条旧 URL HTTP 301 且 Location 为对应语言首页。
- 俄泰导航无 Blog 入口；sitemap 无该 11 URL；英文页 hreflang 无失效 alternate。
- 英文 7 篇 live 200 + 逐图 alt + 双分（本目录 lh-*.json + gate 原文）。
