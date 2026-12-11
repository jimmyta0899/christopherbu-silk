# INBOX v50 — 丝绸站承接页：A 档缺口词 11 页内容 + SEO 规范（累计重述 v49，追加 silk 亲自写 + 95 分门槛）

## §0 任务与数字口径

**本版 v50 累计重述 v49 全部内容，追加 §8（silk 亲自写）与 §9（95 分门槛 + Lighthouse/Claude SEO 验收）。v49 作废，以 v50 为准。**

给 christopherbu.com 写 11 个承接页（landing pages），覆盖 A 档买家词的缺口。做完这些页是以后投广告的前提：页面必须能接询盘，不是只做排名。

数字口径（Muse 复核，方法写在下面；SEO 对话口径是 20 有页 / 215 缺页，差异见注）：
- A 档买家词共 235 条（文件 `~/workspace/seo/silk-keywords-us-b2b-2026-12-11.csv`，tier = A-buyer；原始 954 词在 `silk-keywords-2026-12-11.csv`）。
- 站上现有 87 页（`~/workspace/seo/sitemap.xml` 实拉）：严格匹配（页面 URL 或主题与词的完整意图一致）只有 13 条有对应页，222 条缺页。
- 缺页中 93 条是非目标词（§5 剔除清单，分组 + 原因）：印度丝种、手工艺、本地 near me、非目录产品、品牌混淆、零售单件等，一律不建页。
- 剩余 129 条聚类成 11 页（§1 总表 + §2 全量词表）。Muse 已机械核对：129 条每条恰好分到一页，无遗漏、无重复。
- 注：SEO 对话数的 20 有页是较宽松的匹配（例如把价格指南算作覆盖 per meter 询价）；本 INBOX 用严格匹配，13 有页。两种口径的差不影响本任务：11 页的目标词全部是缺页词。
- B 档 495 条调研/内容词不在本任务内，不写。

本 INBOX 只做内容 + SEO 规范：11 页全文案 + 每页 SEO 规格 + 图与内链 + llms.txt 增补，交付为 archive 文件（§6）。不上站、不改代码、不部署。上站另派 INBOX（Muse 审完内容后）。

## §1 11 页总表

| 页 | URL（新建） | 标题（Title/H1 方向） | 主目标词 | 复用/链接现有页 |
|----|-----------|----------------|---------|---------------|
| P1 | /wholesale-mulberry-silk-fabric/ | Mulberry Silk Fabric Wholesale | mulberry silk fabric wholesale | /wholesale-silk-fabric/、各面料产品页 |
| P2 | /wholesale-raw-silk-fabric/ | Raw Silk Fabric Wholesale | raw silk fabric wholesale | /wholesale-silk-fabric/、/products/greige-fabric/ |
| P3 | /wholesale-silk-fabric-by-type/ | Wholesale Silk Fabric by Type | silk satin fabric wholesale | /products/satin/、/products/habotai/、/products/dupioni/、/wholesale-silk-fabric/ |
| P4 | /wholesale-silk-yarn/ | Silk Yarn Wholesale | silk yarn wholesale | /products/raw-silk/、/yizhou-raw-silk/、/raw-silk-specs/ |
| P5 | /raw-silk-yarn-price/ | Raw Silk Yarn Price per kg | raw silk yarn price per kg | /blog/raw-silk-price-volume-contract-flexibility/、/blog/what-a-raw-silk-quotation-must-include/、/raw-silk-specs/、/blog/raw-silk-grade-4a-5a-6a-explained/ |
| P6 | /mulberry-silk-fabric-price/ | Mulberry Silk Fabric Price per Meter | mulberry silk fabric price per meter | /silk-fabric-price-guide/、各面料产品页 |
| P7 | /raw-silk-fabric-price/ | Raw Silk Fabric Price per Meter | raw silk fabric price per meter | /silk-fabric-price-guide/、/blog/dupioni-silk-price-per-yard/、/products/satin/、/products/greige-fabric/ |
| P8 | /mulberry-silk-yarn/ | Mulberry Silk Yarn | buy mulberry silk yarn | /products/raw-silk/、/yizhou-raw-silk/、/raw-silk-specs/、/trade-terms/、/samples/ |
| P9 | /buy-mulberry-silk-fabric/ | Buy Mulberry Silk Fabric | buy mulberry silk fabric | /wholesale-silk-fabric/、/silk-fabrics/、各面料产品页、/samples/ |
| P10 | /buy-raw-silk-fabric/ | Buy Raw Silk Fabric | buy raw silk fabric | /products/dupioni/、/products/greige-fabric/、/products/satin/、/silk-fabrics/、/samples/ |
| P11 | /silk-fabric-manufacturers/ | Silk Fabric Manufacturers & Suppliers | mulberry silk fabric manufacturers | /blog/buyer-factory-audit-checklist-silk/、/silk-mill-audit/、/yizhou-raw-silk/、/wholesale-silk-fabric/ |

优先三簇已覆盖：批发（P1–P4）、价格（P5–P7）、纱线产品（P4、P5、P8）。

## §2 每页目标词全量清单（129 条，一字不改）

主目标词是每页的第一目标，必须出现在 title、H1、首屏第一段。其余词要在正文、副标题或 FAQ 中自然出现，不得堆砌。

**P1 /wholesale-mulberry-silk-fabric/（7 条）：** mulberry silk fabric wholesale；100 mulberry silk fabric wholesale；pure mulberry silk fabric wholesale；china silk fabric wholesale；mulberry silk fabric bulk；organic silk fabric wholesale；100 silk fabric wholesale。
注：organic 只可写“GOTS-certified organic silk for a specific line, scope and certificate number supplied with the quotation”，不得写全站有机；"100" = 100% silk。

**P2 /wholesale-raw-silk-fabric/（6 条）：** raw silk fabric wholesale；raw silk fabric wholesale market；raw silk fabric wholesale price；white raw silk fabric wholesale；wholesale raw silk fabric online；raw silk material wholesale。

**P3 /wholesale-silk-fabric-by-type/（12 条）：** silk satin fabric wholesale；silk charmeuse fabric wholesale；habutai silk fabric wholesale；fabric wholesale direct silk charmeuse；fabric wholesale direct silk dupioni；satin fabric wholesale price；silk fabric dress material wholesale；silk fabric material wholesale；silk fabric roll wholesale；pure silk fabric by the yard wholesale；pure silk fabric wholesale；fabric wholesale direct silk。
注：charmeuse 按 satin 织法写（归入 Satin 一节）；本页只写目录内品种（satin、habotai、dupioni、greige），§5 已剔除的品种不写。

**P4 /wholesale-silk-yarn/（7 条）：** silk yarn wholesale；where can i buy yarn at wholesale prices；silk yarn bulk；silk thread wholesale；silk thread wholesale market；silk thread wholesale price；silk thread materials wholesale。
注：正文必须澄清 yarn 与 sewing thread 的区别：我们供的是 mulberry raw silk filament yarn（长丝纱），不是缝纫线；"silk thread" 是买家常用来指纱线的说法，页面要接住这个说法、讲清产品。

**P5 /raw-silk-yarn-price/（23 条）：** raw silk yarn price per kg；raw silk yarn price；1kg silk yarn price；silk yarn price；silk yarn price per kg；price of silk yarn；price of silk yarn per kg；silk yarn price today；silk yarn price in china；pure silk yarn price；pure silk yarn price per kg；mulberry silk yarn price；mulberry silk yarn price per kg；mulberry raw silk yarn china price；mulberry raw silk yarn price；silk yarn cone price；mulberry silk thread price；pure silk thread price；pure silk thread cost；raw silk thread price；silk thread 1kg price；silk thread price；silk thread price per kg。
注："price today" 不发布当日价：写生丝是时令价格、随季节走，报价以书面 quotation 为准、有效期短。

**P6 /mulberry-silk-fabric-price/（11 条）：** mulberry silk fabric price per meter；mulberry silk fabric price；price mulberry silk fabric；price of mulberry silk fabric；mulberry silk fabric cost；mulberry silk cloth price；silk cloth price；mulberry silk price；price raw silk material；plain silk fabric price；pure mulberry silk fabric price per meter。

**P7 /raw-silk-fabric-price/（15 条）：** raw silk fabric price per meter；raw silk fabric price；price raw silk fabric；price raw silk fabric by the meter；raw silk fabric cost；raw silk fabric cost per meter；cost of raw silk fabric per metre；pure raw silk fabric price per meter；price pure raw silk fabric；price pure silk fabric；raw silk fabric 1 meter price；pure dupion silk fabric price；dupion silk fabric price per meter；dupion silk fabric cost；silk satin fabric price。
注：dupioni 价格段链接到现有 /blog/dupioni-silk-price-per-yard/（per yard），本页讲 per meter 口径；satin 价格段链接到 /products/satin/。

**P8 /mulberry-silk-yarn/（9 条）：** buy mulberry silk yarn；mulberry silk yarn for sale；where to buy mulberry silk yarn；mulberry silk yarn manufacturers in china；mulberry raw silk yarn manufacturers in china；pure silk yarn suppliers；buy mulberry silk thread；buy pure silk thread；pure silk thread buy online。
注："manufacturers in china" 一节写 Yizhou 产业链（整条产业链供货，不点名具体厂）；"suppliers" 一节写 export desk 定位。

**P9 /buy-mulberry-silk-fabric/（20 条）：** buy mulberry silk fabric；buy mulberry silk fabric online；buy pure mulberry silk fabric；buy 100 mulberry silk fabric；buy pure silk fabric；buy pure silk fabric online；mulberry silk fabric buy；mulberry silk fabric for sale；mulberry silk fabric to buy；mulberry silk fabric where to buy；where to buy mulberry silk fabric；where to buy mulberry silk fabric by the yard；where to buy mulberry silk fabric online；where to buy 100 silk fabric；mulberry silk fabric per meter；pure silk fabric buy；pure silk fabric buy online；pure silk fabric for sale；pure silk fabric to buy；where to buy pure silk fabric。

**P10 /buy-raw-silk-fabric/（14 条）：** buy raw silk fabric；buy raw silk fabric online；buy pure raw silk fabric；raw silk fabric buy；raw silk fabric buy online；raw silk fabric for sale；raw silk fabric where to buy；where to buy raw silk fabric；where to buy silk fabric online；buy silk dupioni fabric online；where to buy dupioni silk fabric；buy dupion silk fabric；dupioni silk fabric for sale；where to buy silk satin fabric。

**P11 /silk-fabric-manufacturers/（5 条）：** mulberry silk fabric manufacturers；mulberry silk fabric supplier；raw silk fabric manufacturers；dupion silk fabric manufacturers；dupion silk fabric suppliers。
注：本页写“如何核验供应商”（生产地址、执照名与付款主体一致、批次可追溯、等级证书随报价书面确认），不点名具体厂，不写 "our mill/factory"。

## §3 铁律（违反即返工）

1. 产地只写宜州，不写广西。"world's largest" 只限宜州产地 claim（"in Yizhou — the world's largest raw silk origin" 口径），绝不挂广西、公司、工厂。
2. 不编数字：不写死任何 FOB 价、MOQ、交期、证书号、检测值、工厂说法。价格页（P5–P7）只写方法论和价格口径：什么决定价格（等级、旦数、批量、坯布还是成品、momme、幅宽、染色、贸易术语、生丝时令价）、报价单应包含什么、报价有效期短，等 Jimmy 定具体数字。报价、MOQ、交期一律写“以书面 quotation 为准”。
3. 出口 desk 口径，不是厂："mills we work with"，绝不写 "our mill / our factory"。不点名任何一家具体厂的法定全名。
4. WhatsApp 按钮每页放最显眼位置（首屏 + 报价段各一次，链接与站上现有 WhatsApp 按钮一致，号码 +1-202-579-8256）。Nirob 那个真实询盘（目标 1/5）就是从规格页 WhatsApp 按钮点进来的，WhatsApp 是目前唯一验证过的转化通道，表单还没接过确认询盘。每页 CTA 主推 WhatsApp，表单为辅。
5. 所有图都要有 alt；alt="" 的同一标签必须带 aria-label。换图不丢 alt。
6. 内容带 FAQ 策划、llms.txt、结构化数据、内链（§4）。
7. 联系方式只用：Christopher Bu by Qingshanyimu Trading Co., Ltd.；Tel +86-778-3180018（Jimmy 手打的 +78 版少了一个 6，绝不用）；jimmy@christopherbu.com；export@christopherbu.com；https://www.christopherbu.com。

## §4 写页规则

- 语言：英文。结构每页：title 标签（≤60 字符，含主目标词）、meta description（150–160 字符，含主目标词 + WhatsApp/quotation CTA）、H1（=主目标词自然写法）、首屏第一段（主目标词 + Yizhou + 品类 + WhatsApp CTA）、产品/规格段、价格方法论段（只 P5–P7；其余页写“如何拿到书面报价”段）、如何询价段（要问清的 4 项：公司名、品类/等级/旦数、数量、目的港与目标日期）、FAQ 4–6 条、CTA。
- 正文 800–1,500 词（不含 FAQ）。只用 §4 末事实清单里的数；清单里没有的数一律留空、不写、不编。
- 结构化数据每页：WebPage + FAQPage + BreadcrumbList 三件套，JSON-LD 写进交付文件。
- 内链每页：链向 §1 表里的复用现有页（全部链上）+ 至少 2 个其他站内页（产品页、博客、trade-terms、samples、faq 中选）；11 页之间也要互链（批发↔价格↔产品页三角链）。
- 图每页 2–4 张：只用站上已有的产品图（public/ 现有资产），每张写清文件路径 + alt；没有合适图的槽位留空、不编图。不得用买家图/评论图做主图（红线：买家图只能放评价区）。
- llms.txt：交付文件末尾附 11 条新增 URL（完整 https://www.christopherbu.com/...），供上站时并入 llms.txt。
- 事实清单（只许用这些数，其他数一律不写）：
  - 生丝纱：20/22D 标准、13/19D 常规；等级 4A/5A/6A；HS 5002；60 kg/包；luxury yarn 5 kg 捆；含水率 <11%；GB/T 1797-2008；单丝 600–900 m。
  - 条款：FOB Nansha / Yantian / Qinzhou；FCA Yizhou 优先；T/T 30% 定金、70% 见提单副本；无 L/C。
  - 交期：15–25 个工作日（符合条件的常规大货订单，样品/规格/定金/原料确认后；约束性排期以签字的订单文件为准）。
  - MOQ：无统一固定 MOQ，以书面报价确认为准；大货面料 homepage FAQ 口径 from 50 m。
  - 幅宽：114 / 140 cm；Habotai 只 114 cm；Stretch Satin 只 140 cm。
  - 成品 momme：Habotai 5–12；Georgette 8–16（重磅 22）；Satin 10–30；Dupioni 16/19 至 21–22；Stretch Satin 14–28；Charmeuse 16–30；Crepe de Chine 12–20；Mikado 25–30+；上限 30，没有 40 momme。1 momme = 4.34 g/m²。脱胶减重 22–28%。
  - Stretch Satin 约 94% silk / 6% spandex（或 93/7），14–28 momme，140 cm。
  - 样品：mini 样品在确认有货后免料费，买家付快递与清关；全尺寸样品收费。
  - 认证：GOTS 有机丝只针对特定产品线，范围与证书号随报价提供；OEKO-TEX Standard 100 Class II；China Organic；均按需提供，不做 blanket 声称。
  - 身份：2015 Met Gala 礼服与 2018 Oscars 礼服背后的 couture house。产地宜州。
  - 证书/报告：没有现成的批次等级证书或检测报告在手，绝不承诺提供；"scope confirmed in writing with the quotation" 是唯一可写口径。

## §5 剔除清单（93 条，不建页，原因分组）

- 印度丝种（16 条，不卖）：dola silk fabric wholesale；eri silk fabric wholesale；eri silk yarn price；eri silk yarn price per kg；gaji silk fabric wholesale；kalamkari silk fabric wholesale；kosa silk fabric wholesale；lotus silk yarn price；matka silk fabric wholesale；muga silk yarn price；muga silk yarn price per kg；pure tussar silk fabric wholesale；tussar silk fabric wholesale；tussar silk yarn price；tussar silk yarn price per kg；uppada silk fabric wholesale。
- 非目录面料品种（12 条）：brocade silk fabric wholesale；crepe silk fabric wholesale；pure kota silk fabric wholesale；pure organza silk fabric wholesale；pure silk velvet fabric price；sheesha silk fabric wholesale；silk chiffon fabric wholesale；silk lace fabric wholesale；silk organza fabric wholesale；silk taffeta fabric wholesale；silk velvet fabric wholesale；tissue silk fabric wholesale。
- 本地 near me（10 条，非美国 B2B）：silk fabric near me wholesale；silk fabric wholesale near me；silk thread bangles materials wholesale near me；silk thread raw materials wholesale near me；silk thread wholesale near me；silk thread wholesale shop near me；tussar silk fabric wholesale near me；where to buy mulberry silk fabric near me；where to buy raw silk fabric near me；wholesale raw silk fabric near me。
- 丝线手工艺/首饰（10 条，不是纱线）：silk thread bangles price；silk thread bangles price list；silk thread bangles wholesale；silk thread bangles wholesale price；silk thread earrings price；silk thread garland price；silk thread jewellery price；silk thread jewellery wholesale；silk thread jhumka price；silk thread necklace price list。
- 非美国本地市场（8 条）：dubai silk fabric wholesale；raw silk fabric manufacturers in elampillai；raw silk fabric manufacturers in salem；raw silk fabric manufacturers salem；raw silk fabric wholesale in erode；silk fabric wholesale karachi；silk fabric wholesale market karachi；silk thread materials wholesale in coimbatore。
- 地区/其他丝种（5 条，不卖）：korean silk fabric wholesale；milano korean silk fabric wholesale；roman silk fabric wholesale；roman silk fabric wholesale price；russian silk fabric wholesale。
- 人造/竹丝（4 条，不是桑蚕丝）：art silk fabric wholesale；bamboo silk fabric wholesale；bamboo silk yarn price；faux silk fabric wholesale。
- 设计款变体（4 条，非目录产品）：raw silk fabric with border；raw silk fabric with butta wholesale；raw silk fabric with embroidery price；raw silk fabric with embroidery wholesale。
- 混纺未定（3 条，目录未写明成分）：cotton silk fabric wholesale；cotton silk fabric wholesale suppliers；linen silk fabric wholesale。
- 品牌混淆/错拼（3 条）：fandy silk fabric wholesale；fandy silk fabric wholesale price；fendi silk fabric wholesale。
- 印度零售询价（3 条）：silk thread price under 15；silk thread price under 25；silk thread zepto price。
- 羊毛混纺/地毯（3 条，不是我们的产品）：silk vs wool price；silk wool carpet price；silk wool fabric price。
- 比价定位不符（2 条）：cheapest silk fabric；where to buy cheap silk fabric。
- 印度 zari 边（2 条，非目录产品）：pure silk fabric with zari border；raw silk with zari border fabric。
- 手工套件（2 条，不是纱线）：silk thread box price；silk thread kit price。
- 其他各 1 条：dupion silk yarn price（dupion 纱非目录）；raw silk blouse material 1 meter price（印度零售成衣料）；silk city fibers yarn wholesale（竞品品牌名）；silk thread price one piece（零售单件）；silk thread wholesale shop（零售店铺意图）；spun silk yarn price（短纤纺纱，不是长丝纱）。

## §6 交付与回执

- 交付文件：`archive/silk-landing-pages-11-2026-12-11.md`（loop 分支）。内容：11 页全文案（每页：URL、title、meta description、H1、正文、FAQ、JSON-LD 三件套、图路径 + alt、内链表）+ §1 总表复核 + llms.txt 增补 11 条。另附自查表：每页逐项打勾——主目标词在 title/H1/首屏；WhatsApp 按钮首屏 + 报价段；FAQ 4–6 条；JSON-LD 三件套齐；无编造数字（无 FOB/MOQ/证书号/工厂名）；产地只写宜州；图全有 alt；内链通（§1 复用页全链上 + 至少 2 个其他站内页）；写稿按 §9 的 95 分标准（标题/meta/H1/结构/内链 + 轻量无阻塞）。
- 自查不通过的页不得算交付；数字/事实存疑处留空并在自查表里标出来，不编。
- 回执写 `replies/silk.md`，写明：读到的 INBOX 版本（v50）、交付文件 commit、11 页是否齐、字数、自查表结果。只走 source 分支（loop），不动主站、不部署。
- 本 INBOX 不含 B 档词、不含部署；部署另派 INBOX（部署轮含 Lighthouse + Claude SEO 跑分，见 §9）。

## §8 写作主体：silk 亲自写

- 11 页全文案由 silk（WorkBuddy）亲自写。dsh 只负责转达与回执，不代写；Muse 只审，不写。
- 若 silk 写不了、卡住、缺资料，报回 Muse（回执里写明卡在哪、缺什么），不转交他人代写，不由 dsh 顶上写。

## §9 95 分门槛与验收（Lighthouse + Claude SEO）

- 门槛：上站后每页跑 Lighthouse（Performance）+ Claude SEO，两项都要 ≥95 才算过；低于 95 的页返工重测，直到过线。
- 写稿时就要按 95 分标准写：标题/meta/H1/结构/内链按 Claude SEO 满分要素写（主目标词在 title/H1/首屏、meta 150–160 字符、FAQ + FAQPage、内链三角）；图片、结构按 Lighthouse Performance 要求写（轻量、无渲染阻塞、图有尺寸与 alt、不堆外部资源）。
- 正式跑分在上站后（部署轮 INBOX 含跑分任务：11 页逐页 Lighthouse + Claude SEO，低于 95 的页列出扣分原因并返工）。本 INBOX 交付时附 §6 自查表，不跑正式分。
- 博客的旧门槛（Lighthouse >94、Claude SEO 94）不适用于这 11 页；这 11 页的门槛是两项 ≥95。

## §10 溯源

- 词库：`~/workspace/seo/silk-keywords-us-b2b-2026-12-11.csv`（730 条，A 档 235 / B 档 495）；原始 954 词 `silk-keywords-2026-12-11.csv`；种子 `silk-seeds.txt`；脚本 `keyword-autocomplete.py`；站上 87 页 `sitemap.xml`（实拉）。Muse 聚类脚本 `~/workspace/seo/cluster-gap.py` + 核对脚本 `~/workspace/seo/landing-pages-plan.py`（129 条逐条核对：每条恰好分到一页，无遗漏、无重复）。
- 事实清单来源：站上 live 页 + 三十封信原文 + FAB 八页参数（`~/workspace/goals/5/files/silk-fab-8-pages-params-2026-12-08.md`）；证书/报告缺口 2026-12-08 已核实（无现成批次证书在手）。
- 转化依据：Nirob 真实询盘（目标 1/5）来自规格页 WhatsApp 按钮（GA4 generate_lead，2026-12-08）；FormSubmit 表单至今未接过确认询盘。
