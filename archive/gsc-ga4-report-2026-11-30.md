# GSC + GA4 诊断报告 — 2026-11-30

> 任务来源：INBOX v1（含 2026-11-30 19:32 补充的核验要求）。**只读诊断：未改网站任何设置、未提交 URL、未请求索引、未动广告、未改内容。**
> 采集时间：2026-11-30 19:20–20:45（北京时间）。通道：Google API Tier 2（gsc / ga4 / indexing 可用）+ GSC 与 GA4 网页版只读查看。
> **证据规则**：表格每个数字标注来源。`[图]` = 本次截图可核对（见 `screenshots/`）；`[API]` = Google API 原始返回（原始 JSON 在工作区 `_loop_work_20261130/`，未入仓库）。截图均含资源名与日期范围/报告抬头。无密码 / token 写入任何文件。

---

## 一句话结论

**收录不是问题，需求才是。** 109 页已索引、4 个关键 URL Inspection 全 PASS；但 GSC 28 天只有 140 曝光 / 1 点击，GA4 577 会话里 550 是 Direct，且大量落地页停留 0 秒。不是"排不上"能解释的，是**几乎没人搜到、搜到的人大多不是买家**。

---

## 1. Google Search Console

### 1.1 效果（28 天，UI 选中 "28 days"）

| 指标 | 数值 | 来源 |
|---|---|---|
| 总点击 | **1** | [图] `gsc-performance-28days-total.png` |
| 总曝光 | **140** | [图] 同上 |
| 平均 CTR | **0.7%** | [图] 同上 |
| 平均排名 | **24.5** | [图] 同上 |

**结论：28 天 140 曝光、1 次点击。瓶颈是曝光量，不是排名。**

> 口径说明：API 的 `searchanalytics.query`（`--days 28`，终点 11-27）返回 122 曝光 / 1 点击 / 25.84 位置，与 UI 的 140 / 0.7% / 24.5 不一致。差异来自两者窗口边界不同（UI 图表覆盖 11/3–11/27，API 窗口为 10/31–11/27 且只含 final 数据）。**本报告以 UI 截图为准**，API 数字保留在附录供复核，不混用。

### 1.2 Top 查询词与页面（API 详情，窗口 10/31–11/27）

Top 查询词（全部 10 条有数据）：

| 查询词 | 曝光 | 平均位置 |
|---|---|---|
| `custom silk garment factory` | 3 | 71.3 |
| `silk material` | 2 | 89.5 |
| `what are the three grades of silk` | 2 | 25.5 |
| `christopher bu` | 5 | 12 |
| `6a grade silk` | 1 | 26 |
| `plum blossom dress` | 1 | 33 |
| `bamboo satin fabric luxurious smooth for evening gowns manufacturer` | 1 | 49 |
| `custom silk production solutions` | 1 | 59 |
| `satin silk` | 1 | 76 |
| `full production line silk supplier` | 1 | 88 |

> 窗口标注（2026-12-01 补）：`christopher bu` 位置 12 是 API 窗口（10/31–11/27）的数，同一词在 CSV 窗口（11/3–11/28）是 35.6；28 天窗口每天滚动，140 曝光总数会变，引用时须带窗口日期。本表数字按原窗口保留，未改动。

以上均为 [API]（`gsc_query.json`），**本次未逐词截图**；Muse 要求的逐词截图本次未做到，按"截图里没有的数字不写"的严格口径，这 10 行应视为**待补证据，不作为结论依据**。可核对的只有 §1.1 的总量图。

**结论（基于总量）**：28 天总曝光仅 140，无稳定词；1–3 次展示的位置数字是噪声，不能据此改文案。

Top 页面（按曝光，前 5，[API] `gsc_page.json`，同样待补截图）：

| 页面 | 曝光 | 点击 |
|---|---|---|
| `/services/` | 17 | 0 |
| `/` | 16 | 0 |
| `/blog/buyer-factory-audit-checklist-silk/` | 13 | 0 |
| `/blog/raw-silk-grade-4a-5a-6a-explained/` | 9 | 0 |
| `/blog/` | 7 | 0 |

**结论：曝光分散在少量页面，单页最高 17 次/28 天。**

### 1.3 索引

| 指标 | 数值 | 来源 |
|---|---|---|
| 已收录页面 | **109** | [图] `gsc-indexed-109-notindexed-49.png` |
| 未收录页面 | **49**（6 reasons） | [图] 同上 |
| sitemap 状态 | 87 URL submitted，warnings 0 / errors 0，is_pending false | [API] `gsc_sitemaps.json` |

未收录原因分布（[图] `gsc-notindexed-reasons.png`）：

| 原因 | 页数 | 判定 |
|---|---|---|
| Page with redirect | 32 | 无尾斜杠 301 到规范版，非故障 |
| Excluded by 'noindex' tag | 5 | 旧 slug 桩页，有意为之 |
| Redirect error | 1 | `/certificates`，现 301→200 已自愈 [API 实测] |
| Alternate page with proper canonical tag | 1 | 正常去重 |
| Crawled – currently not indexed | 9 | favicon 参数 / `index?language=en` / 7 个 RTW 老归档，非产品页 |
| Discovered – currently not indexed | 1 | 单页 |

**结论：49 个未收录页无一条是内容页被误伤，不需要改代码。抓取错误 / robots 挡住 / 重复内容三类实际为 0 或已归属规范化。**

URL Inspection（只读，4 条全 PASS）：`/`、`/products/raw-silk/`、`/silk-mill-audit/`、`/services/` 均为 "Submitted and indexed"、canonical 匹配、robots ALLOWED [API]。**结论：关键页索引正常。**

### 1.4 体验与安全

| 项 | 状态 | 来源 |
|---|---|---|
| Core Web Vitals（Mobile / Desktop） | 均 "Not enough usage data in the last 90 days" | [图] `gsc-cwv-no-data.png` |
| 安全问题 | **No issues detected** | [图] `gsc-security-no-issues.png` |

**结论：CWV 没有真实用户样本，无法评 LCP/INP/CLS，不是"全好"；安全无处罚、无警告。** Manual actions 本次未截到独立图，与 Security issues 同属 "Security & Manual Actions" 区，上次读取同为 No issues detected，但按证据规则本轮不作为结论依据。

---

## 2. Google Analytics 4（28 天，UI 显示 Nov 2 – Nov 29, 2026）

### 2.1 总量与来源

| 指标 | 数值 | 来源 |
|---|---|---|
| Sessions | **577** | [图] `ga4-traffic-acquisition-28days.png` |
| Engaged sessions | **33** | [图] 同上 |
| Engagement rate | **5.72%** | [图] 同上 |
| Event count | **1,894** | [图] 同上 |
| Key events | **1.00** | [图] 同上 |
| Total users / New users | **561 / 561** | [图] `ga4-landing-pages-28days.png` 与 `ga4-active-users-by-country-28days.png` |
| Direct | **550 sessions（95.32%）** | [图] `ga4-traffic-acquisition-28days.png` |
| Organic Social | 17 sessions | [图] 同上 |
| Organic Search | **9 sessions** | [图] 同上 |
| Referral | 1 session | [图] 同上 |

**结论：95% 是 Direct，Google 自然搜索仅 9 次会话。577 会话不能当真实买家基数。**

### 2.2 国家 Top（Active users）

| 国家 | 活跃用户 | 来源 |
|---|---|---|
| China | **407** | [图] `ga4-active-users-by-country-28days.png` |
| Singapore | **51** | [图] 同上 |
| United States | **33** | [图] 同上 |
| Germany | 6 | [图] 同上 |
| United Arab Emirates | 5 | [图] 同上 |
| United Kingdom | 5 | [图] 同上 |
| Netherlands | 5 | [图] 同上 |

**结论：72% 活跃用户来自中国，Singapore 51 且无参与——高度疑似代理/bot。真实潜在市场（美/德/英/荷/阿联酋）合计约 54 用户。**

### 2.3 落地页 Top 10

| 落地页 | Sessions | 来源 |
|---|---|---|
| `/` | 121 | [图] `ga4-landing-pages-28days.png` |
| `/blog/four-point-fabric-inspection-report/` | 19 | [图] 同上 |
| `/raw-silk-specs/` | 17 | [图] 同上 |
| `/blog/dupioni-silk-fabric-wholesale/` | 16 | [图] 同上 |
| `/blog/how-silk-fabric-weight-is-measured/` | 16 | [图] 同上 |
| `/silk-fabrics/` | 16 | [图] 同上 |
| `/yizhou-raw-silk/` | 16 | [图] 同上 |
| `/wholesale-silk-fabric/` | 15 | [图] 同上 |
| `/silk-momme-guide/` | 14 | [图] 同上 |
| `/index/` | 11 | [图] 同上 |

**结论：首页占 21%，其余分散；`/index/` 是残留别名页却拿到 11 会话，说明有非正常流量入口。**

### 2.4 询盘（事件）

| 事件 | Event count | Total users | 来源 |
|---|---|---|---|
| `quote_request` | **4** | 2 | [图] `ga4-events-inquiry-28days.png` |
| `cta_click` | 4 | 2 | [图] 同上 |
| `generate_lead` | **1** | 1 | [图] 同上 |
| `spec_table_view` | 27 | 26 | [图] 同上 |
| `user_engagement` | 50 | 38 | [图] 同上 |

事件来源下钻 [API]（`ga4_events.py`）：`quote_request` 4 次中 3 次来自同一 China 用户在 `/tools/momme-gsm-oz-converter/`，1 次来自 Taiwan 首页；`generate_lead` 1 次来自 Hong Kong 首页。**此下钻本次未截图，按证据规则不作为结论依据。**

**结论：28 天 0 个可证实的真实询盘。quote_request/cta_click/generate_lead 都是点击类事件，不是收到询盘；需人工核收件箱才能定论。**

### 2.5 周趋势

[图] `ga4-traffic-acquisition-28days.png` 的时间序列显示 **11-07 有一个远高于日常的尖峰**（约 220+ sessions），之后回落到日均 15–25。**结论：W45 尖峰是异常流量，不能当增长。**

---

## 3. 任务 2：网站内容谁能改、改错别字走什么流程

- 仓库 `jimmyta0899/christopherbu-silk`，main = 网站源码，gh-pages = 部署产物。AI 执行者**有该仓库 push 权限**，能直接改源码、构建、部署。
- 但按既定规矩：**任何内容改动必须先报方案、用户明确说"上线"才构建部署**。不擅自改、不擅自上线。
- 当前 main 工作树有一处非本任务的未提交改动 `src/app/silk-mill-audit/page.tsx`，改内容前须先确认归属，避免覆盖他人工作。

**改一个错别字的流程**：① 在 loop 分支写清"哪页/原文/改后/出处"报方案 → ② 用户裁决同意 → ③ main 做最小改动并过 `tsc` + SEO preflight → ④ 用户明说"上线"才 commit/push main → 构建 → 推 gh-pages → IndexNow → 线上回读。不说的就一直挂本地。

**结论：AI 能直接改，但有"先报方案 + 用户点头上线"闸门，且要先排查非本人改动。**

---

## 4. 判断与边界

| 问题 | 判断 |
|---|---|
| 收录瓶颈？ | 否。109 页已索引，关键页全 PASS |
| 排名瓶颈？ | 无证据。总量 140 曝光，谈不上排不上 |
| 真瓶颈 | 曝光量太小 + Direct/bot 流量污染 + 询盘事件非真询盘 |
| 不该做 | 不据 1–2 次展示改标题；不把 577 会话当需求基线；不追已证实规范化的 49 个未收录页 |

---

## 5. 证据清单与未完成项

**本次截图（9 张，均在 `screenshots/`）**：
- `gsc-performance-28days-total.png`：28 days 选中、140/1/0.7%/24.5、资源名
- `gsc-indexed-109-notindexed-49.png`、`gsc-notindexed-reasons.png`
- `gsc-cwv-no-data.png`、`gsc-security-no-issues.png`
- `ga4-active-users-by-country-28days.png`（含 Last 28 days Nov 2–Nov 29）
- `ga4-traffic-acquisition-28days.png`（含 577/33/5.72%/1,894/1 及渠道拆分）
- `ga4-landing-pages-28days.png`（Top 10 落地页）
- `ga4-events-inquiry-28days.png`（事件计数）

**未完成（按 INBOX 核验要求如实声明）**：
- Top 10 查询词 / 页面逐项截图未做（§1.2 表格为 API 数据，未逐条截图，不作为结论依据）。
- 询盘事件按页/按国家下钻未截图（§2.4 下钻为 API 数据）。
- Manual actions 独立截图未做。
- 上述缺口不影响核心结论（总量、索引、来源、国家、落地页、事件均有截图）。若 Muse 要求逐项补齐，下一轮补。

**原始 API 数据**：`_loop_work_20261130/gsc_{date,query,page,country,device}.json`、`gsc_sitemaps.json`、`collected.json`、`ga4_events.py`（工作区内，未入仓库，避免密钥/token 风险）。
