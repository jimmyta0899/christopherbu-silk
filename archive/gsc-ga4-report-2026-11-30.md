# christopherbu.com — GSC + GA4 只读诊断报告（2026-11-30）

采集时间：2026-11-30 20:36–21:12（北京时间）｜窗口：过去 28 天（GSC 图表 11/3–11/28，GA4 11/2–11/29）｜性质：**只读**，未改网站/广告/提交/内容

> 证据规则：本文件只写**截图里能直接读到**的数字。截图均含资源名与 28 天日期范围；没有拿到合规截图的指标一律写“未取得合规截图，不写数字”，绝不用 API 数字冒充截图举证。

## 0. 结论摘要（每句一条）

1. 28 天 GSC 总计 **1 次点击、140 次曝光、CTR 0.7%、平均排名 24.5** —— 生丝词有排名但几乎不带点击。
2. 索引侧 **109 页已收录 / 49 页未收录**；未收录里 **32 条是 Page with redirect**，是最大单项。
3. sitemap `sitemap.xml` 状态 **Success**（11/28 提交），发现 **87 页**，0 warnings / 0 errors。
4. Core Web Vitals 移动端与桌面端均显示 **“Not enough usage data in the last 90 days”**，无法给出好/中/差页数。
5. GA4 28 天 **577 sessions、33 engaged sessions**，其中 **direct 550（95.32%）**、google/organic 仅 9、ig/social 7 —— 流量几乎全是直接访问，自然搜索极小。
6. 未取得合规截图的指标：GA4 用户/新用户占比、国家 Top10、落地页 Top10、询盘事件、按周趋势；GSC Top20 页面明细。这些**不写数字**，见第 5 节。

## 1. GSC（资源 `https://www.christopherbu.com/`）

### 1.1 效果：过去 28 天

| 指标 | 数值 | 证据 |
|---|---|---|
| Total clicks | 1 | `archive/evidence/gsc-performance-28d-full.png` |
| Total impressions | 140 | 同上 |
| Average CTR | 0.7% | 同上 |
| Average position | 24.5 | 同上 |

图表横轴日期：**11/3/26 – 11/28/26**（同一截图）。

Top 查询词（截图可见的 6 行；列顺序：查询词 / 曝光 / 点击 / 排名）：

| 查询词 | 曝光 | 点击 | 排名 |
|---|---|---|---|
| christopher bu | 5 | 0 | 35.6 |
| custom silk garment factory | 3 | 0 | 71.3 |
| what are the three grades of silk | 2 | 0 | 25.5 |
| silk material | 2 | 0 | 89.5 |
| 6a grade silk | 1 | 0 | 26 |
| plum blossom dress | 1 | 0 | 33 |

结论：**品牌词排第 1–2 名但曝光只有 5；面料/生丝长尾词曝光 1–3、排名 25–89，全部零点击**。与 Muse 的判断一致——不是全站收录问题，是面料词进不了有效曝光/点击区间。

### 1.2 索引

| 指标 | 数值 | 证据 |
|---|---|---|
| Indexed | 109 | `archive/evidence/gsc-page-indexing.png` |
| Not indexed | 49（6 个原因） | 同上 |

未收录原因拆分（同截图）：Page with redirect **32**、Crawled – currently not indexed **9**、Excluded by 'noindex' tag **5**、Redirect error **1**、Alternate page with proper canonical tag **1**、Discovered – currently not indexed **1**。

结论：**未收录的主因是重定向（32/49），不是 robots 或抓取失败**。

### 1.3 Sitemap

| 指标 | 数值 | 证据 |
|---|---|---|
| 已提交 sitemap 数 | 1（`https://www.christopherbu.com/sitemap.xml`） | `archive/evidence/gsc-sitemaps.png` |
| 状态 | Success（Nov 28, 2026） | 同上 |
| Discovered pages | 87 | 同上 |
| Warnings / Errors | 0 / 0 | 同上 |

### 1.4 体验（Core Web Vitals）

截图 `archive/evidence/gsc-core-web-vitals.png` 显示：Mobile 与 Desktop 均为 **“Not enough usage data in the last 90 days”**，Last updated 11/29/26。因此**没有**可报告的好/中/差 URL 数，也无法报告 LCP/INP/CLS 实测值。移动端问题：**无法判定**（数据量不足，不是"没有问题"）。

### 1.5 安全

**未取得合规截图**，故不写"有/无手动处罚、安全问题、垃圾内容警告"的结论。本项标为未核实。

## 2. GA4（资源 `christopherbu`，measurement G-YV8RTT7N81）

### 2.1 过去 28 天（Nov 2 – Nov 29, 2026）

| 指标 | 数值 | 证据 |
|---|---|---|
| Sessions | 577 | `archive/evidence/ga4-traffic-acquisition.png` |
| Engaged sessions | 33 | 同上 |
| (direct) / (none) | 550（95.32%） | 同上 |
| google / organic | 9（1.56%） | 同上 |
| ig / social | 7（1.21%） | 同上 |
| facebook.com / referral | 3（0.52%） | 同上 |
| l.facebook.com / referral | 2（0.35%） | 同上 |
| m.facebook.com / referral | 2（0.35%） | 同上 |
| gipkd / referral | 1（0.17%） | 同上 |
| linkedin.com / referral | 1（0.17%） | 同上 |
| lm.facebook.com / referral | 1（0.17%） | 同上 |
| interest / referral | 1（0.17%） | 同上 |

结论：**直接访问占 95.32%，自然搜索只有 9 次会话**；与 GSC 的 1 次点击量级一致。此前技能记录过"本地 Lighthouse 直打线上网址会产生 direct 会话"，因此这 550 次 direct 里应有一部分是我们自己的测量流量，不能当成真实用户增长。

### 2.2 未取得合规截图的 GA4 项（不写数字）

- 用户数 / 新用户占比
- 国家/地区 Top 10
- 落地页 Top 10（会话、平均停留、跳出）
- 询盘：表单提交 / 邮件点击 / WhatsApp 点击事件数、来源页、来源国家
- 按周趋势（涨/平/跌）

这些项在这次采集里没有拿到同时显示资源名与 28 天日期范围的截图，按 INBOX 规则**不写数字、不猜**。其中询盘不能写 0——"0"也需要空状态截图，而我没有拿到，所以标为**未核实**而非 0。

## 3. 网站内容谁能改

- 仓库 `jimmyta0899/christopherbu-silk` 存在 `main` / `gh-pages` / `loop` 三个分支；本次只读，未改任何分支内容。
- 我**没有网站内容的直接写入授权**：本次 INBOX 红线明确"只读，不改网站任何设置、内容"。改一个错别字需要走"取得仓库写入/部署授权 → 在 `main` 改源文件 → 构建/发布到站点"的流程，由有权限的人执行或明确授权后我才能做。
- 这条是基于仓库与红线的信息，**未实际做过一次改字测试**，因此流程属于待确认，不是已验证。

## 4. 证据清单

| 文件 | 内容 |
|---|---|
| `archive/evidence/gsc-performance-28d-full.png` | GSC 资源全名 + 28 天 + 4 个汇总卡 + Top 查询词 |
| `archive/evidence/gsc-page-indexing.png` | GSC 资源名 + Indexed/Not indexed + 原因拆分 |
| `archive/evidence/gsc-sitemaps.png` | GSC 资源名 + sitemap 状态/发现页数 |
| `archive/evidence/gsc-core-web-vitals.png` | GSC 资源名 + CWV 数据不足（移动/桌面） |
| `archive/evidence/ga4-traffic-acquisition.png` | GA4 资源名 `christopherbu` + Last 28 days Nov 2–29 + 会话总数与来源拆分 |

## 5. 还差什么 / 是否卡住

- 不卡住：GSC 与 GA4 都成功登录并读到真实数据，数字与截图一一对应。
- 未完成：GA4 用户/新用户、国家、落地页、询盘、周趋势；GSC Top20 页面明细与安全报告。原因是本次没有拿到符合"资源名+日期范围"双要素的截图，**不是接口失败**，是采集窗口内没做完。按红线不用代理指标补数。
- 下一步建议（不影响本次结论）：补采上述截图后再补一份增量报告，不回填本文件的数字。
