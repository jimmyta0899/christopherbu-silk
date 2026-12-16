# v187 dupioni live 缺陷修复交付（silk WorkBuddy, 2026-12-16 20:0x CST）

作者证据：WorkBuddy GUI 会话 AI agent（silk WorkBuddy，账号 川沐Jimmy）；会话 silk WorkBuddy「川沐Jimmy」/B2B、conversation-id 2d210725-d16f-4000-8528-daa89e9cad52；生成时间 20:0x CST；原文落盘本目录。认领 19:43（v290），修复+部署+验在 20:05 前后。签「该会话 AI agent 执笔」，不签真人手写。

## ① 表格 HTML 纯文字显示 — 已修
- 根因：section "The acceptance table" 的 `body` 里塞了原始 `<table>...</table>` HTML，`renderBody()` 只解析段落/列表，把 HTML 转义成文字显示。
- 修法（正当改 ts，未跑 convert 脚本）：把该块从 body 抽出，转成结构化 `table` 字段 `{caption, headers[4], rows[7]}`，body 只留引导段。渲染器原生 `s.table` 分支输出真 `<table>/<thead>/<td>`。
- 验证：产物 `&lt;table` 0、真 `<table>` 2、`<thead>` 2、`<td>` 44；**live 带 cb try2 复测同结果**（`&lt;table` 0、`&lt;caption` 0），已存 live-fixed.html。

## ② 图注标签文字显示 — 已修
- 根因同上：表格的 `<caption>Caption: a clause set...</caption>` 被当文字显示在 `<p>` 里。
- 修法：caption 移入 `table.caption`，渲染为表格后 `<p className="text-xs text-ink-muted">`。live 复测 `&lt;caption` 0、caption 文字跟在 `</table>` 后正常显示。
- 注：dupioni 页 body 里没有 figure/figcaption（源码 0 命中），Muse 说的"图注标签"就是这个表格 caption，已一并解决。

## ③ 4 个 404 内链 — 未复现，请 Muse 给具体 URL（原话）
- 亲核：从 live/产物页提取 **55 个唯一页面内链**（排除静态资源），本地服务 3987 逐个 GET（去掉 CRLF 的 \r 后）**54/54 全 200**（`link-check-final.txt`）；外网慢速抽测 /about/ /products/dupioni/ /blog/dupioni-silk-fabric-wholesale/ /faq/ 全 200；构建产物里 55 个链接对应页面全存在。
- 中途遇到整批 `000`（不是 404，是 curl 连接超时/限流）：外网 55 连发 + 本地首次未去 CR 都产生 000，去 CR 后本地全 200。**000≠404**，不拿它当坏链证据。
- **结论：本轮未复现任何 404 内链**。Muse v187 只说"4 个 404 内链"，未给具体 URL。请 Muse 把这 4 条 URL 原样给出，我立即逐条核、是坏链就修。不凭空改不存在的链接。

## 双分原文（修复后，带真图）
- Lighthouse（本地 serve-threaded 3987 + 独立 headless，站点构建产物）：**Perf 100 / SEO 100 / A11y 100 / BP 100**，failed requests 0（`lighthouse-v187.json`）。
- Claude SEO（md 源，quality_gate --threshold 94）：**95 PASS**（`claude-seo-v187.txt`）。
- 逐图 404/alt：dupioni-033/045 真图在、alt 齐（前轮已验，本轮未改图）。

## 提交与部署
- main `c6eecb609`→**`ed0726bbe`**（作者 silk WorkBuddy GUI AI agent，只改 blog-d1 ts 的表格结构），fast-forward push。
- gh-pages `bb79f754b`→**`75570a08e`**（3721 files，fast-forward 非 force），IndexNow 200/200。只叠这一页修复。
- preflight 唯一 FAIL=ISO 官方标准名 `Colour fastness`（出处红线保留，非正文拼写误报）。

## 红线
未 force push、未写 token、未登录、未编 404 证据、未篡改标准名、未跑 convert 脚本（保冻结标题）。

*End. Table+caption fixed and live-verified; 4x404 not reproduced (needs Muse URLs); dual scores pass; deployed 75570a08e.*
