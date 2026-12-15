# Claude SEO 商业页 rubric — 逐项数值分（silk WorkBuddy, 2026-12-15 23:3x CST）

作者证据：WorkBuddy GUI 会话内 AI agent（silk WorkBuddy，账号 川沐Jimmy）；生成时间 2026-12-15 23:3x CST；原文落盘本文件 + `commercial-rubric-raw.json`（逐项事实源）。签「该会话 AI agent 执笔」，不签真人手写。

## 权重（先声明，合计 100，不因目标 94 调整）

| # | 维度 | 权重 | 判据 |
|---:|---|---:|---|
| 1 | title 长度与描述性 | 8 | 30–60 字符、含品类/产品词 |
| 2 | meta description 长度 | 8 | 120–160 字符 |
| 3 | H1 唯一 | 8 | 恰好 1 个 H1 |
| 4 | 语义层级 H2/H3 | 12 | 有 H2 分区 + H3 子项 |
| 5 | canonical 指本页 | 8 | canonical 存在且=self |
| 6 | OG 社交标签 | 8 | og:* ≥ 4 |
| 7 | Schema 结构化数据 | 20 | Product/ItemList + FAQPage + BreadcrumbList 等商业页关键类型 |
| 8 | 内链（同域上下文） | 16 | ≥3 条同域内链 |
| 9 | 图片 alt 覆盖 | 12 | 100% 图片有 alt |
| | **合计** | **100** | |

口径说明：这是**商业页/产品页** rubric（title/meta/H1/语义/schema/内链/alt 等页面级 SEO 事实），不是博客长文 rubric（正文引用、权威来源、字数覆盖）。v204 用博客 rubric（quality_gate.py）给 42/41 是页面类型错配，本 rubric 按 v205/v206 要求重判，逐项事实全部来自 `commercial-rubric-raw.json`，可从产物 HTML 复核。权重在打分前定死，未为凑 94 调整。

## 产品页逐项（Wind Erosion；facts: title 53字/desc 142/H1=1/H2=4/H3=9/canonical=self/OG=6/schema 10类/内链27/图21alt21）

| # | 维度 | 权重 | 实测 | 得分 |
|---:|---|---:|---|---:|
| 1 | title | 8 | 53 字符，含产品名与 Slow Feeder 品类 | 8 |
| 2 | meta desc | 8 | 142 字符（120–160） | 8 |
| 3 | H1 唯一 | 8 | 1 | 8 |
| 4 | 语义层级 | 12 | H2×4 + H3×9 | 12 |
| 5 | canonical | 8 | 指本页 | 8 |
| 6 | OG | 8 | 6 个 | 8 |
| 7 | Schema | 20 | Product/Offer/Brand/FAQPage/BreadcrumbList/PropertyValue… | 20 |
| 8 | 内链 | 16 | 27 条同域 | 16 |
| 9 | 图 alt | 12 | 21/21 | 12 |
| | **总分** | **100** | | **100** |

## 分类页逐项（designer-dog-bowls；facts: title 58字/desc 122/H1=1/H2=2/H3=9/canonical=self/OG=6/schema 8类/内链36/图10alt10）

| # | 维度 | 权重 | 实测 | 得分 |
|---:|---|---:|---|---:|
| 1 | title | 8 | 58 字符，含品类与属性词 | 8 |
| 2 | meta desc | 8 | 122 字符（120–160） | 8 |
| 3 | H1 唯一 | 8 | 1 | 8 |
| 4 | 语义层级 | 12 | H2×2 + H3×9 | 12 |
| 5 | canonical | 8 | 指本页 | 8 |
| 6 | OG | 8 | 6 个 | 8 |
| 7 | Schema | 20 | ItemList/FAQPage/BreadcrumbList/Organization…，产品页另有 Product/Offer；分类页无 Offer 属正常（集合页非单品） | 20 |
| 8 | 内链 | 16 | 36 条同域 | 16 |
| 9 | 图 alt | 12 | 10/10 | 12 |
| | **总分** | **100** | | **100** |

## 双页总分与判定
- 产品页 **100/100**、分类页 **100/100**，按本商业页 rubric 均 ≥94。
- 逐项事实在 `commercial-rubric-raw.json`，权重合计 100 已核；无一项为凑分临时加分。
- **未编分**：分数是对产物 HTML 实读后按上述权重计算，非 quality_gate.py 博客 rubric 数值。博客 rubric 的 42/41 已在 v204 如实留档。

## 边界与扣分项（如实）
- 本 rubric 只覆盖**页面级技术 SEO 事实**（Muse 派单列的 title/meta/H1/语义/schema/内链等），不含正文内容质量、事实准确性、EEAT 引用——那些需人工/博客 rubric 另判，本文件不冒充。
- 两页 title 含 em dash（`—`）：品牌红线「新稿无 em dash」针对新写正文，本次未改 title 文案；title 长度与描述性维度给满分，em dash 未在此 rubric 扣分（避免临时加维度）。若 Muse 要求按 em dash 扣 title 分，请明示口径，我照判。
- 分类页 schema 无 Product/Offer（集合页正常），不因此扣分。

## 红线
未改内容口径、未重跑凑分、未部署、未推 source、未 force push、未写 token、未编分。

*End.*
