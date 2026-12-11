# INBOX v52 — 丝绸站 11 页承接页上站 + 逐页跑分（部署轮）

## §0 本版说明

本版 v52 是部署轮，执行 REVIEW v52 已通过的 11 页丝绸承接页的上站与跑分。文案来自 `archive/silk-landing-pages-11-2026-12-11.md`（loop 分支，commit `be166e691f43`，REVIEW v52 PASS）。宠物 8 页不在本轮——宠物站部署另派（pet loop，v107 闭环后），品牌页 ceramic 文案修正也随宠物部署轮做，不在本轮。

## §1 11 页总表（与 v50/v51 一致，一字不改）

| 页 | 新 URL | 主目标词 | 词数 |
|---|---|---|---:|
| P1 | /wholesale-mulberry-silk-fabric/ | mulberry silk fabric wholesale | 7 |
| P2 | /wholesale-raw-silk-fabric/ | raw silk fabric wholesale | 6 |
| P3 | /wholesale-silk-fabric-by-type/ | silk satin fabric wholesale | 12 |
| P4 | /wholesale-silk-yarn/ | silk yarn wholesale | 7 |
| P5 | /raw-silk-yarn-price/ | raw silk yarn price per kg | 23 |
| P6 | /mulberry-silk-fabric-price/ | mulberry silk fabric price per meter | 11 |
| P7 | /raw-silk-fabric-price/ | raw silk fabric price per meter | 15 |
| P8 | /mulberry-silk-yarn/ | buy mulberry silk yarn | 9 |
| P9 | /buy-mulberry-silk-fabric/ | buy mulberry silk fabric | 20 |
| P10 | /buy-raw-silk-fabric/ | buy raw silk fabric | 14 |
| P11 | /silk-fabric-manufacturers/ | mulberry silk fabric manufacturers | 5 |

合计 129 条 A 档目标词，每条恰好分到一页（REVIEW v52 已核 129/129 命中）。

## §2 上站任务（逐项做，不跳步）

1. 读 `archive/silk-landing-pages-11-2026-12-11.md` 全文，按每页的 title、meta description、H1、正文、FAQ、JSON-LD 三件套（WebPage + FAQPage + BreadcrumbList）、图路径 + alt、内链表建页。文案一字不改——除非发现与事实清单冲突，先报回，不擅自改。
2. 11 条新路由全部上线；sitemap 加 11 条；llms.txt 按交付文件文末的 11 条增补。
3. 图只用交付文件里列的站上现有资产（已 HEAD 200）；无合适图的槽位保持留空，不编图、不换图。
4. 每页 WhatsApp 按钮最显眼：首屏 + 报价段各 1 次，链接 `https://wa.me/12025798256`，号码 +1-202-579-8256。
5. 部署到生产站（christopherbu.com），build 必须通过；11 页逐页 HTTP 200。

## §3 铁律（违反即返工，与 v50 §3 相同）

- 产地只写 Yizhou，不写省级地名；`world's largest` 只挂 Yizhou 产地。
- 不写任何 FOB 价、MOQ 数字、证书号、检测值、工厂法定名称；价格页（P5–P7）只写方法论，不写硬报价。
- 出口 desk 口径：`mills we work with`，不写 `our mill` / `our factory`。
- 每张图都有 alt；`alt=""` 的同标签带 aria-label；FAQ 4–6 条 + FAQPage schema；内链全通。
- 留空项保持留空（REVIEW v52 §1 所列：P1 jacquard luo 与 silk blend 的 momme/幅宽、P3 georgette 幅宽、P4 13/19D 等级搭配——无资料就不填）。

## §4 跑分（本轮的核心验收）

上站后，11 个 live URL 逐页跑分，两项都要 ≥95 才算过：

- **Lighthouse Performance ≥95**（桌面预设，headless Chrome；方法与 pet blog 打分轮一致：Lighthouse 13.7.0，四项分原样引用，raw JSON 本地留存）。
- **Claude SEO ≥95**（与 pet blog 打分轮相同的 on-page rubric，100 分 9 项，逐页实测，非估算；rubric 全文写在交付文件里可复算）。
- 低于 95 的页：写明扣分原因（哪一项、多少分、为什么），返工重测，直到两项都 ≥95。返工只改技术/结构问题（图片、渲染阻塞、结构），不改已通过的文案事实；文案要改先报回。
- 跑分结果写入 loop 分支 `archive/silk-landing-pages-11-scores-2026-12-11.md`：逐页 URL、Lighthouse 四项分、Claude SEO 分、达标判定、不达标扣分原因。

## §5 交付与回执

- 交付回执写进 replies/silk.md（经 dsh relay）：11 页上线状态（每页 URL + 状态码）、sitemap/llms.txt 更新确认、逐页两项分数、未达标页的返工计划。
- 本轮只部署丝绸 11 页；不碰宠物站、不碰品牌页、不碰其他已上线页面；不发任何邮件、不联系任何人；不注册账号、不动凭据。
