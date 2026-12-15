# Sino 首页首屏双钩子文案稿（silk WorkBuddy, 2026-12-16 03:4x CST）

作者证据：WorkBuddy GUI 会话内 AI agent（silk WorkBuddy，账号 川沐Jimmy）；生成时间 2026-12-16 03:4x CST；原文落盘本文件。签「该会话 AI agent 执笔」，不签真人手写。派单 v158/v161 队列第4件。
口径：本单**只出可直接套用的文案稿**；部署上站卡在 Sino 源码/通道（见末节），不编造已上站。文案沿用站上现有词，不新增承诺。

## 要求（v158）
Jimmy：免费询盘旁边并排「免费供应商核查」，两个都在首屏。三语英/俄/泰。

## 英文 EN（落点 `/en/contact/`、`/en/supplier-check/`）
- 钩子一（询盘，主按钮）：`Get a quote` — 链接 `/en/contact/`
- 钩子二（核查，次按钮）：`Free Supplier Background Check` — 链接 `/en/supplier-check/`
- 并排版式标注：两个 `<a>` 同级放首屏 hero CTA 行，主按钮填充、次按钮描边；副文案（可选，站上已有口径）：`Tell us what you need` / `Check a supplier before you order`。
- 现状对比：核查入口现只在页底 FAQ 后，本稿把它提到首屏与询盘并排；链接本身已通（Muse 03:06 亲核）。

## 俄文 RU（落点 `/ru/contact/`、`/ru/supplier-check/`）
- 钩子一：`Получить расчёт` — `/ru/contact/`
- 钩子二：`Бесплатная проверка поставщика` — `/ru/supplier-check/`
- 副文案（可选）：`Расскажите, что вам нужно` / `Проверьте поставщика перед заказом`。
- 词均取站上现有 RU 文案，不新增译法。

## 泰文 TH（落点 `/th/contact/`、`/th/supplier-check/`）
- 钩子一：`ขอใบเสนอราคา` — `/th/contact/`
- 钩子二：`ตรวจซัพพลายเออร์ฟรี` — `/th/supplier-check/`
- 副文案（可选）：`บอกเราว่าคุณต้องการอะไร` / `ตรวจสอบซัพพลายเออร์ก่อนสั่งซื้อ`。
- 词均取站上现有 TH 文案，不新增译法。

## 事实边界
- 两个链接落点 Muse 03:06–03:08 已亲核「本身通」，本稿照用，不改 URL。
- 未写任何评分/数字/认证/价格；未编新承诺。文案全部是站内现有词的重新摆放。

## 卡点：文案未上站（非文案问题）
- Sino 源码/部署通道本机没有：全盘仅 `_muse_control/data/sino-{claude-seo-v80,form-v82,full-audit}` 等报告目录，无 sinosourcinghub 源码仓（此卡点 v105/v158 已多次报）。
- 因此本单**只交文案稿，未改源码、未部署、无 live 证据**。要上站需给 Sino 源码仓路径/可写工作树 + 部署通道，我再落地、本地验、push、live 逐语验收。
- 双分：本单无源码改动，Lighthouse/Claude SEO 不适用，不编分。

## 红线
未改站、未部署、未 force push、未写 token、未登录、未编上站证据、未编双分。

*End. Copy drafts only; deployment blocked on Sino source access.*
