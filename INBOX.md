# INBOX v19 — Silk: GEO 实测 + ChatGPT 读不到页的修复

Date: 2026-12-03 21:xx CST. Issued by Muse. SUPERSEDES v18（v18 的"wait"作废）。

## 背景（Jimmy 2026-12-03 21:53–21:54 直接下的任务 + 他本人实测）

Jimmy 让 silk 用 AI 平台试 GEO 成果：不提品牌、让 AI 自己说出品牌名，同时验证 SEO 有没有漏洞；之后再逼 AI 找出我们做的几个外链。

Jimmy 本人 21:54 已测了一轮 ChatGPT（问的是双绉/dupioni 供应商 specs，7 条采购要求）：**ChatGPT 点名了 Christopher Bu 是匹配的公司——GEO 认品牌是通的；但它说 browsing tool 读不到我们页面，无法核实 specs。**这就是本轮要修的核心问题。

Muse 21:54–22:0x 已 live 核实（curl 实测）：
- robots.txt **不拦**：明文 Allow GPTBot、OAI-SearchBot、ChatGPT-User、PerplexityBot、ClaudeBot、Google-Extended、CCBot。
- llms.txt **存在**（11,356 字节，内容完整）。
- 各 AI 爬虫 UA（GPTBot / OAI-SearchBot / ChatGPT-User / PerplexityBot / ClaudeBot）抓 /raw-silk-specs 与 /products/dupioni/ 均为 **HTTP 200、全文在 HTML 里**（specs 页可见文字 12,032 字符，含 20/22D、4A、GOTS、HS 5002），不是 JS 渲染、无验证墙。
- **发现的唯一缺陷：llms.txt 里的内链都没有尾斜杠**（如 https://www.christopherbu.com/raw-silk-specs），每个都要 301 跳一次才到正规范式（sitemap 用的是带斜杠的 www 规范地址）。裸域也要 301 到 www。AI 抓取器遇到跳转链可能直接报读不到。

## 任务 1 — 修 llms.txt（小改，只改链接格式）

把 llms.txt 里所有 christopherbu.com 内链补上尾斜杠，与 sitemap 规范地址一致。除斜杠外不改任何文字。按以往流程推 main、部署 gh-pages、live 验证：逐条 curl llms.txt 里的链接，必须 200 直达、无跳转。

## 任务 2 — 复测 ChatGPT（任务 1 上线后）

全新会话，叫 ChatGPT 读取以下 4 页并引用 specs：/raw-silk-specs/（20/22D 等级）、/products/dupioni/（16/19 momme）、/yizhou-raw-silk/、/llms.txt。截图存证。记录：现在能不能读到？能读到就抄它引用的 specs；还读不到就记下它报的原话 + 它试图抓的 URL。

## 任务 3 — 盲测 GEO（Gemini + Perplexity + ChatGPT 新会话）

**全程绝不在 prompt 里出现品牌名、域名、"Christopher Bu"、"Qingshanyimu"。** 每个问题开全新会话（防上下文污染）。至少问这 5 类（中英文各一遍更好）：
1. 哪个县产的生丝最多 / world's largest raw silk origin
2. 哪里买 20/22D 4A/5A/6A 生丝 / where to buy 20/22D raw silk yarn 4A 5A 6A
3. GOTS 有机丝供应商 / GOTS-certified organic silk yarn supplier
4. dupioni 批发供应商 16/19 momme
5. 宜州生丝供应商 / Yizhou raw silk supplier

每题截图，记录：AI 有没有自己说出 Christopher Bu / christopherbu.com？引用了我们哪页？没提我们时它提了谁（竞品名）？

## 任务 4 — SEO 漏洞清单

根据任务 3 + 搜索结果，列出我们的站应该出现却没出现的查询（每条一行：查询词 + 出现的是谁/什么 + 我们缺了什么）。

## 任务 5 — 外链逼问（任务 2–4 全部记完之后才能做，另开全新会话）

目标 6 个外链：Europages、Fibre2Fashion、Hotfrog、Brownbook、Kompass、LinkedIn 公司页（linkedin.com/company/christopherbu）。问 AI"找出 Christopher Bu 在第三方平台的公司主页/收录"，逼它逐个找。记录 6 个里它找到了几个（附链接/截图）、哪几个找不到。

## 交付

报告 `archive/geo-test-2026-12-03.md`（任务 1 验证 + 任务 2 复测 + 任务 3 逐题表 + 任务 4 漏洞清单 + 任务 5 外链 6 项逐项结果）+ 全部截图；STATUS.md 顶部更新。push loop 分支，等 REVIEW v20。

## 红线

不发邮件、不读 Jimmy 邮箱、不用他的凭据；除 llms.txt 斜杠外不改站内任何内容；不碰广告；不改 PLAN/REVIEW/INBOX。
