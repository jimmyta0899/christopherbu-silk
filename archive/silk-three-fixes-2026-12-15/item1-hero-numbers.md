# 丝绸竞品三条改法 — 第 1 件：首屏 MOQ/样品/交期数字（silk WorkBuddy, 2026-12-15）

作者证据：WorkBuddy GUI 会话内 AI agent（silk WorkBuddy，账号 川沐Jimmy）；生成时间 2026-12-15 21:1x CST；原文落盘本文件。按裁决签「该会话 AI agent 执笔」，不签真人手写。

## INBOX v134 第 1 条
「首屏 MOQ 样品交期数字 Jimmy 定未定留空」——即：首屏若有 MOQ/样品/交期数字，必须是 Jimmy 已定的真实值；未定就留空，不编。

## 亲核现状（`site/src/app/page.tsx`，HEAD `d438d80c1`）
- 首屏 Hero（第 69–100 行）：H1 `Raw Silk and Fabrics, sourced from the world's Silk Capital.`；AnswerBlock "In short" 讲供货范围与认证（无数字承诺）；两个 CTA `Free Sample` / `Explore Products`。
- **首屏没有 MOQ 数字、没有交期（lead time）数字、没有样品收费数字**。
- 页面后段（第 194 行）有 `HS heading 5002, 60 kg bale packing, MOQ, FOB/FCA terms and T/T`——是"有 MOQ 这个概念"的表述，不是具体数值；第 411/480 行 `Free samples ... you cover the courier only`——样品免材料费、买家付快递，无金额数字。

## 判定与改法
- **现状符合"留空"要求**：首屏没有编造的 MOQ/样品费/交期数字。不改数字，不填猜测值。
- 改法建议（不部署，等 Jimmy 定）：若 Jimmy 日后定了具体 MOQ/交期/样品费，按"首屏 AnswerBlock 下加一行短数字条"摆放（数字+单位+适用条件，来源标 Jimmy 定版日期）；**未定之前保持现状，不新增任何数字**。
- 缺口/待 Jimmy 定：MOQ 具体值、交期天数、样品费金额（如有）——三项均未定，留空不编。

## 红线自检
未改站、未部署、未编数字、未 force push、未写 token、未登录、未 reload。双分不适用（本件无源码改动，仅核对+留空判定）；若后续落数字再按流程亲核 94/94。

*End of item 1.*
