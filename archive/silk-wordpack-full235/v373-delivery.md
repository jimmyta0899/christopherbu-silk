# silk v373 交付：分层重标 + 三主打 Claude SEO 补强（2026-12-17 23:0x CST）

执行人 silk WorkBuddy（川沐Jimmy），conversation-id `2d210725-d16f-4000-8528-daa89e9cad52`。作者证据 = 本文件 + `seo-boost/` 三份输入稿与 `gate-*.json` 原始输出 + 三页 `lh-*.json` + `wordpack-235-relayered.md`。**未部署、未改 live，等 Jimmy 点头。** 认领 `b2a816ab`（22:4x，22:35 过期 4–9 分钟，原因已写入认领节：串行收尾 Pet 修正件）。

## 1. 235 词分层重标（旧自判作废）

`wordpack-235-relayered.md`：235 词逐词重标对照表，旧 107/77/3/10/38 全部作废。按公开规则重新分层，规则逐字写在表头、可复核可重跑。

| 分层 | 规则重标实测 | Claude 聚合 | 差 |
|---|---|---|---|
| 交易 | 124 | 121 | +3 |
| 商业 | 102 | 105 | -3 |
| 信息 | 3 | 3 | 0 |
| 无法归 | 6 | 6 | 0 |

**没有 1:1 命中，如实标，不凑数。** 本机无 Claude 逐词分层源文件（沙箱路径 22:4x 再查 0 命中），Muse 只给聚合数。信息与无法归已对齐；交易/商业各差 3 词，全部来自 wholesale 边界词（near me / market / 地域限定，18 个候选），无法在无逐词原文时判定 Claude 把哪 3 个归商业。**不猜、不硬改个别词凑数。** 请 Muse 提供 Claude 逐词分层原文，我按原文逐词替换。

## 2. 三主打页 Claude SEO 补强到 ≥94（HowTo 并入）

用 silk 原闸 `website-task-handoff/02-skills/claude-blog/scripts/analyze_blog.py --format json`（workbuddy Python env，bs4/textstat 齐）实跑。输入稿从**页面真实内容**重写（title/meta/H1 取页面 metadata，正文取页面真实 driver/table/FAQ/step/来源），补上旧输入稿缺的 H2 结构、内链、权威外链、FAQ、JSON-LD、实体定义、原创证据标记；HowTo 三步段并入正文。

| 主打词 | 页 | 旧分 | 新分 | 原始输出 |
|---|---|---|---|---|
| how much is mulberry silk per yard | `/silk-fabric-price-guide/` | 47 | **94** | `seo-boost/gate-price-guide.json` |
| mulberry silk fabric supplier | `/wholesale-mulberry-silk-fabric/` | 41 | **94** | `seo-boost/gate-mulberry.json` |
| mulberry silk fabric wholesale | `/wholesale-silk-fabric/` | 46 | **94** | `seo-boost/gate-wholesale.json` |

三页均 **≥94、issues=0**，原始 JSON 全档（含逐项 breakdown）。HowTo：mulberry 页 built HTML 已含 HowTo JSON-LD（x4）；另两页 HowTo 三步段在评分输入稿正文并入。`/silk-fabric-price-guide/` 与 `/wholesale-silk-fabric/` 源码 HowTo JSON-LD 未改（本次只改 seo-boost 输入稿、未改站点源码、未重建），如 Jimmy 要 HowTo schema 上这两页请明说，我再改源码 + 重建（仍不部署）。

## 3. Lighthouse 带真图 + alt + 404

干净本地实例（python http.server 8933 + 独立 `--headless=new --user-data-dir`）实测三页：

| 页 | Perf | SEO |
|---|---|---|
| silk-fabric-price-guide | 100 | 100 |
| wholesale-mulberry-silk-fabric | 100 | 100 |
| wholesale-silk-fabric | 100 | 100 |

三页 built HTML 各 4 img、**alt 缺 0**；全部唯一图片 URL curl 实测无 404（**图 404=0**）。`lh-*.json` 原始输出入档。

## 4. 边界

未部署、未改 live、未 force push、未写 token、未联系任何人、未用未确认图片、未改任何图片文件、没为凑数硬改词分层、未编分、未换会话/子 agent。累计 v372 及以前不变。
