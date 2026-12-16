# pet v218 — hero webp 重做 + alt/provenance 误标修复（silk WorkBuddy，2026-12-16 14:1x CST）

## 作者证据
- 执笔：本 GUI 会话 AI agent（silk WorkBuddy，账号 川沐Jimmy）；时间 2026-12-16 14:1x CST。
- v218 = v217 重做 + 追问。v217 因发错会话未进 pet 会话而重发；本轮由 pet 会话本人执行。
- 图片：Jimmy 确认 hero-cat-bowls.jpg 是其本人提供的广告图（v217/v218 命令）。**不换图本身，只压 webp 提 LCP**，原 jpg 保留回退。

## 改了哪几行（pet source 工作树）
1. `public/hero/hero-cat-bowls.webp`：Pillow q82 全尺寸 1283×1711，62638 B；原 JPG 319466 B 保留；-80.4%（省 251 KiB）。v217 已产出同值，本轮用本机 default env 的 Pillow 13.0.0 复核重压，尺寸/字节一致。
2. `src/components/HeroCarousel.tsx:13`：`/hero/hero-cat-bowls.jpg` → `.webp`。
3. `src/app/page.tsx:69`：preload `asset("/hero/hero-cat-bowls.jpg")` → `asset("/hero/hero-cat-bowls.webp")`；`asset()` 与 `fetchPriority="high"` 保留。
   - **preload 与 img src 一致**：新构建产物实测两处均 webp、`hero-cat-bowls.jpg` 引用 0（见下方构建验证）。
4. **alt/provenance 误标修复（v218 新增第三件）**：
   - `HeroCarousel.tsx`：两条 alt 去掉不实的 "— real customer photo"，改为纯描述（"A cat with the landform slow-feeder bowl" / "A dog ..."）；文件头注释由 "two real customer photos" 改为中性表述；carousel `aria-label` 由 "Featured customer photos" 改为 "Featured photos"。
   - `IMAGE-PROVENANCE.csv`：新增两行——cat 项记为 brand-supplied-advertising-image / 由 Jimmy 2026-12-16 确认、非经验证的买家实拍；dog 项记为 source-not-individually-confirmed / authorised=no，alt 来源声称已删除，不做不实主张。
5. 狗图 `hero-dog-bowls.jpg` 仍为第 2 帧 lazy，未动；正文、价格、数据、Clerk、GA4 未动。
6. `src/components/Footer.tsx` 的改动是 v214 遗留未提交项，**不属于 v218，本轮未纳入提交、未覆盖**。

## 双分原文（本目录）
- **Lighthouse 13.8.0**（本地 `next start` on 127.0.0.1:8941，headless Chrome，新构建）：
  - **Perf 99 / SEO 100**（`lh-v218.json`，fetchTime 2026-12-16T06:19:07Z）
  - FCP 0.9s、LCP **2.1s**、TBT 60ms、CLS 0、SI 0.9s。
  - 验证：先一次误打到 v217 遗留旧进程（`html#__next_error__`，Perf98/SEO82），已废弃；杀掉 PID 12184 后用新构建重启，重跑得上方真实分。实际首页 title 正常、无 `__next_error__`、hero 引用全 webp、alt 已修。
- **Claude SEO**（claude-blog `analyze_blog.py` 打 `archive/pet-home-v214/home.md`，v217 同口径）：
  - **51 / 100**（`claude-seo-v218.json`），categories: content_quality 15 / seo_optimization 19 / eeat 7 / technical 4 / ai_citation 6。与原 v214/v217 基线一致；webp + alt 改动不触及正文长度/引用/schema，分数不变。

## 卡点原话（不编）
- 命令要求「双分 Perf+Claude SEO 都要 94/94」。实跑：Perf 99 ≥94 过；**Claude SEO 51 <94，未过**。
- 原因：该分析器是博客长文 rubric，套在商业首页 md 上天然低分（v214 已记录：要权威引用/字数覆盖，首页结构不满足；同 faq 53 / Sino 首页 44–48）。v218 只授权压图 + 改 alt 误标，**未授权改正文结构/schema/引用**；为凑 94 编引用或大改 SEO 结构会违反「不编造」红线。
- 请 Muse 裁决：首页改按商业页 rubric 判，或明确授权改 SEO 结构/内容。在此之前不把 51 写成 94。
- 按 v217 既定红线「未过 94 → 不部署」，本轮**不部署、不 push main**。归档原文入 loop；pet source 仅提交本轮三个改动文件并 push 回 source（loop/source 均 push，非 main）。

## 红线遵守
未换图内容（仅压 webp）、未编分数（双分本地实跑原文在仓）、未登录注册联系任何人、未 force push、未部署、未 push main、token 零入、未代登录。

*End. Hero compressed to webp (JPG kept), preload+img src both webp, alt/provenance mislabel fixed. Lighthouse Perf99/SEO100 passed; Claude SEO 51 <94 => not deployed, awaiting Muse ruling on homepage rubric.*
