# SEO / GEO 修复方案 — 2026-11-30（只写方案，未改任何内容）

> 来源：INBOX v2 任务 3。依据：REVIEW v1（PASS）诊断 + GSC 28 天官方导出（`archive/screenshots/gsc-export-2026-11-30/`）+ 源码只读核对。
> **本文件是方案，不是已执行的改动。** 每条包含"哪页 / 原文 / 改后 / 出处"。改内容等 Jimmy 点头；不擅自 commit、不构建、不上线。
> 数字出处：GSC 28 天 CSV（Filters.csv 写明 `Date = Last 28 days`）与 UI 截图；规格数字只取 `src/lib/products.ts` 与已核实标准，不编造。

---

## 0. 诊断基线（方案为什么这么写）

| 事实 | 数字 | 出处 |
|---|---|---|
| GSC 28 天曝光 / 点击 | 140 / 1 | `gsc-performance-28days-total.png` + `Chart.csv` |
| 已索引 / 未索引 | 109 / 49，未索引无内容页误伤 | `gsc-indexed-109-notindexed-49.png` |
| 唯一点击来自哪个词/页 | `?` —— Charts.csv 显示 11-10 有 1 次点击；Pages.csv 显示 `/blog/dupioni-silk-fabric-wholesale/` 1 次点击；Countries.csv 显示 United States 1 次点击 | GSC 官方导出 CSV |
| GA4 28 天会话 / Direct | 577 / 550（95.32%） | `ga4-traffic-acquisition-28days.png` |
| 询盘事件 | `quote_request` 4 / `cta_click` 4 / `generate_lead` 1，均点击非真询盘 | `ga4-events-inquiry-28days.png` |
| 结论 | 收录不是瓶颈，曝光量 + 流量质量 + 询盘钩子才是 | REVIEW v1 PASS |

**所以方案的优先级**：先把已有流量的转化说清（§1、§2），再做能带来曝光的内容结构（§3），最后才谈外部平台（§4）。不据 1–2 次展示改标题。

---

## 1. `/products/raw-silk/` 的 "four / three varieties" 矛盾

**哪页**：`src/app/products/[slug]/page.tsx`（slug = `raw-silk`），H2 段约 163 行。

**原文**：
```
<h2>Three varieties of raw silk yarn</h2>
<p>We stock three varieties of raw silk yarn from a single Yizhou source …</p>
```

**矛盾对象**：同页 `introAnswer` 与 metaDescription 都写 **four varieties**，全站博客 / 规格页也写 four。

**出处（可核查）**：`src/lib/products.ts` 的 `yarnVariants` 数组实际有 **4 个 key**：`20-22d-white`、`natural-dupion`、`luxury`、`organic`（我数过，4 个）。同文件 `introAnswer` 原文："We supply four varieties of raw silk yarn — 20/22D white, natural dupion, luxury silk yarn and GOTS-certified organic silk"。

**改后（建议）**：H2 改 `Four varieties of raw silk yarn`，正文 `three` → `four`。**不改产品数据、不改卡片数量**（卡片本来就是 4 个，用 `yarnVariants.map` 渲染）。

**为什么以 four 为准**：数据源是 4 个；页面自己上半段写 four；下游 10+ 篇博客都写 four。改成 three 会牵动全站，且需要删掉一个真实在售品种，没有依据。

**风险**：低。纯文案数字对齐，不动规格、不动图片、不动 schema。

---

## 2. 询盘钩子 + 免费样品

**哪页**：`/products/raw-silk/` 与两个面料页 `/silk-fabrics/`、`/wholesale-silk-fabric/` 的 CTA 区。

**原文（生丝页 CTA，约 314–342 行）**：
```
<h2>Request a quotation</h2>
<p>Tell us your denier or momme, target volume, deadline and destination. …</p>
… <Link href="/samples">Free Sample</Link> …
```

**问题**：按钮写 `Free Sample`，但站点的真实样品政策是"小样免材料费、买家承担快递/清关；全幅样品和成衣收费；费用抵扣仅在书面报价写明时成立"（`site-config.samplePolicy` / `llms.txt`）。按钮没说清边界，容易被理解成"任何样品免费"。GA4 显示 `quote_request` 4 次里有 3 次发生在 `/tools/momme-gsm-oz-converter/`——用户在工具页点了 CTA，说明"先看参数再问"的路径已经存在，但没被引导到样品。

**改后（建议）**：

| 项 | 原文 | 改后 | 出处 |
|---|---|---|---|
| 生丝页 CTA 标题 | `Request a quotation` | `Request a quotation or a swatch set` | 页面现有 CTA 结构 + samplePolicy |
| 生丝页 CTA 正文 | `Tell us your denier or momme, target volume, deadline and destination.` | 保留原句，**在其后加一句**：`For a swatch set, tell us the denier or weave you are comparing; mini samples carry no material charge once availability is confirmed, and the buyer covers courier and customs.` | `site-config.samplePolicy`（免材料费 + 买家承担运费，抵扣只在书面报价写明） |
| 按钮文案 | `Free Sample` | `Request Mini Samples` | 同上，避免"全免费"误导 |
| 面料页 CTA | 现结构类似 | 同样加"swatch set"路径 + 同一句样品政策 | 两页现有 CTA 区 + 同一 samplePolicy |

**红线**：不写单价、不写 MOQ 数字、不写交期承诺、不写认证编号；`color` 美式拼写；不用 em dash。

**为什么不改 CTA 链接**：`/samples/` 与 `/contact/` 已经存在且 200，改链接没有必要。

---

## 3. 面料批发页重建大纲（只给大纲，不写正文）

**目标页**：`/silk-fabrics/`（22 种组织的索引页）与 `/wholesale-silk-fabric/`（批发说明页）。

**出处（已有真实数据，不新编）**：`src/lib/products.ts` 的 9 个产品名与规格、`raw-silk-specs` 页、`trade-terms` 页（FOB Nansha / Yantian / Qinzhou、FCA Yizhou、T/T 30/70、15–25 working days 是 planning estimate）、`GB/T 1797-2008`（已核实标准）、1 momme ≈ 4.34 g/m²（全站统一口径）。

### `/silk-fabrics/` 补 3 个模块

| 模块 | 内容 | 数据来源 |
|---|---|---|
| A. 按用途选面料的对照表 | 列：组织 / momme 区间 / 幅宽 / 典型用途 / 是否现货。只填 `products.ts` 与规格页已写的数字，空格写 "on request" | `products.ts` 9 品类 + `src/app/silk-fabrics/page.tsx` 现有 22 组织表 |
| B. momme → g/m² 换算说明 | 一句定义 + 1 momme ≈ 4.34 g/m² + 指向 `/tools/momme-gsm-oz-converter/` | 全站统一口径；工具页已上线 |
| C. 取样与报价路径 | 一段话：先定组织/momme/幅宽 → 申请 swatch → 书面报价（写明规格、数量、贸易条款） | `samplePolicy` + `trade-terms` 页 |

### `/wholesale-silk-fabric/` 补 3 个模块

| 模块 | 内容 | 数据来源 |
|---|---|---|
| A. MOQ 口径块 | 不写单一数字。写"no universal fixed MOQ；trial rolls / custom widths 按材料、织厂与排期逐单确认；最终 MOQ 以书面报价为准" | `services/page.tsx` 的 `moq` 数组原文（已确认口径） |
| B. 价格框架（不写单价） | 列：影响报价的字段（组织 / momme 基准 / 幅宽 / 染色路径 / 数量 / 目的港）+ 一句"报价缺少幅宽或 momme 基准则不可比" | `wholesale-silk-fabric/page.tsx` 现有第 146 行那段原文 |
| C. 批发 FAQ 强化 | 把现有 FAQ 的散点归到 3 组：规格 / 报价 / 取样；每组保留原有答案，不新增承诺 | 页面现有 FAQ 原文 |

**Taihu Snow 式是指结构（规格表 + 价格框架 + 取样路径），不是抄它的数字或文案。** 不写具体价格、不写它的 MOQ。

**红线**：不据 GSC 里 1–2 次展示改标题；两页标题本次冻结不动。

---

## 4. 四平台上架清单（准备材料 / 开户要点 / 预计耗时）

> 诚实边界：下面是**基于平台公开流程的准备清单**，开户入口是否仍开放、是否收费、中国公司资质要求，需开户前逐条只读核实；我不能替你注册、不承诺审核结果。**耗时是准备材料的估计，不是平台承诺。**

| 平台 | 要准备的材料（均来自已核实身份块） | 开户要点 | 预计准备耗时 |
|---|---|---|---|
| Made-in-China | 营业执照（统一社会信用代码 911101050513783106）、英文公司简介（`OFFSITE-SUBMISSION-SHEET-2026-11-22.md` 第 4 节已备）、9 产品名与规格、产品图、认证文件（仅提供已持证书，不编编号） | basic 免费；发 selling offer 免费、48 工作小时上架；征稿明文禁外链，**不当外链渠道** | 材料现成，0.5 天整理；审核 2 工作日 |
| Global Sources | 同上 + 展会展位信息（若有，需你提供；没有就不填）、验厂报告（若有） | 偏 B2B 买家、审核严；未核实中国供应商免费路径，**先只读验证入口再决定** | 材料 0.5 天；入口验证 0.5 天；审核时长未知 |
| Alibaba International | 同上 + 法人/授权书（按平台要求）、收款账户信息（由你提供，不进仓库） | 需企业认证与年费方案，**先只读核实费用再决定**；不擅自付费 | 材料 1 天；认证时长平台决定 |
| Accio | 公开产品资料 + 官网链接；AI 采购平台，收录与展示机制以平台为准 | 未验证是否有供应商自主提交入口，**先只读核实**；不做付费推广 | 入口验证 0.5 天 |

**共同红线**：不买链接、不编造会员/认证身份、不把凭据写进任何文件；任何一家要求付费升级，先停、回来问。

**外部渠道的真实价值**：目录/平台给的是实体识别与 nofollow 曝光，**不传权重、不保证排名**。这条线服务于"被买家找到"，不服务于"推关键词到首页"。

---

## 5. 不做的事（明确边界）

1. 不据 1–2 次展示改标题。GSC 28 天只有 140 曝光，任何"位置 7 / 位置 4"都来自 1 次展示，不是排名证据。
2. 不把 577 会话当需求基线。Direct 550（95.32%）、多页停留 0s，是 bot 画像；GA4 key event 不等于真询盘。
3. 不追已证实规范化的 49 个未收录页。32 重定向 + 5 noindex + 1 canonical + 9 crawled + 1 discovered，无内容页误伤。
4. 不覆盖 main 上的未提交改动 `src/app/silk-mill-audit/page.tsx`（归属见 STATUS v2）。
5. 不改网站内容、不提交 URL、不动广告、不改 GTM/DNS，除非 Jimmy 明说上线。

---

## 6. 建议的执行顺序（等你裁决）

1. **先做 §1**（four/three 矛盾）：最小的确定性修复，1 行文案，风险最低。
2. **再做 §2**（询盘钩子 + 样品口径）：直接作用于唯一有点击的路径。
3. **然后 §3**（两页大纲）：需要先确认规格数字与现货状态，按页分批改。
4. **§4 平台**：你决定是否开账号；我只做只读入口核实与材料准备。

每一项改前我会写"改前改后对照 + 出处"报你，你点头才动；改完过闸、你明说"上线"才部署。
