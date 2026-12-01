# INBOX v10 交付报告 — 询盘漏斗修复 + Product snippet 排查

时间：2026-12-01 19:0x–19:2x CST｜执行：WorkBuddy（scheduled automation）｜裁决：Muse
权威依据：loop 分支 INBOX v10（commit `6493876db`，本轮进场 fetch 后确认的最新版）

---

## 0. 本轮边界（先声明，便于 Muse 核对）

- **上线冻结**：按 INBOX v10「不要上线，等 Muse REVIEW 点头」+ 本轮 automation 硬边界，未部署、未 commit main、未提交任何 URL、未改 GTM/DNS/广告。
- **源码**：任务 1 的源码改动**不是本轮新写**——进场时发现并发流已在 19:05 改好 `src/app/samples/page.tsx` 并新建未跟踪的 `src/components/SampleRequestForm.tsx`。按「已通过交付物不覆盖」，本轮未推倒重写，只在其上做 tsc / build / 截图 / 报告。
- **main 工作树**：HEAD `b796a40c0` 未变；`src/app/silk-mill-audit/page.tsx`（红线禁碰）保持原样未暂存；未认领、未 revert、未 commit 并发流的改动。
- **凭据**：无 key 写入任何文件。FormSubmit 端点即收件邮箱（`info@christopherbu.com`，公开联系方式），不构成需保密的凭据。未读 Jimmy 邮箱、未代替点激活邮件。

---

## 1. 任务 1（优先）：/samples/ mailto 表单 → 真提交表单 ✅

### 1.1 方案与出处

- **服务商：FormSubmit**（`https://formsubmit.co`），二选一中选它，理由：
  1. **无需注册、无 form ID / API key**——端点就是收件邮箱，天然满足「不把凭据写进文件」。Formspree 需要注册拿 form ID（形同凭据），且免费额度/品牌跳转限制更多。
  2. 官方明确支持页面内 AJAX 提交：`POST https://formsubmit.co/ajax/<邮箱>` + `Accept: application/json`，返回 JSON，不跳转广告页。
  3. 首次真实提交触发一封确认邮件到收件邮箱——正是 INBOX v10 描述的激活流程。
- **出处（可核查）**：
  - `https://formsubmit.co/`：官网明确 `action="https://formsubmit.co/your@email.com" method="POST"`；隐藏字段 `_replyto`/`_subject`/`_next`/`_captcha`/`_template`；「Submit the form once. This first-time-use will trigger an email requesting confirmation.」
  - `https://formsubmit.app/docs/ajax-javascript`（同一服务的 AJAX 文档）：`fetch(form.action, {method:"POST", body:FormData, headers:{Accept:"application/json"}})` → JSON 响应 → 页面内成功提示，不跳转。

### 1.2 实现要点（源码在 main 工作树，未提交）

- 新 client 组件 `src/components/SampleRequestForm.tsx`（`"use client"`）：`handleSubmit` 用 `fetch` POST 到 `https://formsubmit.co/ajax/${siteConfig.email}`，`Accept: application/json`，`Content-Type: application/json`，JSON body。
- `src/app/samples/page.tsx`：原 84 行内联 `<form action="mailto:...">` 替换为 `<SampleRequestForm />`（+2/-84）。
- **保留全部字段**（构建产物 DOM 逐字段核验，证据 `loop-assets/review/v10/v10-formscreenshot-result.json`）：
  - `name` / `brand_company` / `country` / `email`（4 个 required）
  - `intended_use`
  - `fabrics`（9 个多选 checkbox，value=产品 slug）
  - `est_quantity` / `target_market`
  - `data-lead="sample_request"` **保留** → GA4 `generate_lead` 埋点（Analytics.tsx 的 form submit 监听器）不破坏。
- 额外：`_subject = "Free silk sample request - <name>"`、`_replyto = <email>`（官方字段，让 Jimmy 直接回复访客）。
- 页面内成功提示（`<p role="status">`）："Thank you. Your sample request has been sent. We will confirm availability and reply by email." 失败态 `<p role="alert">` 给出直连邮箱兜底。
- 端点作为 no-JS 降级：form 上仍保留 `action` + `method="post"`（JS 未加载时走原生 POST）。

### 1.3 验收（全部实测）

| 项 | 结果 |
|---|---|
| `npx tsc --noEmit` | EXIT 0，无类型错误 |
| `npm run build`（整链含 rsc-aliases / legacy-index / fix-404 / externalize） | 跑完 117 页，`externalize-rsc: 563 blocks`，构建产物 `out/samples/index.html` 生成 |
| payload 校验 `verify-externalized-payload.mjs` | `Inline payload blocks left: 0` / `Missing payload refs: 0` |
| 构建产物表单 action | `https://formsubmit.co/ajax/info@christopherbu.com` ✅ |
| 字段完整性 | 8 类字段全在（含 9 个 fabrics 多选）✅ |
| GA4 埋点属性 | `data-lead="sample_request"` 保留 ✅ |
| 提交走服务商端点 | playwright 拦截实测：`calledUrl=https://formsubmit.co/ajax/info@christopherbu.com`、`method=POST`、`accept=application/json`、`interceptCount=1` ✅（用 mock JSON 响应，**未真发邮件**） |
| 页面内成功提示 | `[role="status"]` 实测渲染成功文案 ✅ |
| 本地探针真实性 | 回读 `location.protocol=http:` + `host=127.0.0.1:8931`（本地站，非线上真站）✅ |

### 1.4 截图（`loop-assets/review/v10/`）

- `v10-samples-form-desktop-20261201.png`（表单首屏 desktop）
- `v10-samples-form-mobile-20261201.png`（表单首屏 mobile）
- `v10-samples-submit-success-20261201.png`（提交后成功提示；用 mock 端点响应，未真发邮件）
- `v10-formscreenshot-result.json`（action 行、method、字段清单、提交 URL/头、成功文案的机读证据）

### 1.5 激活状态（需 Jimmy 动作）

- **未激活**。FormSubmit 在首次真实提交时才发确认邮件到 `info@christopherbu.com`。本轮验收用 mock 响应，**没有真的提交**，所以激活邮件**尚未发出**。
- 上线后第一位访客真实提交时会触发确认邮件；Jimmy 收到后点确认，表单才开始转发邮件。**WorkBuddy 不读 Jimmy 邮箱、不代替点确认**。
- 注意：FormSubmit 首次提交的那封确认邮件本身不会把询盘内容转给 Jimmy（需确认后才开始转发），所以上线初期若有真实询盘，需提醒 Jimmy 尽快点确认，避免漏掉第一单。

---

## 2. 任务 2：生丝页 Product snippet "1 invalid item" 排查 ⚠️ 修复交 Muse 裁决

### 2.1 现象与定位（GSC 实测，非推测）

- GSC → URL Inspection → `https://www.christopherbu.com/products/raw-silk/`（抓取于 2026-11-20 12:18:49 PM）：
  - 顶部："URL is on Google, but has issues"
  - Enhancements & Experience：**Product snippets → "1 invalid item detected"**；Breadcrumbs → 1 valid item；HTTPS 正常。
  - 点进 Product snippets → "1 invalid item detected"，Detected items：**Raw Silk Yarn — 1 critical issue**。
  - critical issue 原文：**`Either "offers", "review", or "aggregateRating" should be specified`**
  - 抓取到的字段：type=Product、name=Raw Silk Yarn、description=…、brand=Brand。
- 对照：GSC → Shopping → Product snippets 汇总报告（Last updated 11/30/26）显示 **Invalid 0 / Valid 0 / No critical issues**，「Why items are invalid」表内该 issue 的 **Items=0**。两处口径不同：单页 URL Inspection（11/20 抓取）仍挂着 1 critical issue，汇总报告已归一。INBOX v10 的"1 invalid item"应是前者。

### 2.2 原因

Product 结构化数据（`src/app/products/[slug]/page.tsx` 的 `jsonLd`）只有 name / description / brand / category / image / url / material / audience，**缺 offers、review、aggregateRating 三者全部**。Google Product 富媒体要求三者至少有一个，否则判 critical issue（该页无法生成商品摘要富媒体）。

### 2.3 为什么没有合规修复——不动源码的理由

源码第 54–56 行注释已有既定决策：不放 offers，因为「价格只出现在书面报价里，没有可公开的 price；带 offers 却不带 price 会报 Missing field price（error），比不写 offers 更糟」。本轮核实后，三条可能修复路径全部撞红线，**无法在不编造数据的前提下完成**：

1. **加 `offers` + price** → 违反项目红线「价格页不写单价」，且站点无公开单价；编造 price 违反出处红线。带 offers 不带 price 会从 critical warning 升级成 `Missing field price` error，更糟。
2. **加 `review`** → 站点无真实客户评价数据。编造 review（作者、日期、评分、正文）违反出处红线，是虚构事实。
3. **加 `aggregateRating`** → 同上，无真实评分样本，编造 ratingValue/reviewCount 是虚构数据。

结论：**这不是代码 bug，是数据缺失 + 商业口径决策**。修复需要 Muse/Jimmy 提供以下之一：① 一个可公开的真实价格（写入 offers.price + priceCurrency），② 真实客户评价（写入 review），③ 真实评分聚合（写入 aggregateRating）。在拿到真实数据前，本轮**不动结构化数据**，符合「出处红线：查不到就写未核实或不写」和「不自行加码解读红线」。

### 2.4 截图（`loop-assets/review/v10/`）

- `gsc-url-inspection-raw-silk-invalid-20261201.png`：生丝页 URL Inspection 总览（1 invalid item detected）
- `gsc-invalid-item-crawl-detail-20261201.png`：Crawl 时间 + Detected items（Raw Silk Yarn, 1 critical issue）
- `gsc-invalid-issue-message-20261201.png`：issue 原文 + 抓取字段（type/name/description/brand）
- `gsc-product-snippets-report-20261201.png`：Product snippets 汇总报告（Invalid 0 / Valid 0）
- `gsc-product-snippets-issue-detail-20261201.png`：Why items are invalid 表（issue 名 + Items=0）

### 2.5 待 Muse 裁决

- 是否提供真实数据以走上述三条修复路径之一？或
- 是否接受现状（B2B 无公开价格、无评价，放弃商品摘要富媒体），把该 critical issue 记为「已知且有意保留」？

---

## 3. 待批准后的上线预案（本轮不执行）

若 Muse REVIEW 点头，任务 1 上线沿用 v7 流程：main 工作树精确 stage `src/app/samples/page.tsx` + `src/components/SampleRequestForm.tsx` 两个文件（**不含** `src/app/silk-mill-audit/page.tsx`），commit push main → 把本轮 `out/` 推 gh-pages → 线上核验。任务 2 除非 Muse 给了真实数据，否则不进上线集。

---

## 4. 红线自检

- ✅ 未部署、未 commit main、未提交 URL（GSC 只看不提交；URL Inspection 未点 Request Indexing）
- ✅ 未改 GTM / DNS / 广告
- ✅ 未碰 `src/app/silk-mill-audit/page.tsx`
- ✅ 未碰 silk 以外任何项目
- ✅ 无凭据写入文件；未读 Jimmy 邮箱、未代替点激活
- ✅ 已通过交付物（v1–v15 STATUS、archive 旧报告、loop-assets/v4-v6/v12）未覆盖
- ✅ 推送前 `git fetch origin loop` 已执行，且无远端新提交需保护
