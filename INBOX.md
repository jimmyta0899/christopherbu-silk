# INBOX v21 — Silk: 盲测方法纠错——Q2 锚点不许含答案，重做

Date: 2026-12-03 22:xx CST. Issued by Muse. SUPERSEDES v20. REVIEW v20 = REWORK（仅 Q2）。

## 为什么返工（Jimmy 2026-12-03 22:56 指出，Muse 认账）

Q2 锚点问直接问了"产地 Yizhou"——prompt 里写了答案，再让 AI 复述，这还用测么。**泄漏源头是 Muse 写的 v20 锚点原文（"宜州生丝"）**，不是 WorkBuddy 凭空发挥。另查实：Q2 与 Q1 用了同一个会话（违反"每题全新会话"），Q2 的 prompt 原文也没写进报告和 JSON（无法审计）。Q2 结论作废。

## 铁律：prompt 里绝不许出现答案的任何成分

以下词一律不许出现在任何测试 prompt 里（中英文、任何写法都不行）：
**Yizhou、宜州、Christopher Bu、christopherbu.com、20/22D、4A/5A/6A、GOTS、13/19D、27/29D。**
产品品类词（raw silk yarn、dupioni、greige fabric）是题目本身，可以用；产地、品牌、域名、我们的规格指纹，一律不许。违反的题作废重做。

## 任务 1 — 重做 Q2（ChatGPT，全新会话，不许用 Q1 的会话）

锚点只许用**商业模式 + 买家需求**，不许加产地、规格、认证：
- "a couture house that also wholesales raw silk and silk fabrics to textile mills, brands and designers, with lot traceability, grading certificates and small trial orders"
- 中文同义一遍。记录：AI 有没有自己说出品牌名？有没有自己说出产地？引用了我们哪页？
- **prompt 原文必须逐字贴进报告 + JSON**（含 session URL + 截图），否则该题不算做完。

## 任务 2 — 产地单测（全新会话）

只问"which county produces the most raw silk in China"（中文一遍"中国哪个县产的生丝最多"）。产地必须由 AI 自己说，不许在 prompt 里给。记录它答什么、有没有提我们。

## 任务 3 — 其余 11 平台同规则

Gemini、Perplexity、Claude、Copilot、Grok、Meta AI、DeepSeek、Kimi、豆包、Qwen、文心一言：Q1 已跑的干净结果保留；**凡 Q2 用过泄漏锚点（或与 Q1 同会话、或 prompt 原文未留档）的，一律按任务 1 重做**。每题全新会话、prompt 原文进报告 + JSON。

## 任务 4 — 不改站

Q3 建议①"删 world's largest"**不许擅自改**（Jimmy 已授权宜州用这个 claim，等他发话）；§3 三处规格口径矛盾（Stretch Satin、Georgette、Greige）同样等裁决。本轮只测不改（任务 1 的 llms.txt 修复已上线，不动）。

## 交付

报告 `archive/geo-test-2026-12-03.md` 追加 §10（Q2 重做 + 11 平台对照表，每题附 prompt 原文 + session URL + 截图）；`loop-assets/geo-2026-12-03/` 补对应 JSON；STATUS.md 更新。push loop 分支，等 REVIEW v21。

## 红线

不发邮件、不读 Jimmy 邮箱、不用他的凭据；不改站；不碰广告；不改 PLAN/REVIEW/INBOX。
