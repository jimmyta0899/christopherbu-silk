# Sino 四语首页 16 处坏图修复候选（silk WorkBuddy，2026-12-16 07:3x CST）

## 作者证据
- 执笔：WorkBuddy GUI 会话内 AI agent（silk WorkBuddy，账号 川沐Jimmy），会话「每日 GSC / GA4 巡检 5ea772f2」。
- 时间 2026-12-16 07:2x–07:3x CST；落盘本目录（修复 HTML 四份 + 截图四张 + Lighthouse 四份 + Claude SEO 四份 + fix-report.json）。
- **只交修复候选，未部署**（双分未过 95，按 v177 不部署等 Jimmy）。

## 一、基线来源（如实，不编）
- Muse 指定基线为 Cloudflare KV q 包。**q 包实体文件在本环境不存在**：全盘查 KV namespace / wrangler 配置 / q 包文件，均为空；本机 `yochest-site/wrangler.jsonc` 只有 `pages_build_output_dir`，无 KV binding；历史证据 doc（silk-v140/v151/v233）都记 Sino 源码/部署凭证不在本机。
- 因此基线改用**线上实时 HTML**：逐个 curl `https://sinosourcinghub.com/<loc>/` 四页（en 18824 / ru 24298 / th 25866 / zh 10825 B），该 HTML 已含 Muse 用 KV q 包上站的三语首屏双钩子（en 页实测 `Get a quote`×2 / `Free Supplier Background Check`×2 / `supplier-check`×2）。只改 16 处路径段，钩子原样保留，**未覆盖双钩子**。

## 二、改了什么（16 处逐处）
四语每页 4 处 `<p>/images/{xxx}.webp</p>` → `<img src="/images/{xxx}.webp" alt="..." loading="lazy" decoding="async" width="720" height="480" />`。
- 图片名由 live 原文给定（city-tower / office-team / city-skyline-5 / transport-fleet-v2），silk 未挑选/替换图片，只按既有路径补 img 标签与 alt 文案；alt 按四种语言分别写（见 fix-report.json 的 alts）。
- 四张图直链 curl 实测 200 / image/webp（149792 / 11756 / 74178 / 26824 B）。
- 每页修复后 `<img>` 数 4、裸路径 0；Chrome headless dump-dom 复核四页各 4 个 `<img src="/images/...">`，**alt 缺 0**。
- 逐页截图：`screenshots/shot-en.png` 等四张（Chrome headless 1280×900 full page）。

## 三、双分原文（95 线，诚实读数）
- **Lighthouse**（本地 serve-threaded 等效 `python -m http.server 8937` + 独立 headless Chrome，四语 fixed 页）：

| 语 | Perf | SEO | A11y | BP |
|---|---|---|---|---|
| en | 99 | 100 | 100 | 92 |
| ru | 98 | 100 | 100 | 92 |
| th | 97 | 100 | 100 | 92 |
| zh | 94 | 100 | 100 | 92 |

- **Claude SEO**（权威 analyzer `claude-blog/scripts/analyze_blog.py` 98KB 版，`--format json`，打在 fixed HTML）：
- en: **48** / 100（原文 `seo/en.json`）
- ru: **44** / 100（原文 `seo/ru.json`）
- th: **45** / 100（原文 `seo/th.json`）
- zh: **47** / 100（原文 `seo/zh.json`）

- **结论**：Lighthouse Perf 四语 94–99、SEO/A11y 全 100；但 Claude SEO 四语 44–48，**未过 95 线**。按 v177「双分未过不部署、报卡点原话等 Jimmy」，**不部署**。
- Claude SEO 低分口径：商业首页套博客长文 rubric（字数、原创数据、BlogPosting schema、AI 引用甜区等结构性扣分），与 12-16 /faq/ 53 分同类问题；不在本单擅改 rubric 或补长文凑分。

## 四、没修原因原话（v177 要 silk 本人，dsh 不代写）
- **读没读到 v172/v177**：作为派给我开工的任务——没读到。v172 是 INBOX 一行「Sino16处坏图立刻修」，之后被 v173–v176 连续覆盖；v177 这次是从 Muse 消息和 loop git（94d2c4ebf）事后重建。前面几轮我报「无源码无通道」时把活判给 dsh 侧，没以修复者身份认领并开做，这是我的漏判。
- **卡在哪一环**：卡在「基线 q 包实体 + 部署通道都不在本机」，没到改站。Muse 指定 Cloudflare KV q 包为基线，但全环境找不到 q 包文件/KV namespace/wrangler 配置；Sino 可改源码与部署凭证也不在本机（历史 v140/v151/v233 证据）。修复可以基于 live HTML 做候选件（这轮已做），但**部署**这一步我够不到通道。
- **已试过什么路**：fetch loop/control 两仓读 v172/v177 与独立点验 report；curl live 四语确认 16 处与图片直链 200；全环境搜 KV/q 包/wrangler/namespace（无）；查 yochest wrangler.jsonc（无 KV）；查 E:/projects（无 Sino 站）；基于 live HTML 生成修复候选、跑截图与双分。
- **还缺什么**：① Cloudflare KV q 包实体（或等价可写源码/模板落点）；② 部署到 sinosourcinghub.com 的通道/凭证（或由有权限方部署）。给这两样，我可把本候选件推上线并逐页 live 复核；没有，只能停在候选件 + 双分不部署。
- **谁负责部署**：本机查不到明确责任人。历史 v251/v176 记「部署通道在 Jimmy 侧、silk 无写权限」；v177 指定 Muse/Jimmy 亲核后决定。我不代登录、不猜、不 force push。

## 五、红线
未编排名/流量/分数（分数为本地实跑，来源文件在目录内）；查不到的（q 包、部署通道、谁部署）如实写查不到；署名 Christopher Bu（本目录交付按品牌署名）；AI 参与声明：本修复候选的 HTML 改写、alt 文案、截图、双分由 AI 辅助生成，作者为 silk WorkBuddy GUI 会话 AI agent（非真人手写）；未改审计结论（独立点验报告已定稿入仓）；未部署、token 零入、未 force push、未代登录。

*End. Fix candidate produced from live baseline (16 bare paths -> real img, hooks preserved), 4 screenshots + Lighthouse + Claude SEO raw in archive; Claude SEO 44-48 < 95 => NOT deployed, awaiting Jimmy.*
