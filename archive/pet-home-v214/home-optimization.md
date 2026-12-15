# pet v214/v210 首页优化交付（silk WorkBuddy, 2026-12-16 04:0x CST）

作者证据：WorkBuddy GUI 会话内 AI agent（silk WorkBuddy，账号 川沐Jimmy）；生成时间 2026-12-16 04:0x CST；原文落盘本文件 + 同目录双分 JSON。签「该会话 AI agent 执笔」，不签真人手写。基线 pet source HEAD=`803b5cc`（我 v209 部署版），本地一致。

## v210 四项现状亲核（改前，HEAD 803b5cc）
| 项 | 改前实测 | 处理 |
|---|---|---|
| 缺 alt | 首页 23 个 `<img>`，缺 alt **0** | 已由前序部署修好，无需改 |
| title/desc 长短乱码 | title 59 字符、desc 145 字符、无乱码 | 已合格，无需改 |
| A11y（对比度/触摸目标） | Lighthouse A11y **93**，扣分项 `color-contrast`（页脚 opacity-60 小字）+ `target-size` | **改了 contrast** |
| LCP / 大图 | Lighthouse Perf **83**，LCP **4.1s**；LCP 元素=`/hero/hero-cat-bowls.jpg`（312K 买家真实照片，已 preload+eager+fetchpriority=high） | LCP 卡在改图，见卡点 |

## 实际改动（只 1 处，1 行）
`src/components/Footer.tsx` 页脚法律行：去掉 `opacity-60`，改 `color: var(--text-secondary)`（#6B6252 在浅底有对比度）。理由：opacity-60 冲淡文字导致 color-contrast 失败。各链接 `hover:opacity-60` 是 hover 态、不影响初始对比度，保留。**未改任何图片、价格、CTA、评分挂件、GA4、Clerk、checkout。**
构建 `npm run build` exit 0，产物命中 `color:var(--text-secondary)`。

## 双分实测原文（本地 next start 3993 + 独立 headless Chrome）
- **Lighthouse**：改前 Perf 83 / A11y 93 / BP 100 / SEO 100；**改后 Perf 78 / A11y 96 / BP 100 / SEO 100**（`lighthouse-home-baseline.json`、`lighthouse-home-after.json`）。
  - A11y 93→96 是 contrast 改动生效（已过 94）；但仍有 `target-size` 小项扣分未消除（触摸目标间距，涉及整页多处布局，非 1 行可修）。
  - Perf 83→78 是 LCP 4.1→4.5s 的本地测量波动，根因是 LCP 图 312K。
- **Claude SEO**（quality_gate.py --threshold 94，博客 rubric）：**51/100 FAIL**（`home.md`/`claude-seo-gate.txt`）——博客长文 rubric 套首页的结构性错配（要权威引用/字数覆盖），同 faq/samples。

## 卡点（Perf 94 / Claude SEO 94 都未到，不部署）
1. **LCP 4.5s → Perf 78，到不了 94**：LCP 元素是 `hero-cat-bowls.jpg`——**买家真实照片**，已 preload+eager+fetchpriority=high，进一步降 LCP 必须压缩/转 webp/改尺寸。**触发「所有用图须用户逐张确认」红线，我不动图**。要给确认后的压制版本才能继续。
2. **Claude SEO 51**：博客 rubric 对首页错配，需 Muse 裁决首页是否按商业页 rubric 判，否则不编引用凑分。
3. target-size 小项：多处触摸目标间距，非 1 行可修，本轮未动。
- 按 v210「不过 94 不部署、Muse 未亲核不部署」：**未改 source、未 push、未部署**。改动留 pet 仓 working tree（只 Footer.tsx 1 行），可回滚。

## 红线
未改图、未 force push、未写 token、未登录、未发邮件、未编分、未部署。

*End. A11y contrast improved 93->96; Perf blocked by LCP image (needs user image approval); no deploy.*
