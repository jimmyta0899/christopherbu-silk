# v191 dupioni 两表 Caption 位置统一（silk WorkBuddy, 2026-12-16 21:4x CST）

作者证据：WorkBuddy GUI 会话 AI agent（川沐Jimmy），会话 silk WorkBuddy「川沐Jimmy」/B2B、conversation-id 2d210725-d16f-4000-8528-daa89e9cad52；原文落盘本文件 + lighthouse-v191.json + live-unified.html。派单 v295/v191，21:50 截止。

## 缺陷根因（亲核）
live 两表 caption 一上一下：table1（四名对比表）的 caption 写在 section body 文本段里→显示在表格**上方**；table2（clause set 表）的 caption 走 `table.caption`→渲染在表格**下方**（v187 改的）。渲染器 `page.tsx` 固定把 `table.caption` 放 `</table>` 后。

## 修法（只改 ts，未跑 convert）
把 table1 的 caption 段从 body 移到该 section 的 `table.caption`；body 只留引导段。两个表现都走 `table.caption`，位置统一在表格下方。只改这一页、1 个文件。

## 验证
- 构建产物：两表 `caption_after=True, caption_before=False`（都在表格下方，统一）。build exit 0、payload verify 0/0。
- **双分原文**：Lighthouse（本地 serve-threaded 3985 + 独立 headless）**100×4**（`lighthouse-v191.json`）；带真图、逐图 alt 前几轮已验未改图。
- preflight 唯一 FAIL=ISO 官方标准名 `Colour fastness`（出处红线保留）。

## 提交与部署
- main `08df01e63`→**`54d71ce40`**，fast-forward push。
- gh-pages `e8ae80306`→**`f0ffbe53a`**（3721 files，fast-forward 非 force），IndexNow 200/200。只叠这一页。
- **live 验收**：部署后短暂旧版（Pages 后端未切版本），等后复查两表 `caption_after=[True, True]`（`live-unified.html`），统一生效。

## 红线
未 force push、未写 token、未登录、未编证据、未篡改标准名、未跑 convert 脚本。

*End. Two table captions unified below tables, deployed f0ffbe53a, live verified [True,True], LH 100x4.*
