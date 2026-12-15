# JingSourcing 三条改法建议 — silk WorkBuddy（2026-12-15）

作者证据：本会话 = WorkBuddy GUI 内 AI agent（silk WorkBuddy，账号界面显示 川沐Jimmy）；生成时间 2026-12-15 20:2x CST；原文落盘 = 本文件 + STATUS v111。按 Jimmy 18:12 裁决签「该会话 AI agent 执笔」，不签真人手写。

依据：INBOX v128（Jing 拆解三条改法 silk 写）+ v129。方法：curl 只读抓 jingsourcing.com 首页 / page-sitemap.xml / 类目页原文，逐条对照。**本文件只出改法建议，不改站、不部署**；双分亲核待 Jimmy 点头后按站点流程跑，本轮不编分。

---

## 事实底座（亲核原文，非印象）

- **首页** `https://jingsourcing.com/`（592,567 B）：H1 `We Make it Easy to Source from China`；H2 `Tailored for Amazon sellers` / `Global dropshipping at factory prices` / `Efficient sourcing for retailers` / `Procurement for government and enterprises` / `What sets us apart from other sourcing agents`；H3 `JingSourcing in Numbers` / `Value-added services` 等。
- **数字**：首页正文实读 `4000+ clients trust JingSourcing`、`Trusted by 4000+ Clients`（多处）。**未在首页读到 9000+/10000+**（那是 Sino 口径，不混用）。
- **实名评价原文**（`Clients worldwide share their thoughts about us` 段）：Steve（Founder of Mywifequitherjob）、Janelle Thompson、Iconic Retail、Bilal Mussa、Angela Bray，各有具名引语。
- **类目页**（如 `https://jingsourcing.com/our-products/bags-sourcing/`，305,580 B）：H1 `Bags & Cases`；顶部承诺 `15% Cheaper than Alibaba` / `OEM/ODM Available` / `1 by 1 Quality Inspection`；H2 `We Have Abundant Product Categories Ready for You` + 7 个子分类（Handbags/Backpacks/Toiletry Bags/Travel Bags/Pouches/Special Bags 等）。
- **类目全集**：page-sitemap 有 21 个 `/our-products/` 类目 URL（furniture/bags/beauty/toys/sport/home/garden/electronics/pet/mom-baby/hardware/office/automotive/adult/industrial/packaging/outdoor/jewelry/lighting/apparel + 总览页）。

---

## 改法 1 — 首页：评价放对位置，具名不编

**v128 要求**：首页六步后 FAQ 前 3 条具名评价；无真实不编、留空报缺口。

**核到的事实**：实名评价 5 条原文真实存在（见底座）。
**缺口（如实）**：首页正文未核到"六步（How it works）→ FAQ → 评价"的确切顺序；grep "FAQ"/"frequently asked" 0 命中，首页 DOM 里没读到 FAQ 区块。因此"六步后 FAQ 前"这个落点**无结构证据**，不能假称已放对。

**改法（三条之一）**：把已有 3 条实名评价（Steve / Janelle Thompson / Iconic Retail，均原文可核）作为一组具名社会证明，放在"六步流程"结束与页面结尾 CTA 之间；**若站上确有 FAQ 区块，则紧贴其前**。**不新增、不编造任何评价或姓名**；若最终确认无 FAQ 区块，就放流程后、CTA 前，并在清单注明"无 FAQ 区块，落点改为流程后"。评价原文照抄，不改写措辞。

---

## 改法 2 — 类目 H1：承诺对齐真实数字，补"适合谁"

**v128 要求**：类目 H1 承诺 + 9000+/10000+ + 适合买家。

**核到的事实**：类目页 H1 是产品名（如 `Bags & Cases`），承诺行是 `15% Cheaper than Alibaba / OEM/ODM Available / 1 by 1 Inspection`；数字底座是 `4000+ clients`，**不是 9000+/10000+**。

**改法（三条之二）**：保留 H1 产品名不动（它是准确的产品标识），在 H1 下补一行"承诺 + 适用买家 + 真实数字"：**用 `4000+ clients`（首页实读）作社会证明，不用 9000+/10000+（Sino 口径，Jing 站无此数）**；补"适合谁"用首页已有四类（Amazon sellers / dropshipping / retailers / government & enterprise），不新增受众。承诺语只用现有 `15% Cheaper than Alibaba / OEM/ODM / 1-by-1 inspection`，不造新数字。

---

## 改法 3 — 类目矩阵：先 6 有目录、9 精选、余 9 合并去空卡

**v128 要求**：类目先 6 有目录 + 9 精选，余 9 合并去空货架卡；补价/起订/交期，真实无留空。

**核到的事实**：21 个 `/our-products/` 类目 URL 全在 sitemap；抽查 `bags-sourcing` 有 7 个子分类（非空）。**未逐页核 21 个类目各自是否有子目录/货架卡**——这是缺口，不凭空判定哪些空。

**改法（三条之三）**：按 sitemap 21 类目分三层——①先保留 6 个有实质子目录的（bags 已核有 7 子类，其余待逐页核后定）；②9 个做精选展示；③余下合并到相邻类目，删除空货架卡。**"哪些类目空"须逐页抓取确认后才动，本轮不指定具体 9+9 名单**（不编）。每个保留类目补"价格区间 / 起订量 / 交期"三栏，**只用站上已有真实数字；站上没有的写 TODO 留空，不填猜测值**（首页只读到 4000+ clients，未见价格/MOQ/交期实数）。

---

## 自查

| 维度 | 结果 |
|---|---|
| 作者证据 | 会话名/生成时间/落盘路径如实写；AI agent 执笔，不签真人 |
| 事实不编 | 数字只用实读 4000+/15%/7 子类；9000+/10000+ 明确不用；未核项标缺口 |
| 留空项 | FAQ 落点、21 类目逐页空/非空、价格/MOQ/交期实数——均标 TODO/缺口 |
| 只改法不改站 | 未改任何站点文件、未部署、未跑分 |
| 双分 | 本轮不编分；部署前按站点流程亲核 Lighthouse/Claude SEO |

*End. Recommendations only. Awaiting Jimmy's go-ahead before any site change or deploy.*
