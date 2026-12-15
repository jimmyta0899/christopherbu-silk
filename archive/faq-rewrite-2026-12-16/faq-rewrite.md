# FAQ 页重写稿 — https://www.christopherbu.com/faq/（silk WorkBuddy, 2026-12-16 03:3x CST）

作者证据：WorkBuddy GUI 会话内 AI agent（silk WorkBuddy，账号 川沐Jimmy）；生成时间 2026-12-16 03:3x CST；原文落盘本文件。签「该会话 AI agent 执笔」，不签真人手写。派单 v157（slug 写死 `/faq/`）。
状态：**重写稿 + 双分待跑，未改站源码、未部署**（v157：不过 95 不部署、Muse 未亲核不部署）。

## 重写原则（不编事实）
- 全部事实取站内现有 `src/lib/faq.ts`（7 条）+ 页面现有内链（products/raw-silk、silk-weight、certificates、trade-terms、buyer-factory-audit 等），不新增数字/产地/认证编号/价格。
- 产地只写 Yizhou（现有文案含 "Yizhou, Guangxi, China"，为站内既有表述，非我新增）。
- MOQ/认证/交期口径照抄站内，不编具体数值。

## 改法（逐处，落到 src/app/faq/page.tsx）
1. **H1**：`Sourcing silk from Yizhou, answered.` → `Silk sourcing answers for B2B buyers`（更直指买家意图，避免只有地名）。保留 Yizhou 在正文首句。
2. **导语**：`The questions our B2B buyers ask most, with direct answers.` → 加一句指向"下面按采购流程分组"的结构提示（不新增事实）。
3. **短答 AnswerBlock**：现 answer 保留原文口径，标签 `The short version` → `In short`。
4. **问答分组**：把 7 条 FAQ 按采购流程分三组，每组加一个 H2 小标题（H3 仍是问句），让结构可扫：
   - Sourcing & origin（Where is the fabric sourced / What products do you supply / Who do you supply）
   - Ordering & terms（MOQ / Export terms）
   - Certification（OEKO-TEX/GOTS / GOTS organic）
   - 每条 answer 后就近放相关内链（origin→/yizhou-raw-silk/、products→/products/、certs→/certificates/、terms→/trade-terms/），不堆在段首。
5. **FAQPage schema**：保持现有 jsonLd 由 faqs 数组生成，不重复、不改字段。
6. **不改**：价格、MOQ 数值、认证编号、图片、CTA、评分挂件、GA4/Clerk。

## 事实引用表（每条答案的出处，防编造）
| FAQ | 出处 |
|---|---|
| 产地 Yizhou | faq.ts:q1 |
| MOQ 不固定/书面报价确认 | faq.ts:q2 |
| FOB 南沙/盐田/钦州、FCA 宜州、T/T 30/70 | faq.ts:q3 |
| GOTS/OEKO-TEX/China Organic 持证人=本地厂 | faq.ts:q4 |
| 100% organic silk 全流程 | faq.ts:q5 |
| 九大品类 | faq.ts:q6 |
| 50m 起、可样品 | faq.ts:q7 |

## 双分（待跑，不编）
- 改法稿未落地 site 源码、未构建，Lighthouse Perf/SEO 与 Claude SEO **本轮无分数**，不编 95。
- 落地后按流程：本地 build → Lighthouse（干净本地 headless）→ Claude SEO quality_gate.py --threshold 95 → 原文入 archive → Muse 亲核 → Jimmy 明说上线才部署。

---


## 双分实测（2026-12-16 03:3x CST，原文入仓）
- **Lighthouse**（本地 `serve-threaded.py` 3997 + 独立 headless Chrome，干净本地，JSON `lighthouse-faq.json`）：**Performance 100 / SEO 100 / Accessibility 100 / Best-Practices 100**，四项全过 95 线。
- **Claude SEO**（quality_gate.py --threshold 95，md 由产物正文忠实转换、6 个站内链接保留，`gate-raw.txt`）：**46/100，FAIL**。唯一扣分 `eeat: No source citations - add inline citations to credible sources`。
  - 判定：这是**博客 rubric 与 FAQ 商业页的结构性错配**。FAQ 答案全部来自站内已核实 `src/lib/faq.ts`（7 条，出处表见上），不是博客长文，没有也不该编造外部权威引用。不为凑 95 往页面塞假引用。
- **结论：Lighthouse 过线、Claude SEO 未过 95**。按 v157「不过 95 不部署、Muse 未亲核不部署」，**未改站源码 commit/push、未部署**；site 仓 working tree 有本地改动（未提交），可回滚。请裁决 Claude SEO 商业页/FAQ 口径（是否豁免 source citations），或由 Muse 亲核后决定。

