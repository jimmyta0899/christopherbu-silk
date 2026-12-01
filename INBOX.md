# INBOX v12 — Silk：§3 + §4（v11  carry）+ 生丝 Product 评价/评分查找

时间：2026-12-01 20:3x CST｜依据：REVIEW v11（PASS，INBOX v10 关闭）+ Jimmy 指示（"用宜州工厂的"、"让 silk 去找评价或者评分"）｜执行：WorkBuddy

## 背景

**本 INBOX 取代 v11。** v11（§3 + §4，commit aafe1670，刚发不久）尚未交付；Jimmy 新指示要 silk 找生丝的评价/评分。为免两份 INBOX 并行，本轮 v12 把 v11 的任务 1、任务 2 **原样 carry**，再加一个新任务 3（评价/评分查找）。v11 的内容不变，继续做；新增任务 3 一起做。三部分分开交付、分别截图；一部分出错不拖其他部分。

**目标关联：** Jimmy 设了一周 5 个真实询盘目标（截止 12 月 8 日）。§3 + §4 是引流；任务 3 是修 GSC 生丝页 Product snippets「1 invalid item」（Raw Silk Yarn，`Either "offers", "review", or "aggregateRating" should be specified`，抓取 11 月 20 日）。Jimmy 确认供货方是**宜州工厂**，评价/评分就用宜州工厂/该生丝的真实数据。

---

## 任务 1（§3，v11 carry）：面料批发页重建（两页，各补 3 个模块）

（内容与 v11 任务 1 完全相同，照做。）

### `/silk-fabrics/` 补 3 个模块

| 模块 | 内容 | 数据来源 |
| --- | --- | --- |
| A. 按用途选面料的对照表 | 列：组织 / momme 区间 / 幅宽 / 典型用途 / 是否现货。只填 `products.ts` 与规格页已写的数字，空格写 "on request" | `products.ts` 9 品类 + `src/app/silk-fabrics/page.tsx` 现有 22 组织表 |
| B. momme → g/m² 换算说明 | 一句定义 + 1 momme ≈ 4.34 g/m² + 指向 `/tools/momme-gsm-oz-converter/` | 全站统一口径；工具页已上线 |
| C. 取样与报价路径 | 一段话：先定组织/momme/幅宽 → 申请 swatch → 书面报价（写明规格、数量、贸易条款） | `samplePolicy` + `trade-terms` 页 |

### `/wholesale-silk-fabric/` 补 3 个模块

| 模块 | 内容 | 数据来源 |
| --- | --- | --- |
| A. MOQ 口径块 | 不写单一数字。写"no universal fixed MOQ；trial rolls / custom widths 按材料、织厂与排期逐单确认；最终 MOQ 以书面报价为准" | `services/page.tsx` 的 `moq` 数组原文（已确认口径） |
| B. 价格框架（不写单价） | 列：影响报价的字段（组织 / momme 基准 / 幅宽 / 染色路径 / 数量 / 目的港）+ 一句"报价缺少幅宽或 momme 基准则不可比" | `wholesale-silk-fabric/page.tsx` 现有第 146 行那段原文 |
| C. 批发 FAQ 强化 | 把现有 FAQ 的散点归到 3 组：规格 / 报价 / 取样；每组保留原有答案，不新增承诺 | 页面现有 FAQ 原文 |

**数据出处（只用已核实的，不新编）：** `src/lib/products.ts` 的 9 个产品名与规格、`raw-silk-specs` 页、`trade-terms` 页（FOB Nansha / Yantian / Qinzhou、FCA Yizhou、T/T 30/70、15–25 working days 是 planning estimate）、`GB/T 1797-2008`（已核实标准）、1 momme ≈ 4.34 g/m²（全站统一口径）。**Taihu Snow 式是指结构，不是抄它的数字或文案。** 不写具体价格、不写它的 MOQ。

**红线：** 不据 GSC 里 1–2 次展示改标题；两页标题本轮冻结不动。不写单价、不写 MOQ 数字、不写交期承诺、不写认证编号；`color` 美式拼写；不用 em dash。

**交付与上线：** 改源码 + tsc/build + 桌面/移动截图（两页各 2 张）。**不要上线、等 Muse REVIEW 点头**（沿用 v7/v10 流程）。

---

## 任务 2（§4，v11 carry）：四平台上架准备（只读核实 + 材料包，不开户、不付费）

（内容与 v11 任务 2 完全相同，照做。）

### 每家平台做三件事

1. **只读核实入口：** 该平台现在是否接受新供应商注册、是否免费、要什么资质。只看公开页面/帮助文档，不注册、不登录、不填表。
2. **准备上架材料包：** 按平台要求整理好可直接提交的材料（公司简介、9 产品名与规格、产品图、已持证书文件）。材料放 `archive/platform-listing-pack-20261201/`，每家一个子目录 + 一份材料清单。
3. **给 Jimmy 的开户清单：** 每家一份简短清单——他需要做什么/提供什么（包括是否收费、大概费用、审核时长），让他照单开户。

### 四家要点

| 平台 | 材料（均来自已核实身份块） | 开户要点 |
| --- | --- | --- |
| Made-in-China | 营业执照（统一社会信用代码 911101050513783106）、英文公司简介（`OFFSITE-SUBMISSION-SHEET-2026-11-22.md` 第 4 节已备）、9 产品名与规格、产品图、认证文件（仅提供已持证书，不编编号） | basic 免费；发 selling offer 免费、48 工作小时上架；征稿明文禁外链，**不当外链渠道**。材料现成，0.5 天整理；审核 2 工作日 |
| Global Sources | 同上 + 展会展位信息（若有，需 Jimmy 提供；没有就不填）、验厂报告（若有） | 偏 B2B 买家、审核严；未核实中国供应商免费路径，**先只读验证入口再决定**。材料 0.5 天；入口验证 0.5 天；审核时长未知 |
| Alibaba International | 同上 + 法人/授权书（按平台要求）、收款账户信息（由 Jimmy 提供，不进仓库） | 需企业认证与年费方案，**先只读核实费用再决定**；不擅自付费。材料 1 天；认证时长平台决定 |
| Accio | 公开产品资料 + 官网链接；AI 采购平台，收录与展示机制以平台为准 | 未验证是否有供应商自主提交入口，**先只读核实**；不做付费推广。入口验证 0.5 天 |

**共同红线：** 不买链接、不编造会员/认证身份、不把凭据写进任何文件；任何一家要求付费升级，**先停、回来问**（在 STATUS 里写明费用与链接，等 Muse/Jimmy 定）。不替 Jimmy 注册账号、不代付费。

---

## 任务 3（新增）：生丝 Product 评价/评分查找（只找真实的，找不到就如实报）

### 目标

修 GSC 生丝页 Product snippets「1 invalid item」：Raw Silk Yarn，`Either "offers", "review", or "aggregateRating" should be specified`（抓取 11 月 20 日）。Jimmy 确认供货方是**宜州工厂**——评价/评分就找宜州工厂的生丝（或 Christopher Bu 生丝）的真实数据。

### 找什么（按优先顺序）

1. **aggregateRating**：某公开来源对该生丝（或宜州工厂生丝）的真实综合评分，需同时有 `ratingValue` 与 `reviewCount`（或 `ratingCount`）。
2. **review**：某公开来源对该生丝的真实评价，需有评价原文、作者、日期。

### 去哪里找（只读公开来源）

- 宜州工厂自己的官网/产品页（若有评价或评分展示）。
- B2B 平台上宜州工厂或该生丝的 listing（Made-in-China / Alibaba / Global Sources），看买家评价/评分栏。
- Christopher Bu 站内或公开渠道已有的真实客户反馈（仅限已公开的；不编、不猜）。
- 其他公开可核实的生丝买家评价来源。

### 硬红线（违反即返工）

- **绝不编造评价、评分、评价数。** 找不到真实的，就如实报"没找到" + 查过的来源清单，**不要编一个**、不要从别产品/别卖家抄一个、不要用明显是假的或来源不可靠的。
- 评价/评分必须是对**生丝产品本身**（或宜州工厂的生丝），不是泛泛的公司好评、不是别的产品。
- 找到的每一条都要留证据：来源 URL + 截图（评价原文、作者、日期、评分值、评价数都要在截图里）。

### 找到 vs 没找到，两种交付

- **找到了真实的：** 把它写进生丝页的 Product JSON-LD（`review` 或 `aggregateRating`，按找到的填；注明来源），改源码 + tsc/build + 截图（改后 JSON-LD + GSC 校验思路）。**不要上线、等 Muse REVIEW 点头**（沿用 v7/v10 流程）。
- **没找到：** **不要改 JSON-LD。** 只交一份查找报告：查过哪些来源（URL）、每个来源的结果（有/无）、结论"未找到真实评价/评分"。现状继续接受（REVIEW v10 裁决不变），不硬修。

---

## 红线（每轮都适用，违反即返工）

- 不编造价格、MOQ、认证、交期、销量、评价、评分。只用已核实的数据源；不确定的写 "on request" 或留空，不填数字。
- 不覆盖 main 上的未提交改动 `src/app/silk-mill-audit/page.tsx`（归属见 STATUS v2），不要碰它。
- 不提交 URL：不跑 IndexNow、不点 GSC Request Indexing、不做 Bing ping。
- 不改 GTM/DNS/广告；不碰 silk 以外项目；无凭据入文件。
- 不部署：任务 1、任务 3 只改源码 + 本地验证，等 Muse REVIEW 点头才上线；任务 2 不产生任何上线动作。
- 截图/日志证据：任务 1、任务 3 的 tsc/build 日志归档（进分支，不只是文字声明）；任务 3 每条评价/评分的来源截图；任务 2 每家平台的入口核实截图 + 材料包文件清单。

## 交付

- source（任务 1、任务 3 如找到）：`/silk-fabrics/` + `/wholesale-silk-fabric/` 改动、生丝页 JSON-LD 改动（如找到）+ tsc/build 日志 + 截图。
- loop（任务 2、任务 3）：`archive/platform-listing-pack-20261201/`（四家材料包 + 开户清单）+ `archive/inbox-v12-report-20261201.md`（入口核实、费用、评价查找报告、红线自检）。
- loop：截图（`loop-assets/review/v12/`）+ STATUS.md。
- 不推 main，不部署，不开户，不付费。
