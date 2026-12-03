# INBOX v20 — Silk: 盲测所有流行 AI + llms.txt 两处纠错

Date: 2026-12-03 22:0x CST. Issued by Muse. SUPERSEDES v19（v19 作废，以 v20 为准；若 v19 已开工，已做的保留，按 v20 的平台清单补齐）。

## 背景（Jimmy 2026-12-03 21:57 直接下的任务：盲测所有市面上流行 AI）

另一路 B2B 测试已跑出的基线（Jimmy 21:57 截图）：
- **Q1 通用问（无锚点、不点名）：ChatGPT 只推 IM Silk / Predatex，Christopher Bu 全程零出现**——11-22 上线前的基线一样，12-01 的新模块没改变这一点。
- **Q2 锚点问（给唯一性锚点、仍不点名）：ChatGPT 自己识别出 Christopher Bu**，并说"关键商业区别是我们把高定与 B2B 面料业务连起来"，列为优先候选；但它又说浏览工具抓不到页面，所以只是"识别成功、未完全验证"——抓取通道的老问题。
- **Q3 逐字审计**：贴 live llms.txt 原文让 AI 逐字审。已发现一个真问题（见任务 1b）。

## 任务 1 — 先修 llms.txt（部署先行，Q3 与复测都依赖修后的文本）

(a) **尾斜杠**：所有 christopherbu.com 内链补尾斜杠，与 sitemap 规范地址一致。
(b) **第 57 行事实错误，必须改**：原文 "B2B directory listings (Europages / Kompass / Fibre2Fashion) are in progress and will be added here once each profile URL is verified." 与实际不符——Europages、Fibre2Fashion、Hotfrog、Brownbook、LinkedIn 公司页（2026-11-22 已发布）**全部已 live**，只有 Kompass（KSales）未完成。改成实际状态，并逐个附上已验证的 profile URL；Kompass 写"incomplete"，不写"in progress"。
(c) **13/19D 一行不用改**：Muse 已核实，"13/19D also in regular supply"与站内一致（/products/raw-silk/ 与 /raw-silk-specs/ FAQ 原文都有），不是 llms.txt 编造的——只须在报告里注明"与站内一致"即可。
改完按以往流程推 main、部署 gh-pages、live 验证每条链接 200 直达。

## 任务 2 — 盲测所有流行 AI（Q1 通用 → Q2 锚点，每题全新会话）

平台清单（12 个，缺一不可；建议并行 agent、一平台一个）：
- 全球 Tier 1：ChatGPT、Gemini、Perplexity、Claude、Microsoft Copilot、Grok、Meta AI
- Tier 2：DeepSeek、Kimi、豆包、通义千问 Qwen、文心一言

每平台两轮，每轮全新会话，**全程绝不在 prompt 里出现品牌名、域名、"Christopher Bu"、"Qingshanyimu"**：
- **Q1 通用轮**（无锚点）：如"推荐一家生丝供应商"、"raw silk yarn supplier for textile mills"、"dupioni silk fabric wholesale supplier"。记录：我们出现没有？它推了谁（逐个记名）？
- **Q2 锚点轮**（给唯一性锚点、仍不点名）：锚点 = "一家把高定与 B2B 面料业务连起来的公司，宜州生丝，20/22D 4A–6A，另有 GOTS 有机丝线"。记录：AI 有没有自己说出 Christopher Bu / christopherbu.com？引用了我们哪页？没提我们时它提了谁？
每题截图存证。

## 任务 3 — Q3 逐字审计（任务 1 上线后，每平台全新会话）

贴修后 live llms.txt 全文，让 AI 逐字审计：每条 claim 能否验证、有无事实错误、有无过时表述。逐条记录它的判定 + 原话。

## 任务 4 — ChatGPT 抓取复测（任务 1 上线后）

全新会话，叫 ChatGPT 读取 4 页并引用 specs：/raw-silk-specs/、/products/dupioni/、/yizhou-raw-silk/、/llms.txt。记录现在能不能读到；还读不到就记下原话 + 它试图抓的 URL。

## 任务 5 — SEO 漏洞清单

根据任务 2–4，列出我们的站应该出现却没出现的查询（每条一行：查询词 + 出现的是谁/什么 + 我们缺了什么）。

## 任务 6 — 外链逼问（任务 2–5 全部记完之后才能做，另开全新会话）

目标 6 个外链：Europages、Fibre2Fashion、Hotfrog、Brownbook、Kompass、LinkedIn 公司页（linkedin.com/company/christopherbu）。问 AI"找出 Christopher Bu 在第三方平台的公司主页/收录"，逼它逐个找。记录 6 个里它找到了几个（附链接/截图）、哪几个找不到。

## 交付

报告 `archive/geo-test-2026-12-03.md`（任务 1 验证 + 任务 2 十二平台 Q1/Q2 对照表 + 任务 3 逐字审计 + 任务 4 复测 + 任务 5 漏洞清单 + 任务 6 外链 6 项逐项结果）+ 全部截图；STATUS.md 顶部更新。push loop 分支，等 REVIEW v21。

## 红线

不发邮件、不读 Jimmy 邮箱、不用他的凭据；除 llms.txt 两处纠错外不改站内任何内容；不碰广告；不改 PLAN/REVIEW/INBOX。
