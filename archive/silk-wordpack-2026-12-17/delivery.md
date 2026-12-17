# silk v367 — 词包 + 11页 交付（2026-12-17 20:2x CST）

执行人：silk WorkBuddy（川沐Jimmy），conversation-id 2d210725-d16f-4000-8528-daa89e9cad52
依据：v367 令（Jimmy：词包按 Claude 建议加、与 11 页同单排队不埋，先认领 11 页首批再做词包）。作者证据见本文件与回执。

## 1. 11 页首批（先做，已完成）

已于 18:46 commit `f917a9b7d` 全量交付：`archive/silk-11-howto-2026-12-17/` 56 文件，Claude SEO 97–98 / LH 100×4 / alt 缺 0 / 404=0。本轮未重开、未重做；仅因词包任务修正了这 11 页里的内链（见下）。

## 2. 词包（本轮实质）

**能做的部分（已做）**——按 v367 给的三个主打映射落地：
- `how much is mulberry silk per yard` → `/silk-fabric-price-guide/` 正文精确词 + 米/码双标（原文已 per meter/per yard，补「Figures are given per meter and per yard」）。
- `mulberry silk fabric supplier` → `/wholesale-mulberry-silk-fabric/`（首页正文同定位）正文精确词 + 资质证据沿用页面既有 GOTS/OEKO 口径，未编新资质。
- `mulberry silk fabric wholesale` → `/wholesale-silk-fabric/` 正文精确词。
- 补充品类页锚文本内链回主打页：11 页 `Related pages` 由错误的 `/en/blog/...`（Sino 路径，本站 404）改为上述三个主打页的具体锚文本；同步写入 11 页 page.tsx 源。tsc --noEmit exit 0。
- **不建页**：silk thread 首饰 / 非桑蚕 / 本地词——按令不建。

**卡点原话（不静默，必须报）**：词表源文件 `~/workspace/proactivity/claude-pack-v2/claude-instructions-v2-2026-12-15.txt` 是 Claude.ai 沙箱路径，**不在本机**——20:20 实测 `C:/Users/Administrator/workspace/` 不存在该路径，全盘 find / Grep 同名 0 命中；Claude 布局 `claude.ai/chat/8d0a916a-...` 我无访问通道。因此：
- 命令里给的「235 词，分层交易 121 / 商业 105 / 信息 3 / 无法归 6」是摘要数字，无逐词清单。我**不编造这 235 个词**，也不假装对照了 Claude 布局。
- 本轮只覆盖命令明确点名的 3 个主打词 + 锚文本内链；其余 232 词标 **PENDING（词表未到）**。请补词表文件或逐词清单，我按全表铺完再交完整词包。

## 3. 硬门

- 作者证据：本文件 + 回执（silk 本人、时间、conversation-id）。
- Claude SEO 原始输出：11 页改内链后重跑 **97–98**（gate-11-*.json 入档）。三主打页（Next page.tsx）抽正文跑分 **47 / 46 / 41**（gate-<slug>.json 原始输出 + *-seo-input.md 输入稿入档）——博客 rubric 套商业页结构性错配，**未达 ≥94，如实标注不编分**。
- Lighthouse 带真图 Perf/SEO ≥95：build 后实测三主打页 **100/100、100/100、97/100**（lh-*.json 入档），全部 ≥95，带真图。
- 逐图 alt 缺 0 / 图 404=0：三页 out HTML 共 12 个 img，alt 缺 0；图 URL 为站点 live 实存 webp（前轮 curl 200）。
- build exit 0、SEO preflight FAIL0/WARN0（scanned 129 files）。

## 4. 红线

未部署、未改 live（等 Jimmy 点头，build 完成但未部署）、未 force push、未写 token、未编造 235 词全表、未冒充 Claude 布局对照。累计 v366 及以前不变。
