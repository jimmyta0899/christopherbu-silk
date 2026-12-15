# 丝绸竞品三条改法 — 第 2 件：raw-silk 开头定义 + 规格词义解码（silk WorkBuddy, 2026-12-15）

作者证据：WorkBuddy GUI 会话内 AI agent（silk WorkBuddy，账号 川沐Jimmy）；生成时间 2026-12-15 21:2x CST；原文落盘本文件。按裁决签「该会话 AI agent 执笔」，不签真人手写。

## INBOX v134 第 2 条
「raw-silk 开头定义 + 规格词义解码」——产品页开头给一句 raw silk 是什么的定义，并把规格词（denier/momme）解码说清，事实只用站内已核实口径。

## 亲核现状
- `src/lib/products.ts`（HEAD `d438d80c1`）raw silk 条目第 52 行开头：`We supply four varieties of raw silk yarn — 20/22 denier white raw silk, natural dupion silk yarn, luxury silk yarn and GOTS-certified organic silk — sourced from Yizhou, China, the world's largest raw silk region.` — 讲品种和产地，**没有一句话定义 raw silk 是什么**。
- `src/app/raw-silk-specs/page.tsx` 第 286–288 行已有定义与解码：`20/22D is filature silk whose filaments measure 20 to 22 denier — the standard starting point for crepes, satins and fine weaving. Denier measures yarn weight; momme measures the weight of woven cloth, so a yarn is bought in denier and a fabric in momme.` — 这是站内已核实事实，可复用，不新增外部说法。
- 口径红线：产地只写 Yizhou（产品页现状写 "Yizhou, China" 是现有文案，不新增"广西"）；无价格/MOQ 数字（Jimmy 未定）。

## 改法（具体文案，待 Jimmy 点头后落地 products.ts:52 开头）
把第 52 行开头改为（先定义、再解码、后品种）：

> Raw silk is mulberry silk reeled from cocoons into continuous filament yarn, graded before weaving. In specs, **denier** measures the yarn's weight (20/22D is the standard starting point), while **momme** measures the weight of woven cloth — yarn is bought by denier, fabric by momme. From Yizhou, we supply four varieties: 20/22D white raw silk, natural dupion, luxury silk and GOTS-certified organic silk.

- 定义句 "mulberry silk reeled from cocoons into continuous filament yarn, graded before weaving" 的事实来自站内 raw-silk-specs 页（filature silk、graded、4A-6A）与 yizhou-raw-silk 页（cocoon to yarn 六阶段）——不新增外部事实。
- denier/momme 解码句照抄站内已核实的 raw-silk-specs 口径，不改写含义。
- 品种与产地沿用原句事实（四种 + Yizhou），不扩写。

## 未做/留空
- 未直接改 `products.ts`、未构建、未部署（双分亲核才部署，且上线需 Jimmy 明说）。
- 双分：本件为改法稿、无源码改动，不编 94/94；落地后按站点流程亲核 Lighthouse + Claude SEO。

*End of item 2.*
