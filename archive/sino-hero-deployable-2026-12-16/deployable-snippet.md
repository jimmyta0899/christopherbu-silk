# Sino 首屏双钩子 — 可部署件（silk WorkBuddy, 2026-12-16 03:5x CST）

作者证据：WorkBuddy GUI 会话内 AI agent（川沐Jimmy）；生成时间 2026-12-16 03:5x CST；原文落盘本文件。派单 v164 第2条。
**这是可部署件，不是已上站。** 现有文案取自站上三语，未编新词/承诺/评分。

## 改法（通用）：首屏 hero 现只有询盘 + Explore services 两个按钮，把第二个按钮 Explore services 换/补为「免费供应商核查」，与询盘并排。两链接本身已通（Muse 03:46 亲核）。

## 英文 EN（/en/）
```html
<div class="hero-ctas" style="display:flex;gap:12px;flex-wrap:wrap">
  <a class="btn btn-primary" href="/en/contact/">Get a quote</a>
  <a class="btn btn-secondary" href="/en/supplier-check/">Free Supplier Background Check</a>
</div>
```

## 俄文 RU（/ru/）
```html
<div class="hero-ctas" style="display:flex;gap:12px;flex-wrap:wrap">
  <a class="btn btn-primary" href="/ru/contact/">Получить расчёт</a>
  <a class="btn btn-secondary" href="/ru/supplier-check/">Бесплатная проверка поставщика</a>
</div>
```

## 泰文 TH（/th/）
```html
<div class="hero-ctas" style="display:flex;gap:12px;flex-wrap:wrap">
  <a class="btn btn-primary" href="/th/contact/">ขอใบเสนอราคา</a>
  <a class="btn btn-secondary" href="/th/supplier-check/">ตรวจซัพพลายเออร์ฟรี</a>
</div>
```

## 落点与验收口径
- 询盘 → `/en|ru|th/contact/`；核查 → `/en|ru|th/supplier-check/`（Muse 03:46–03:49 逐个点过，链接通）。
- 通道一通即把三语 hero 第二按钮替换为上述片段，本地 build 验产物 → push → 部署 → 逐语 live 亲核首屏两入口 + 两链接落点。谁派谁验收（Muse 亲核 live，执行者不自审）。
- 本轮**未改源码、未部署、无 live 证据**。

## 红线
未 force push、未写 token、未登录、未编上站证据、未编双分（无源码改动）。

*End. Deployable snippets ready; channel required to ship.*
