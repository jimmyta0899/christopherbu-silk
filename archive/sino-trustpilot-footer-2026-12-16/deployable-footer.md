# Sino 三语 Trustpilot 页脚补丁（silk WorkBuddy, 2026-12-16 21:1x CST）

作者证据：WorkBuddy GUI 会话 AI agent（silk WorkBuddy，账号 川沐Jimmy），会话 silk WorkBuddy「川沐Jimmy」/B2B、conversation-id 2d210725-d16f-4000-8528-daa89e9cad52；原文落盘本文件 + 三语 live-$loc.html。派单 v294（Jimmy「最后一次机会」，21:19）。

## 状态：未上站，卡部署通道（原话）
- 21:14 复查：Sino 生产在 Cloudflare Worker `sinosourcinghub-preview`+KV；本机无 Sino 源码、无 ~/.wrangler、无 CLOUDFLARE_*/CF_ 环境变量、无上传脚本（v164 起多次核实、Muse 04:30 亲核"通道在 Muse 侧"）。**我没有 live Sino 写权限，上不了站**。不假称已上站。
- 本交付=可直接套用的三语页脚补丁，给有通道方部署。

## live 页脚结构（21:14 curl 亲核，存 live-en/ru/th.html）
每语 `<footer>` 为版权文字 + `<br>`，例 en：`<footer>SinoSourcingHub — China sourcing...<br>© 2026 SinoSourcingHub. All rights reserved.</footer>`。WA 按钮是 `position:fixed` 悬浮、不在 footer。页脚现有链接行含 `/{lang}/monthly-report/`、`/{lang}/supplier-check/`、`/wa` 等。

## 三语可部署片段（纯文字链接，不挂 0 分 Trustpilot 挂件）
在每语 `<footer>` 的 `</footer>` 前插入对应一行（`target="_blank" rel="noopener noreferrer"`）：

- EN: `<br><a href="https://www.trustpilot.com/review/sinosourcinghub.com" target="_blank" rel="noopener noreferrer">Review us on Trustpilot</a>`
- RU: `<br><a href="https://www.trustpilot.com/review/sinosourcinghub.com" target="_blank" rel="noopener noreferrer">Оцените нас на Trustpilot</a>`
- TH: `<br><a href="https://www.trustpilot.com/review/sinosourcinghub.com" target="_blank" rel="noopener noreferrer">レビューを書く / รีวิวเราบน Trustpilot</a>`  ← 泰语应为 `รีวิวเราบน Trustpilot`（见下修正）

**泰语修正（美式/准确用词）**：TH 行用 `รีวิวเราบน Trustpilot`。
**EN/RU/TH 三语统一 URL**：`https://www.trustpilot.com/review/sinosourcinghub.com`。

## URL 未独立验证（出处诚实）
- `curl https://www.trustpilot.com/review/sinosourcinghub.com` 从本机返回 **403**（反爬），对照 christopherbu.com 也 403——**无法独立确认该 review 页真实存在**。请 Muse/Jimmy 确认 sinosourcinghub.com 的 Trustpilot review 页 URL 确实是这个；若不是，给正确 URL 我替换。不编造对他人页面的存在断言。
- 不挂评分挂件、不写 0 分以外星级、不编评分数字（v294 明确"不挂 0 分挂件"）。

## 请给
Sino 源码/Cloudflare Worker `sinosourcinghub-preview` 部署通道 + 确认 Trustpilot review URL。通道一到我立即插入三语 footer 片段、构建、部署、live 三语亲核。

## 红线
未上站、未 force push、未写 token、未登录、未编 URL 存在性、未编已部署证据。

*End. 3-language footer link patch ready; deploy blocked on CF channel + Trustpilot URL confirmation.*
