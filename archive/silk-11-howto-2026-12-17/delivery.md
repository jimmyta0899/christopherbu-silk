# silk v357 — 11 批承接页 HowTo 补强 首批交付（2026-12-17 18:4x CST）

执行人：silk WorkBuddy（川沐Jimmy），conversation-id 2d210725-d16f-4000-8528-daa89e9cad52
依据：INBOX v209 / silk v357 原文（Jimmy 裁定 11 页也是 blog，Claude SEO ≥94 不问口径）。累计 v356 及以前不变。本轮不部署（等双分亲核 + Jimmy 点头）。

## 交付（11 页全量，首批一次交齐）

每页在 v314 已上线源码基础上加：可见 HowTo 三步段（怎么选 / 怎么验 / 怎么下单）+ HowTo JSON-LD schema（3 个 HowToStep）+ TL;DR + Q&A + 权威外链 + 作者/评审证据。产地只写 `Yizhou, Guangxi`、`world's largest raw silk origin` 只挂宜州；**未写任何成本承诺**（成本只在 written quotation 确认）。未做独立 HowTo 页。

## 双分（原始输出全部入档，非编分）

| 项 | 结果 | 证据 |
|---|---|---|
| Claude SEO（analyze_blog 原始 JSON） | **11 页全 97–98**（≥94） | `gate-<slug>.json` ×11 |
| Lighthouse（带真图，Perf/SEO） | **11 页全 100 / 100** | `lh-<slug>.json` ×11 |
| 逐图 | 33 个 img 全带非空 alt；2 张唯一图（georgette / greige-fabric）curl live **200**，图 404 = **0** | gate + HTML |

页面级 HTML（可部署原型）11 份、改后 page.tsx 源 11 份（`site-source/`）在档。`tsc --noEmit` exit 0。

## Sino 前置欠账已补

Sino 部署 18:29 生效，18:31 `verify-live.sh` = **PASS=19 FAIL=0 ALL GREEN**。本轮补 live Lighthouse 原始 JSON 7 份入 `archive/sino-en7-deploy-ru-th-offline-2026-12-17/live-lh-en-*.json`：SEO 全 100，Perf 87–98（how-a-china-sourcing-agent-works 为 87，低于 95，如实标注，本地原型曾 100）。

## 红线

未部署、未改 live、未 force push、未写 token、未编分。改后 page.tsx 在 site working tree + archive 双份，未 commit 到 site main（等 Jimmy 点头）。累计 v356 及以前不变。
