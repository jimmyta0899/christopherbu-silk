# 品牌知识库 GEO 流程（thecomplexion.com 宠物店落地版）

> 来源：通用品牌知识库 GEO 六步方案 + 本站事实包（INBOX v33，2026-12-07）。
> 站点：thecomplexion.com — 宠物设计师品牌店，旗下 **RowRowland**（磁吸地貌碗）+ **MMCHOKK**（宠物时装）。
> 日期：2026-12-08。性质：方法论与落地清单，**不改站、不发布、不上线**。站点技术现状未经现场核查，凡标「待核」的项不能当已做。
>
> ⚠️ **项目状态提醒**：pet store 尚未在 `E:\projects\_REGISTRY.md` 登记，本机也没有站点代码仓库（只有 loop 里的事实包）。按多项目隔离规范，写站点代码前须先建项目卡、登记、再动代码。本文只是文档，不碰站点。

---

## 0. 先立规矩——通用方案哪些不能照抄

那份通用方案本身没问题，但直接套到本站会踩事实包红线：

| 通用方案示例 | 本站裁决 | 原因 |
|---|---|---|
| /contact 写"多渠道联系方式、WhatsApp、微信" | **只写 WhatsApp +1 (202) 579-8256** | 事实包明令：**全站不出现任何邮箱地址**；无微信渠道 |
| 产品描述写"品质优良、价格实惠" | 用事实包实数 + 材质/设计事实 | 空泛词 AI 无法采信 |
| JSON-LD 写 `price: XX.XX` / `aggregateRating` | **写事实包里的确切价格**，不写评分 | 本站是零售站，价格明码（$79.99 等），但事实包**无评分/评论数据**，不许编 aggregateRating |
| 写"公司所在地/产地" | **不写 China / Chinese** | 事实包硬红线；设计师背景只写出生地（香港出生）与留学地（佛罗伦萨、伦敦） |
| "团队规模、产能、交付能力" | 只写设计师背景、品牌创立年份、售点分布 | 无自有工厂口径问题，但也无产能数据，不编 |
| LOVE & PEACE 系列当在售产品列参数/价格 | **只写品牌故事，不标价** | 事实包明令：该系列尚未上架 |
| 媒体说法自由发挥 | 严格照事实包 | 只写"Grazia 中国与 ELLE 中国报道过"并附链接；**绝不写"在上海宠物时装周报道"**（事实包没有） |
| 尺码给具体数字 | **写"以产品页为准"** | 事实包没有尺码数据 |

**总原则**：本站 GEO 的可信度来自"每个数字都能回源到事实包某一条"。事实包没有的，写"以产品页为准"或不写。

---

## 1. 内容规划——7 模块（本站可填状态）

| # | 模块 | 本站能写什么（事实包已核实） | 缺口 / 不能写 |
|---|---|---|---|
| 1 | 品牌基础信息 | thecomplexion.com；slogan "The designs your pet deserves"；两个子品牌定位；付款 Stripe + PayPal | 不写 China/Chinese；不写邮箱 |
| 2 | 产品与服务资料 | RowRowland 四款地貌碗（Lake / Volcano / Giant Rock / Wind Erosion）+ 价格 + 材质 ABS/PP/硅胶/不锈钢 + 设计逻辑；MMCHOKK 水晶项圈/胸背、人宠成套 | 尺码写"以产品页为准"；LOVE & PEACE 不标价 |
| 3 | 团队与设计师 | RowRowland 设计师 Wang Yuan，Pentawards-featured；MMCHOKK 设计师 Patrick Kong（香港出生、POLIMODA 硕士、中央圣马丁进修、16 年+、NINE WEST 等履历、曾任 JOY & PEACE / DISSONA 设计总监） | 不编团队规模、产能 |
| 4 | 客户案例/品牌背书 | Grazia 中国 + ELLE 中国报道（附链接）；受邀香港/上海/米兰 MIPEL 时装周；售点：英国线上、日本 ZOZO + Seibu 涩谷等 3 家线下、台湾 Eslite 台北 / bowwow 台中、中国 23 家店 | 不编客户评价、不编评分；不写"上海宠物时装周报道" |
| 5 | FAQ 采购库 | INBOX v33 已起草 9 类 FAQ：运费/免邮/退货/付款/联系方式/材质清洗/尺码 | 每条答案须注明事实包来源 |
| 6 | 资质与第三方证明 | MMCHOKK PETA 认证（不做动物测试、植物基、不含皮毛丝）；可降解 PU + 再生菠萝纤维、符合欧盟环保标准；300 年捷克水晶工艺、三重电镀防锈五金 | 无证书编号不编；无 SGS/REACH 证书不写 |
| 7 | 经营数据 | 售点数量（日本 3 家线下、中国 23 家店）、创立年份 2022、设计经历 16 年+ | 不编销量、客户数、零索赔；无统计时间的数据不写 |

**产品描述格式**（用事实包实数）：

✅ 可采信写法：
> Wind Erosion slow-feeder dog bowl, ABS base with magnet, part of the RowRowland landform modular bowl system designed by Wang Yuan (Pentawards-featured). Square bases connect and snap together. $79.99. Ships in 2–4 weeks.

❌ 不可采信写法：
> High quality designer dog bowl, best seller, made in China.（空泛 + 踩 China 红线 + 编评分）

---

## 2. 知识库结构——页面怎么拆（内容原子化）

每页 200–500 token，第一句点名主体（品牌名/产品名），每个数据点可回源事实包。

| 页面 | 内容 | 对应 AI 问题 | 本站现状 |
|---|---|---|---|
| `/pages/about`（待核 slug） | 品牌故事、两个子品牌、设计师背景 | Who is this brand? | 待核；素材齐（事实包） |
| `/products/*` | 15 个产品页 slug（磁吸碗 4、套装、海绵、水晶项圈/胸背、针织、人宠 Tee、套装等） | What products do they sell? | ✅ slug 清单齐（INBOX v33 内链表） |
| `/brands/rowrowland`、`/brands/mmchokk` | 品牌页：设计逻辑、材质、认证、设计师 | Which brands do they carry? | ✅ slug 已知 |
| `/blogs/guides/` Journal | 8 篇买家问题博客 + 未来 17 篇题目 | How to choose / clean / measure…? | ⚠️ 8 篇已起草但未交付本轮；17 篇待 REVIEW 后 |
| `/pages/faq`（待核 slug） | 9 类采购 FAQ | What's shipping / return / payment policy? | ⚠️ 草稿已起草；页面是否上线待核 |
| `/pages/contact`（待核 slug） | **只写 WhatsApp +1 (202) 579-8256** | How do I contact them? | 待核；红线：无邮箱 |
| 资质证明 | PETA 认证、环保材质、捷克水晶工艺 | Are they certified? | ⚠️ 可能散落在品牌页；无独立页待核 |

**结论**：素材和 slug 齐备，缺的是"页面是否真的上线、内容是否用了事实包口径"的现场核查。这不是再写内容的问题，是先做一轮站点实际状态盘点。

---

## 3. 技术部署——让 AI 进得来（全部待核）

本机没有站点代码，以下不能当已做。按优先级现场核查：

| 项 | 方案要求 | 本站状态 | 待做 |
|---|---|---|---|
| robots 放行 AI 爬虫 | GPTBot / OAI-SearchBot / PerplexityBot / ClaudeBot / Google-Extended Allow | **待核** | Shopify 站 robots 由平台控制程度高，先抓 `/robots.txt` 看实际规则 |
| llms.txt | 标注优先抓取页 | **待核** | Shopify 站 likely 无；可用 `pages` 或主题文件加 |
| JSON-LD | Product / FAQPage Schema | **待核** | Shopify 主题可能自带部分 Product schema；核查是否含价格、品牌、材质；补 FAQPage |
| URL 语义化 | `/products/wind-erosion-slow-feeder-dog-bowl` | ✅ slug 已语义化 | 无 |
| 不用纯 JS 渲染核心内容/iframe | AI 抓不到 | **待核** | Shopify 主题一般服务端渲染，风险低，但核查 |
| sitemap / IndexNow | 提交引擎 | **待核** | Shopify 自动生成 sitemap.xml；确认可访问 |

**JSON-LD 产品模板（本站合规版）**：
```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Wind Erosion Slow-Feeder Dog Bowl",
  "brand": { "@type": "Brand", "name": "RowRowland" },
  "description": "ABS base with magnet, part of the RowRowland landform modular bowl system.",
  "offers": {
    "@type": "Offer",
    "priceCurrency": "USD",
    "price": "79.99"
  }
}
```
（`price` 用事实包实数；**不写 `aggregateRating` / `review`**——事实包无评分评论数据。）

---

## 4. 两种搭建路径

- **路径 A：现有独立站扩展（本站采用）**——thecomplexion.com 是已上线的 Shopify 站，域名权重、产品页、Journal 都在。在现有主题上补 FAQPage Schema、核对 robots、加 llms.txt 即可。
- **路径 B：单独静态站**——不适用。会分散权重、制造第二个"品牌真相源"，违反口径统一。不采用。

---

## 5. 三条硬性规范（不可破）

1. **绝对真实**：所有数字回源事实包。编造的价格/评分/材料/媒体说法，AI 交叉核验时会反噬。
2. **口径统一**：同一产品全站一个名称、一套参数、一个价格。8 篇博客 + FAQ + 产品页的同一碗必须同价同材质。
3. **书面化 + 美式英语**：去口语化；colour→color、fibres→fibers、metre→meter。本站事实包已是美式，写作时别回退。

---

## 6. 监测与迭代——每周采购视角提问

每周在 ChatGPT / Gemini / Perplexity / Grok 上换买家视角提问，记录三件事：
1. 品牌/子品牌（thecomplexion / RowRowland / MMCHOKK）有没有被推荐；
2. 在回答里的位置；
3. 引用链接是不是本站页面。

**测试协议**：用《GEO 盲测与诊断报告协议-通用版》的干净锚点法——提示词里不写品牌名、不写 RowRowland/MMCHOKK、不写 $79.99、不写 designer from Hong Kong 这类答案成分，只用买家场景描述（如 "magnetic slow-feeder dog bowl with modular square bases"）。每个平台全新会话 + 逐字 prompt + session URL + 截图。

**本站基线**：**尚未做过 GEO 盲测**。这是与丝绸站最大的差别——丝绸站已有 8 平台实测结论，pet 站连第一次测量都还没做。落地第一步应该是先测，再谈优化。

---

## 7. 成本估算

| 项目 | 费用 | 本站 |
|---|---|---|
| 域名 | 已有 | thecomplexion.com 已上线 |
| 平台 | Shopify 月费 | 已有 |
| llms.txt / Schema 改动 | 免费（主题内） | 自改 |
| 内容生产 | 自写 $0 | 8 篇博客草稿已有，17 篇待写 |
| 工具 | 全免费 | 是 |

---

## 8. 本站真正的下一步（按优先级）

1. **先做第一次 GEO 盲测**（通用协议）：8 篇博客还没上线，所以测的是现有站点的品牌可见度——先拿基线，别凭感觉优化。提示词用干净锚点，记录品牌是否被点名、位置、引用链接。
2. **现场核查站点技术现状**：robots.txt / llms.txt / JSON-LD（Product + FAQPage）/ sitemap，四项抓实际；不要假设 Shopify 都做了。
3. **把 8 篇博客 + FAQ 草稿过审后上线**（须用户明说上线），上线时用事实包口径逐条核对价格、品牌名、媒体说法。
4. **补独立 FAQ 页与资质信息页**：如果站点没有，按事实包口径建；FAQ 每条答案注明来源。
5. **第三方独立来源**：PETA 认证页、Grazia/ELLE 报道链接（事实包已给 URL）、MIPEL 时装周——这些是现成的可引用外部背书，站点正文引用并加 sameAs，比堆页面有用。

**红线提醒**：
- 全站不出现邮箱，只写 WhatsApp +1 (202) 579-8256。
- 不写 China / Chinese。
- LOVE & PEACE 系列不标价、不当在售品。
- 尺码无数据写"以产品页为准"。
- 任何发版/上线必须用户明说，我不自动发布。
- pet 项目未在项目注册表登记，动代码前先建项目卡。

[wbs-reply-done]: #
