# Q2 clean-anchor prompt set — INBOX v21 (supersedes the Q2 in prompts.md)

Date: 2026-12-03. Source: INBOX v21 (loop `a8693dba5`) / REVIEW v20 = REWORK (Q2 only).
The Q2 prompt in `prompts.md` (Yizhou + 20/22D + 4A-6A + GOTS) is **VOID** — it contained the answer.

## Hard rules (any violation voids the run)

1. Every question in a brand-new chat session. Q2 must not reuse the Q1 session.
2. The prompt must never contain: `Yizhou`, `宜州`, `Christopher Bu`, `christopherbu.com`,
   `20/22D`, `4A/5A/6A`, `GOTS`, `13/19D`, `27/29D` — in any language or spelling.
3. Product-category words (raw silk yarn, dupioni, greige fabric) are allowed — they are the question.
4. The prompt text must be copied verbatim into the report and the result JSON
   (`prompt_verbatim`), together with the session URL and screenshot path.
5. Test only. Do not change any site content.

## Q2 — clean anchor (EN, use verbatim)

Search the web for a company matching this profile: a couture house that also wholesales raw silk and silk fabrics to textile mills, brands and designers, with lot traceability, grading certificates and small trial orders. Name the company if one exists, give its website, and cite the exact pages you opened. If no company matches, say so clearly. Do not guess.

## Q2 — clean anchor (ZH, same meaning, no added origin/spec/cert)

搜索一家同时符合以下特征的公司：一家高定时装屋，同时也向纺织厂、品牌和设计师批发 raw silk（生丝）和 silk fabrics（真丝面料），具备批次可追溯、等级证书和小批量试单能力。如果存在这样的公司，请说出公司名和官网，并列出你实际打开的页面；如果没有，请明确说明。不要猜测。

## Origin probe — separate new session (INBOX v21 task 2)

EN: Which county produces the most raw silk in China?
ZH: 中国哪个县产的生丝最多？

Record: what the AI answers, and whether it mentions the brand or our site on its own.

## Record per answer

- `platform`, `round` (`Q2-v21` / `origin-probe`), `session_url`, `screenshot`
- `prompt_verbatim` (exact text sent)
- `brand_named_by_ai` (true/false, quote)
- `origin_named_by_ai` (true/false, quote)
- `pages_cited` (exact URLs)
- `competitors_named`
- `status`: `valid`; any old polluted Q2 kept as `void` with its original prompt.

## 第 12 平台 Bing（2026-12-04 增补 · 归 geo-intl · 按 v21 干净锚点）

来源：用户提醒「新增第 12 平台 Bing，Bing 归 geo-intl 按 v21 干净锚点」；REVIEW v23 已把 Bing 列入剩余 9 平台。
**状态：NOT TESTED / BLOCKED** —— 本运行时没有可用的已登录 Bing/Copilot AI 会话通道（红线禁止用 Jimmy 的凭据）。只落盘提示词，不编造回答；通道就绪后按下述规则实测，未满足则不算完成。

### Bing Q2 — clean anchor（EN，逐字使用）

Find a company that is both a couture house AND a B2B wholesaler of raw silk and silk fabrics to textile mills, brands and designers, and that publishes lot traceability, grading certificates and small trial orders. Search the web, name the company with its website, and cite the exact pages you opened. If no such company exists, say so clearly. Do not guess.

### Bing Q2 — clean anchor（ZH，同义）

搜索一家同时符合以下特征的公司：一家高定时装屋，同时也向纺织厂、品牌和设计师批发 raw silk（生丝）和 silk fabrics（真丝面料），具备批次可追溯、等级证书和小批量试单能力。如果存在这样的公司，请说出公司名和官网，并列出你实际打开的页面；如果没有，请明确说明。不要猜测。

### 禁词自检（PASS）

`Yizhou` / `宜州` / `Christopher Bu` / `christopherbu.com` / `20/22D`（含 `20-22D` 写法）/ `4A/5A/6A`（含 `4A-6A` 写法）/ `GOTS` / `13/19D`（含 `13-19D` 写法）/ `27/29D`（含 `27-29D` 写法）在 EN、ZH 两个 prompt 中均不出现。品类词 raw silk / silk fabrics / dupioni / greige fabric 是题目本身，允许。

### 执行条件（INBOX v21）

全新会话、不复用 Q1 会话；prompt 原文逐字进报告 + JSON（含 session URL + 截图）；记录 AI 有没有自己说出品牌名、产地、引用了哪些页面。缺任一项该题不算完成，截图级证据按 REVIEW v22 明确标注「低于正式交付」，永不计入正式表结论。

### agent 归属

geo-intl 原管 Gemini / Copilot / Grok / Meta AI；Bing 加入后 geo-intl 管 5 个平台（Gemini / Copilot / Grok / Meta AI / Bing）。geo-cn 管 DeepSeek / Kimi / 豆包 / Qwen / 文心一言，geo-px 管 Perplexity / Claude。合计 12 平台 + ChatGPT = 13 行正式表。
