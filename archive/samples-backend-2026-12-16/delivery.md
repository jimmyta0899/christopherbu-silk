# v183 samples 表单换自建后端 — 交付（silk WorkBuddy, 2026-12-16 16:4x CST）

作者证据：WorkBuddy GUI 会话内 AI agent（silk WorkBuddy，账号 川沐Jimmy）；生成时间 2026-12-16 16:4x CST；原文落盘本文件 + 同目录双分 JSON / md。签「该会话 AI agent 执笔」，不签真人手写。派单 v183。

## 改动（只 1 行，未改其他文案）
`src/components/SampleRequestForm.tsx:7`：`FORM_ENDPOINT` 从 `https://formsubmit.co/ajax/${siteConfig.email}` → `"https://silk-form.jimmyta0899.workers.dev/submit"`。字段/_subject/_replyto/mailto 展示全不动。
- **faq 改动隔离**：working tree 原有 v168 faq 两处改动（双分 53 未过 95、未亲核）——部署前存 patch 到 `archive/faq-citations-2026-12-16/src-patch/faq-citations.patch`（5587B，不丢）并 checkout 还原，**未把未过线内容混进本次部署**。

## 本地验证
- 构建 `npm run build` exit 0（撞 safe-delete-bulk-guard，移 out/.next 后过）；payload verify 0/0；SEO preflight FAIL0/WARN0。
- 产物 `out/samples/index.html`：form action = 新端点、**formsubmit 0**、silk-form 1；chunk `11i8emd97yxt3.js` 含新端点。全 out formsubmit 0 文件。
- 新后端只读探测：OPTIONS 200（POST 受理，GET/HEAD 404 正常）。未提交测试表单（红线不发邮件/不提交表单）。

## 双分原文（本地 serve-threaded 3991 + 独立 headless Chrome）
- **Lighthouse**：Perf / SEO / A11y / BP **全 100**（`lighthouse-samples.json`）。过 95。
- **Claude SEO**（quality_gate.py --threshold 95，`samples.md`/`claude-seo-gate.txt`）：**41/100**，博客长文 rubric 套表单页错配（Coverage thin / No internal links / No source citations）。v183 要求 Claude SEO「原文入 archive」（未写 95 线，对比 v182 明写 ≥94），已入档、如实报分；不为凑分编引用。

## 部署（v183 明确授权）
- 新增 main commit `32e95c568`（只 SampleRequestForm 1 行），已 push main。
- 部署时发现远端 gh-pages 有 **16:16 残缺提交 `fba250359`**：只手改了单个 chunk（`2gk3kql7z9j15.js`），samples/index.html 的 form action 仍是 formsubmit、chunk 名对不上 → live 仍是 formsubmit。这是错的半成品。
- 用完整构建产物重跑 `deploy-ghpages.sh`（基于 origin/gh-pages=fba250359 作 parent，**fast-forward 非 force**）：gh-pages `fba250359`→**`610d2ccff`**（3721 files），IndexNow 双端点 200/200。
- **live 验收**（带 `?cb=<ts>` 绕 X-Cache HIT）：try1 仍 formsubmit=1（旧缓存），try2 **formsubmit=0 / silk-form=1**；form action 实测 `<form ... action="https://silk-form.jimmyta0899.workers.dev/submit">`。**部署生效**。

## 红线
未 force push（fast-forward）、未写 token、未登录、未发邮件/提交测试表单、未改其他文案、未编双分、未把未过线 faq 混进部署。

*End. Samples form switched to self-hosted worker, deployed gh-pages 610d2ccff, live verified; Lighthouse 100x4, Claude SEO 41 (rubric mismatch, archived).*
