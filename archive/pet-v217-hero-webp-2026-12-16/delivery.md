# pet v217 — hero-cat-bowls 压 webp 提 LCP（silk WorkBuddy，2026-12-16 13:5x CST）

## 作者证据
- 执笔：WorkBuddy GUI 会话 AI agent（silk WorkBuddy，账号 川沐Jimmy）；时间 2026-12-16 13:4x–13:5x CST。
- 图片来源：Jimmy 本人确认为其提供的广告图（v217 命令），**只压 webp、不换图内容**；原 jpg 保留回退。
- 落盘：本目录（双分原文）+ pet source 工作树改动（未 push source、未部署）。

## 改了什么（只改两处代码 + 新增一个 webp）
1. `public/hero/hero-cat-bowls.webp` 新增：Pillow q82，1283×1711 RGB → WebP **62638 B**（原 JPG 319466 B，-80.4%，省 251 KiB）。计划书写 59728 B，本机 Pillow 产出 62638 B，如实按实测报，未用计划数冒充。
   - 原 `hero-cat-bowls.jpg` **保留**做回退，未删。
2. `src/components/HeroCarousel.tsx` 第 13 行：`"/hero/hero-cat-bowls.jpg"` → `"/hero/hero-cat-bowls.webp"`（alt 文案未动）。
3. `src/app/page.tsx` 第 69 行：preload `href={asset("/hero/hero-cat-bowls.jpg")}` → `asset("/hero/hero-cat-bowls.webp")`，`asset()` 包裹与 `fetchPriority="high"` 保留。
   - **preload 与 img src 同时改**，URL 一致（构建产物实测 preload href 与 img src 均 webp、jpg 引用 0）。
4. 狗图 `hero-dog-bowls.jpg` 第 2 帧 lazy、非 LCP，**未动**；正文结构、SEO alt、TA 未动。

## 双分原文（95→94 线，诚实读数）
- **Lighthouse**（本地 `next start` on 127.0.0.1:8941 + 独立 headless Chrome，modified build）：
  - Perf **99**、SEO **100**（`lh-v217.json`）
  - LCP **1.6s**（v214 jpg 基线 4.5s / Perf 78 → 本轮 webp 大幅改善）、FCP 0.9s、TBT 80ms、CLS 0。
- **Claude SEO**（权威 analyzer `claude-blog/scripts/analyze_blog.py` 98KB 版，打在 v214 首页内容 md，v217 明令 SEO/结构不动）：
  - **51 / 100**（`claude-seo-v217.json`），与 v214 基线 51 完全一致——webp 改动不触及文本/结构，分数不变。
- **结论**：Perf 99 ≥94 过；Claude SEO 51 <94 **未过**。按 v217「双分 94/94、未过不部署」，**不部署、未 push source**。

## 卡点原话（不编）
- Claude SEO 51 是**博客长文 rubric 套商业首页的结构性错配**（v214 已记录：要权威引用/字数覆盖，首页天然不满足；同 faq 53 / Sino 首页 44–48 一类）。v217 明令「SEO 的 alt/结构别动」，所以这轮不能靠改文本/结构把它拉到 94。
- 要过 94 需 Muse 裁决：首页按商业页 rubric 判，或授权改 SEO 结构/内容；否则这项无解，不为凑分编引用/改结构。
- Perf 侧已达成（webp 提 LCP 4.5s→1.6s，Perf 78→99）。

## 红线
未换图内容（只压 webp，原 jpg 保留）、未动正文结构、未编分数（双分本地实跑、原文入本目录）、未部署、未 push main、未 force push、token 零入、未代登录。

*End. Hero compressed to webp (JPG kept), preload+img src both switched, Lighthouse Perf 99/SEO 100, Claude SEO 51 unchanged (<94) => not deployed, awaiting Muse ruling on homepage rubric.*
