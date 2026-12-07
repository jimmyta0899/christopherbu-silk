# 品牌知识库 GEO 流程（Christopher Bu 丝绸站落地版）

> 来源：GofairGEO 视频方法论 + 一份网络流传的六步方案，经本站红线与实测结论重写。
> 日期：2026-12-08。状态：方法论文档，**不改站、不发布、不上线**。所有落地动作须用户明说"上线"。

---

## 0. 先立规矩——哪些不能照抄

那份方案给的"正确写法"示例本身就有问题，直接抄会违反本站红线：

| 方案示例 | 本站裁决 | 原因 |
|---|---|---|
| `filament length ≥1200m`、`tenacity 3.8-4.2 g/D`、`tested per ISO 105-C06` | **不写** | 本机无出处。出处红线：禁编造规格、术语定义、实验室数据。查不到就不写 |
| `degumming loss 22-24%` | **改为 22–28%** | 唯一已核实口径（坯布 22 momme → 成品约 16–17 momme）；24% 是编造的收窄 |
| `OEKO-TEX Standard 100 certified`（无条件） | **改为按需提供、范围书面确认** | 已核实口径是 Standard 100 **Class II**，且证书范围须书面确认，不是 blanket claim |
| JSON-LD 里的 `price: "XX.XX"` | **不写价格字段** | 价格页不写单价红线。B2B 报价以书面 quotation 为准 |
| `/about` 写"工厂实拍、产能、团队规模" | **改成 export desk 口径** | 我们是 export desk / export window，不是 mill/factory；生产方一律 `mills we work with`；对外只写 Yizhou，不点名工厂 |
| "服务客户数、批次量、零索赔记录" | **不写，除非有可核查统计和统计时间** | 经营数据红线：必须标统计时间且可核查；现在没有就不写 |
| "REACH、SGS 证书编号" | **只写已核实的 GOTS 100% 有机全流程 + OEKO-TEX Standard 100 Class II** | 其余无证书原件不列 |
| 英文用 `colour`/`fibres`/`metre` | **一律美式** color/fiber/meter | 用户最高优先级红线 |

**一条总原则**：知识库的价值来自"能被 AI 交叉核验且对得上"，不是来自字数。任何一条写进去都要能回答"这条的出处在哪"。答不上来就不写。

---

## 1. 内容规划——放什么（7 模块，本站可填状态）

| # | 模块 | 本站现在能写什么（已核实） | 缺口 / 不能写 |
|---|---|---|---|
| 1 | 品牌基础信息 | 公司全称、统一社会信用代码、成立时间、地址、一句话定位（B2B 生丝/真丝面料出口 desk，Yizhou 货源） | 无 |
| 2 | 产品与服务资料 | 9 个 SKU 名（products.ts）：Raw Silk Yarn、Greige/Satin/Jacquard Luo/Georgette/Habotai/Stretch Satin/Blend/Dupioni；等级 4A/5A/6A；20/22D（另 13/19D）；成品 momme 各段；幅宽 114/140cm | 不写未核实强力/长度/ISO 测试值 |
| 3 | 团队与生产能力 | 只写 export desk 角色 + mills we work with；员工数 10-49 口径已定 | 不写自有工厂、不写工厂实拍、不点名工厂、不披露采购关系 |
| 4 | 客户案例 | 红毯案例（2015 Met Gala 故宫礼服、2018 Oscars 手绣礼服）——站内已有且注明是 on-site references，非第三方新闻引述 | 不编真实采购客户案例；B2B 客户名未经授权不出现 |
| 5 | FAQ 采购库 | /faq/ 已存在，可扩充：选型、MOQ（无统一固定数，书面报价）、交期 15–25 working days、样品政策、付款 T/T 30/70、认证按需 | 不写 L/C、不写固定缩水率/色牢度等级 |
| 6 | 资质与第三方证明 | GOTS 100% 有机全流程、OEKO-TEX Standard 100 Class II，按需提供、范围书面确认 | 证书编号无原件不列；REACH/SGS 无证明不写 |
| 7 | 经营数据 | **暂不写** | 无带统计时间的可核查数据。宁缺毋滥 |

**产品描述格式**（用已核实实数替换掉方案里的编造值）：

✅ 可采信写法：
> 6A grade mulberry raw silk yarn, 20/22D (also 13/19D), HS 5002, 60 kg per bale. Grading certificate and inspection report supplied per lot from the mills we work in Yizhou with, scope confirmed in writing. GOTS and OEKO-TEX Standard 100 Class II available on request.

❌ 不可采信写法：
> High quality mulberry silk, best price, professional manufacturer.（空泛、无出处、含价格暗示）

---

## 2. 知识库结构——页面怎么拆（内容原子化）

核心逻辑：拆成 AI 能独立抓取和引用的知识单元，每页 200–500 token，第一句点名主体，每个数据点可回源。

| 页面 | 内容 | 对应 AI 问题 | 本站现状 |
|---|---|---|---|
| `/about` | 品牌故事、 sourcing 方式、出口 desk 定位 | Who is this supplier? | ✅ 已有（含 9 步 How we work） |
| `/products/[slug]` | 9 个 SKU 参数表、等级、momme、幅宽 | What are the specs of raw silk? | ✅ 已有 9 页 |
| `/raw-silk-specs` | 结构化 B2B 规格页 | What are the specs of raw silk? | ✅ 已有 + 可下载 md |
| `/certificates` | GOTS / OEKO-TEX（范围书面确认） | Is this supplier certified? | ✅ 已有 |
| `/cases` | 行业→问题→方案→结果 | Has this supplier worked with [industry]? | ⚠️ 红毯案例在 blog/about，无独立 /cases；B2B 客户案例缺 |
| `/faq` | 采购问答库 | What's the MOQ for custom dyeing? | ✅ 已有 |
| `/capabilities` | 产能、产线、交期承诺 | Can they handle my volume? | ⚠️ 产能/产线属工厂口径，本站不写；交期在 /trade-terms |
| `/contact` | 多渠道联系方式 | How do I contact them? | ✅ 已有 |

**结论**：7 模块页面已基本齐。继续堆页面边际效益低。真正缺的是 `/cases` 里可引用的 B2B 第三方证据——下一节讲。

---

## 3. 技术部署——让 AI 进得来（本站已做 vs 待做）

| 项 | 方案要求 | 本站现状 | 待做 |
|---|---|---|---|
| robots 放行 AI 爬虫 | GPTBot / OAI-SearchBot / PerplexityBot / ClaudeBot Allow | ✅ `src/app/robots.ts` 已放行 GPTBot、OAI-SearchBot、ChatGPT-User、PerplexityBot、ClaudeBot、Google-Extended、CCBot | 无 |
| llms.txt | 标注优先抓取页 | ✅ `public/llms.txt` 11942 字节，含 Key pages 清单 | 核对是否漏新页（batch blog） |
| JSON-LD | 产品"身份证" | ✅ 15+ 页面已嵌入 | 加 FAQPage Schema 到 /faq（如未加）；产品 JSON-LD 不含 price 字段 |
| URL 语义化 | `/products/silk-yarn-2022d`，无乱参数 | ✅ slug 语义化 | 无 |
| 不用纯 JS 渲染核心内容 / iframe | AI 抓不到 | ✅ 已做 payload 外置（build 链末步 externalize-rsc-payload）；GA4 在 RSC payload 不在 HTML 属正常 | 无 |
| FAQPage Schema | AI 直接截取标准答案 | ⚠️ 待核 /faq 是否已加 | 未加则补 |

**JSON-LD 产品模板（本站合规版，无 price）**：
```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "6A Grade Mulberry Raw Silk Yarn 20/22D",
  "brand": { "@type": "Brand", "name": "Christopher Bu" },
  "description": "Mulberry raw silk yarn in 4A/5A/6A grades, 20/22D (also 13/19D), HS 5002, 60 kg per bale.",
  "sku": "RS-2022-6A",
  "additionalProperty": [
    { "@type": "PropertyValue", "name": "Denier", "value": "20/22D" },
    { "@type": "PropertyValue", "name": "Grade", "value": "6A" },
    { "@type": "PropertyValue", "name": "HS", "value": "5002" }
  ]
}
```
（`sku` 用站内已有编码；无则删。不要编 gtin13、`price`、`aggregateRating`。）

---

## 4. 两种搭建路径

- **路径 A：现有独立站扩展（本站采用）**——站点已是 Next.js 独立站，域名权重、sitemap、llms.txt、JSON-LD 全在。继续在现有页面补内容即可。
- **路径 B：单独静态站做知识库**——视频推荐，但本站不适用：会分散权重、制造第二个"品牌真相源"、违反口径统一红线。不采用。

---

## 5. 三条硬性规范（不可破）

1. **绝对真实**：AI 有交叉核验能力，虚假信息不仅不收录，还会降低信用权重。所有数字必须能回源到 INBOX v28 实数表或已核实标准。
2. **口径统一**：同一产品在所有页面、平台只有一个名称、一套参数。已发生的事故：dupioni 页编出 `per kilo`（原文只有 per yard）；caption 写 in-house（图片全是外部图）。信息冲突 = AI 最安全的做法是不引用。
3. **书面化 + 美式英语**：去口语化，统一正式书面表达；所有英文用美式拼写（color/fiber/meter/organize/analyze）。

---

## 6. 监测与迭代——每周采购视角提问

每周在 ChatGPT / Gemini / Perplexity / Grok 上换采购视角提问，记录三件事：
1. 品牌有没有被推荐/自己点名；
2. 在回答里的位置；
3. 引用链接是不是本站页面。

**本站已实测基线（2026-12-04 INBOX v21，8 平台干净锚点盲测）**：
- 7/8 正式完成：6 家自提名 Christopher Bu（Grok/Perplexity/Gemini/Meta AI/Copilot/Bing），1 家（ChatGPT）零出现，Claude BLOCKED（账户验证墙）。
- **共同缺口**：Perplexity、Copilot、ChatGPT 都指向"只有官网自证、缺第三方独立权威来源交叉验证"。
- ChatGPT 零出现的真因已诊断：Bing 索引里我们排第 1，但 ChatGPT 搜索工具返回 Empty search results，是它的取数通道问题，不是站点问题。

**迭代动作**：某个问题 AI 答了但没引用我们 → 用更详细的可核查数据重写那篇内容 + 补结构化标记。**但本站当前最高优先级不是重写页面，而是补第三方独立来源**（见下节）。

---

## 7. 成本估算（方案原表，本站适用部分）

| 项目 | 费用 | 本站 |
|---|---|---|
| 域名 | 已有 $10-15/年 | 已有 |
| 静态站部署 | 免费 | 已用 GitHub Pages |
| 内容生产 | 自己写 $0 / 外包 ¥2000-5000 | 自写 |
| 工具 | 全免费 | 是 |

---

## 8. 本站真正的下一步（不是堆页面）

内容素材已基本齐：50 条英文标题、60 条选题清单、Batch 1+2 文章、9 个产品页、FAQ、llms.txt、JSON-LD、robots 放行全做完了。

**GEO 盲测指出的唯一实质短板**：第三方独立权威来源缺失。6 个外链目标里真实 public profile 只有 3 个能点开（Hotfrog / Brownbook / LinkedIn），Europages / Fibre2Fashion 只有后台、Kompass 没做完。

按优先级：
1. **补可点开的第三方 public profile**（Europages / Fibre2Fashion 的公开公司页，目录站的 sameAs 背书）——这是 Perplexity/Copilot/ChatGPT 明确要的"独立交叉验证"。
2. **站点 JSON-LD 补 `sameAs`** 指向这些已存在的第三方 profile（不是编造）。
3. FAQPage Schema 核 /faq 是否已加。
4. 继续每周监测，按盲测结果微调。

**红线提醒**：第三方 profile 的注册、填写、验证涉及账号和凭据，须用户逐项确认；我不注册账号、不写凭据、不读邮箱。图片（logo/横幅）须用户逐张确认后才能落地。

[wbs-reply-done]: #
