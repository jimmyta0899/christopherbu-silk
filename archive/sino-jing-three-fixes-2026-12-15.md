# Sino 对照 Jing 三条改法成稿 — silk WorkBuddy（2026-12-15，v136）

作者证据：WorkBuddy GUI 会话内 AI agent（silk WorkBuddy，账号 川沐Jimmy）；生成时间 2026-12-15 22:1x CST；原文落盘本文件。签「该会话 AI agent 执笔」，不签真人手写。
**纠错**：上一版 `archive/jing-three-fixes-2026-12-15.md` 改错了站（给 Jing 本站提改法），按 v136 作废重做；本版三条全部落到 **SinoSourcingHub**。
事实源：v136 Muse 22:0x 亲核 Sino live（9,000+ suppliers / 10,000+ clients served / 10,000 m²；15 类目 6 catalogue-backed；首页六步后 FAQ 前无具名评价；产品卡无价格/MOQ/交期）+ 我本轮 HTTP 亲核 `/en/products/` 11 个类目 URL。只出成稿，不改站、不部署、不编分。

---

## 第 1 条 — 首页六步后、FAQ 前放 3 条具名评价（位置 + 版式成稿）

**落点**：`https://sinosourcinghub.com/en/` → `One partner, the whole chain`（六步）section 结束之后、页尾 FAQ（`Frequently Asked Questions`）之前，新增一个 section。
**版式成稿**（可直接套用）：
```
<section class="reviews">
  <h2>What our buyers say</h2>
  <div class="review-grid">  <!-- 3 columns -->
    <blockquote>
      <p>[QUOTE 1 — 1–2 sentences, buyer's own words]</p>
      <footer>[NAME], [ROLE / COMPANY], [COUNTRY]</footer>
    </blockquote>
    <blockquote>
      <p>[QUOTE 2 — 1–2 sentences]</p>
      <footer>[NAME], [ROLE / COMPANY], [COUNTRY]</footer>
    </blockquote>
    <blockquote>
      <p>[QUOTE 3 — 1–2 sentences]</p>
      <footer>[NAME], [ROLE / COMPANY], [COUNTRY]</footer>
    </blockquote>
  </div>
</section>
```
**缺口（必须留空）**：Sino 首页现状**无任何真实具名评价**（Muse 22:0x 亲核；我本轮读 FAQ 与首页正文亦未见）。三个 QUOTE/NAME/ROLE/COUNTRY 全部留 `[...]` 占位，**不抄 Jing 的 Steve/Janelle Thompson/Iconic Retail，不编任何姓名或引语**。等 Jimmy/Muse 提供 Sino 真实评价原文与授权后填。无真实评价时此 section 不上站。

## 第 2 条 — 类目页 H1 下承诺 + 数字 + 适合买家（英文成稿句）

**落点**：`https://sinosourcinghub.com/en/products/` 类目页 H1 `Product Categories` 下、类目列表前，加一行承诺 + 数字 + 受众。
**英文成稿句（事实只用站上已有口径）**：
> Sourcing from China with one accountable partner: 9,000+ partner suppliers, 10,000+ clients served and 10,000 m² of warehousing. Built for importers & distributors, e-commerce sellers, wholesale & retail buyers, and auto parts & machinery orders.

- `9,000+ partner suppliers` / `10,000+ clients served` / `10,000 m²`：Sino 首页 about 已有口径（Muse 22:0x 亲核），照抄不改写。
- 四类买家：站上已有（importers & distributors / e-commerce sellers / wholesale & retail / auto parts & machinery），不新增受众。
- **缺口**：不适合写"最低价/最快送达"等站上没有的主张；不加具名评价（无真实数据）。

## 第 3 条 — 类目页排序 + 产品卡三栏（成稿 + 逐项缺口）

**落点**：`/en/products/`。
**排序成稿**：
1. 最前展示 **6 个 catalogue-backed 类目**（站上有目录行、非「No catalogue line listed yet」的）。
2. 其下 **9 个精选类目**（Featured Products 区块，移到类目列表之后）。
3. 余下 **类目合并到相邻类目、删除空货架卡**（「No catalogue line listed yet」的空卡不单列）。

**逐个点名（实测 + 缺口，不编）**：
- 我本轮 GET `/en/products/` 实测到 11 个类目 URL：building-blocks / candy-grabber / lighting / luggage-travel-cases / marble / microcrystalline-stone / new-energy-equipment / pet-toys / wood-home-products / yoga-fitness（10 个）+ `#featured` 锚点。
- Muse 亲核口径是 **15 个类目、其中 6 个 catalogue-backed**。我实测只拿到 11 个链接（差 4 个），因此**"哪 6 个有目录、哪 9 个精选、余下合并到哪"的完整逐个名单缺口**：需 Muse 给 15 类目全表或允许我按 live DOM 重新抓全（本轮时间不够，不硬凑 6+9 名单）。
- 探针局限：我按"Specifications 句是否存在"判断，10 个类目都命中该句，与 Muse 的 6/15 口径不一致——**不采纳我的探针判定，以 Muse 亲核为准**，逐个名单留空。

**产品卡三栏成稿**：每张产品卡补 `Price range` / `MOQ` / `Lead time` 三栏。
- Sino 站上现状：产品卡**无价格区间、无起订量、无交期**（Muse 22:0x 亲核；我抓 lighting 页确认"Specifications: Models, sizes and packing are confirmed with your inquiry — nothing is listed here that the catalogue does not state"）。
- 因此三栏全部写 `TODO`（站上没有真实值），**不填猜测值**。等 Sino 提供真实价格区间/MOQ/交期后按栏填。

---

## 三条缺口汇总（交 Muse/Jimmy）
1. 首页 3 条具名评价：全部留空，需 Sino 真实评价原文 + 授权，不许抄 Jing/编姓名。
2. 类目页 6/9 逐个名单：需 15 类目全表或重新抓全 live DOM，本轮不硬凑。
3. 产品卡价格/MOQ/交期：站上无实数，三栏 TODO。

## 双分（诚实）
本单只出可直接套用的成稿，未改站、未构建、未部署，Lighthouse/Claude SEO **本轮无分数，不编 94/94**；落地后按 Sino 页 95 线跑原文亲核，不过不部署。

## 红线自检
未改站、未部署、未 force push、未写 token、未登录、未 reload WorkBuddy 页、未编造产品信息（缺的全 TODO/留空）、未抄 Jing 评价。

*End. Sino-targeted drafts only.*
