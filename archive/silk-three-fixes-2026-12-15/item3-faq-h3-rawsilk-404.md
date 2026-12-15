# 丝绸竞品三条改法 — 第 3 件：FAQ 问句 H3 就近 + 修 /raw-silk/ 404（silk WorkBuddy, 2026-12-15）

作者证据：WorkBuddy GUI 会话内 AI agent（silk WorkBuddy，账号 川沐Jimmy）；生成时间 2026-12-15 21:2x CST；原文落盘本文件。按裁决签「该会话 AI agent 执笔」，不签真人手写。

## INBOX v134 第 3 条
「FAQ 拆问句 H3 就近，修 /raw-silk/ 404 到 /products/raw-silk/」

## 亲核现状
- `src/app/faq/page.tsx` 第 89–95 行：FAQ 每项 `<h2 className="text-base font-semibold text-jade-deep">{f.q}</h2>` + `<p>{f.a}</p>`。问句用 H2，答案紧随（已就近，但层级偏大）。
- `next.config.ts`：`output: "export"` 静态导出，无 redirects 配置；`out/raw-silk/` 不存在（只有 `out/raw-silk-specs/`、`out/raw-silk-spec-sheet.md`），`/raw-silk/` 确实 404。目标 `/products/raw-silk/` 存在（`out/products/raw-silk/`）。

## 改法 1 — FAQ 问句改 H3 就近
把第 92 行 `<h2 ...>{f.q}</h2>` 改为 `<h3 ...>{f.q}</h3>`，答案 `<p>` 紧跟其后（现状已紧随，保持不变）。理由：FAQ 问句是条目级小标题，H3 比 H2 更符合层级（H1 页面标题 → H2 分区 → H3 条目），答案就近维持不变。**不改答案文案、不新增问答**。

## 改法 2 — 修 /raw-silk/ 404
静态导出无 next.config redirect，按本站既有旧 slug 做法（`/blog/christopher-bu-couture-house-profile/` → 新 slug 的 200 + noindex + meta refresh + canonical 模式），新建 `src/app/raw-silk/page.tsx`：

- 渲染一个最小页面：`<title>Raw Silk Yarn has moved</title>`、`<meta name="robots" content="noindex">`、`<meta http-equiv="refresh" content="0; url=/products/raw-silk/">`、`<link rel="canonical" href="/products/raw-silk/">`、正文一个指向 `/products/raw-silk/` 的链接。
- 效果：`/raw-silk/` 返回 200（不再是 404）、noindex、立即跳到 `/products/raw-silk/`、canonical 指目标页。与站内旧 slug 迁移口径一致。
- **不写 JS 跳转**（静态导出 + 安全头口径下用 meta refresh 即可，记忆里旧 slug 已验证此模式）。

## 未做/留空
- 未改任何源码、未构建、未部署（双分亲核才部署；上线需 Jimmy 明说）。
- 双分：本件为改法稿，无源码改动，不编 94/94；落地后按流程亲核 Lighthouse + Claude SEO。

*End of item 3.*
