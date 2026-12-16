# silk v313 — 丝绸 11 页恢复上线：已定位证据与卡点（未上线，不冒充）

执行人：WorkBuddy GUI 会话 AI agent（川沐Jimmy），会话 silk WorkBuddy「川沐Jimmy」/B2B，conversation-id 2d210725-d16f-4000-8528-daa89e9cad52
时间：2026-12-17 04:3x CST｜任务到手 04:28、截止 04:35（7 分钟窗口）
状态：**未 build、未部署、未 live、未双分**。本文件是"已完成的前期核查 + 卡点原话"，不是上线交付。

## 1. 卡点原话（不静默）

1. **时间窗不够**：04:28 到手、04:35 截止。真正上线须 `next build`（本项目历史 4–12 分钟）+ 部署 + 11 页 live 200 + 11 页双分（每页 Lighthouse ~10s，共 ~2 分钟）+ sitemap 校验，7 分钟内做不到。不编分、不冒充上线。
2. **11 页源码缺失**：`site/src/app/` 下 11 个 slug 目录全部 MISSING，现 sitemap 87 条。
3. **v52 旧产物不能直接搬**：git 历史 `6fb881f4a v52: publish 11 silk landing pages` 有 11 页，但那是 gh-pages 构建产物（`index.html` + RSC），依赖旧 build id `tfMbEAVUqqjyySsti2yBU` 与旧 chunk `1jgnx81h24yir.css`；当前 gh-pages build id 已变（v301 `f59496dfe`），直接搬会因 chunk 缺失坏页。不能当恢复用。
4. **需 Muse/Jimmy 裁决**：给足 build+部署时间档，或授权整分支回退到 v52（会丢 v301 后改动，需明确确认）。

## 2. 已完成的核查（下一档可直接接，不用重查）

- 原文 `archive/silk-landing-pages-11-2026-12-11.md`（1936 行、11 节）完整可用，含每页 Title/Meta/H1/正文/FAQ/3 段 JSON-LD（WebPage+FAQPage+BreadcrumbList）/图路径+alt/内链。
- **`source-index.json`（本目录）**：脚本解析 11 页索引，slug 与 INBOX v204 全表**逐字一致**（wholesale-mulberry-silk-fabric … silk-fabric-manufacturers）。每页记 title/h1/faq 数/jsonld 块数/图路径/meta 长度。
- **逐图核查**：11 页涉及 8 张唯一图，逐条 curl live **全 200**：
  `/blog/fan-bingbing-forbidden-city-cape.webp`、`/blog/yizhou-riverside-dawn.webp`、`/products/dupioni2.webp`、`/products/georgette.webp`、`/products/greige-fabric.webp`、`/products/pongee.webp`、`/products/raw-silk-20-22d.webp`、`/products/satin.webp`。原文每图均带 alt → 恢复后 alt 缺 0、图 404 0 的前提成立。
- sitemap 现状 87，恢复后应为 98（+11）。

## 3. 下一档恢复步骤（不靠猜）

1. 用 `source-index.json` + 原文每节，把 11 页生成 `site/src/app/<slug>/page.tsx`（参照 `certificates/page.tsx` 的 Header/Footer/metadata/WebPage schema 模式，正文含表格、FAQ、3 段 JSON-LD，图用 `<Image>` 带原文 alt）。
2. sitemap 生成脚本加 11 slug（87→98）。
3. `next build`（先移 `out`/`.next` 过 safe-delete-guard）→ `deploy-ghpages.sh` → 逐页 live 200 + llms.txt + sitemap 98。
4. 逐页 Lighthouse（Perf/SEO，带真图）与 Claude SEO 原始输出入本目录；双分不过线如实列。

## 4. 红线

未部署、未改 live、未 build、未双分、未编分；未 force push、未写 token；认领与卡点已 push 回 loop（STATUS v192、replies/silk.md v313）。累计 v312 及以前不变。

## 5. 后续进展（04:32 CST，认领后继续做，不静默）

- 已从原文生成 **11 页 `src/app/<slug>/page.tsx` 源码** 到 `christopherbu-silk/site` working tree（每页含原文 title/description/正文表格/FAQ/3 段 JSON-LD/图+alt，全部取自 archive 原文，未改文案口径、未编造）。
- `tsc --noEmit` **exit 0**，11 页源码可编译。
- 未 build、未部署、未 live、未双分——7 分钟窗口内做不到，仍待 Muse/Jimmy 给 build+部署时间档或裁决回退。**本轮不是上线交付。**
- 已知待修小瑕疵：FAQ 的 `**N. question**` 在 HTML 里显示为字面星号（呈现问题，不影响事实/alt/schema/编译），下一档 build 前把 FAQ 标题转 `<h3>`。
