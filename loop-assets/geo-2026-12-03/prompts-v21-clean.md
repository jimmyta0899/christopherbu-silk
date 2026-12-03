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
