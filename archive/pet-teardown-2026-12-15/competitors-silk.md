# 宠物 5 家竞品拆解 — silk WorkBuddy（2026-12-15）

**作者证据**：WorkBuddy GUI 会话内 AI agent（silk WorkBuddy），账号界面显示 川沐Jimmy；生成时间 2026-12-15 20:3x CST；原文落盘 `archive/pet-teardown-2026-12-15/`（本文件 + raw-pages.json）。按 Jimmy 18:12 裁决签「该会话 AI agent 执笔 + 会话名/时间/落盘路径」，不签真人手写。
**任务**：v130（20:32 正式例外派单）。逐家裸 URL、H1–H3 骨架与顺序逻辑、开头前一百字拆解、证据挂哪节离结论几段、与宠物站对照只挑三条改法。学摆法不抄句子，抓不到标缺失不编。**只拆解清单，不改站。**

---

## 1. Outward Hound — Fun Feeder Slo Bowl（慢食碗）
- 来源 URL（裸）：https://outwardhound.com/fun-feeder-slo-bowl-slow-feeder-dog-bowl/
- 抓取：curl 亲核 200，559,388 B（raw-pages.json）
- **H1–H3 骨架（顺序）**：H1 `Fun Feeder Slo Bowl, Slow Feeder Dog Bowl` → H2 `Product Specifications` → H2 `Video Library` → H2 `Similar Products` → H3 具体相似品名（Fun Feeder Stainless Steel / Gray Large / Cat Slow Feeder…）。导航 H2 "Shop Products / Shop Brands" 在前（站点壳，非正文结构）。
- **开头前 100 字类型**：**问题钩子 + 自嘲式破题 + 立即给解法**。原文："Why do dogs feel like eating is a race? We're not sure, but we solved the problem anyway. With meal-lengthening ridges, deep grooves, and challenging mazes, Outward Hound Fun Feeder Slo Bowls keep pup…" 问句开场不讲参数，第二句就给 solved 与三类结构词（ridges/grooves/mazes）。
- **证据摆放**：产品机制（ridges/grooves/mazes）在开头第 2 句，离结论最近；规格表在 `Product Specifications` H2，属中段可查证据；视频在 `Video Library`，相似品在末段。证据=先结论后查表，不是先堆数据。
- **三条改法（对照宠物站）**：①开头从第 1 句就用"买家的真实困扰问句+我们解决了"替代参数罗列；②机制名（3 个具体结构词）放在开头第 2 句，别埋进规格表；③规格/视频/相似品分三个 H2 依序后置，让证据离结论由近到远。

## 2. YETI — Boomer 8 狗碗
- 来源 URL（裸）：https://www.yeti.com/dogs/dog-bowls/boomer-dog-bowl-8.html
- 抓取：**HTTP 正文 5,645 B（反爬壳，0 个 H 标签）**；改用真实 Chrome 浏览器（browser 2）亲核，页面标题 `YETI Boomer 8 Large Dog Bowl`，DOM 读到 FAQ 三问按钮 `Can I put it in the dishwasher?` / `Is it food safe?` / `Is the dog bowl BPA-free?`。
- **H1–H3 骨架**：H1 `YETI Boomer 8 Large Dog Bowl`（浏览器亲核）。更深的 H2/H4 层级（如 `measurements & specs` / `PEOPLE ARE ASKING`）来自 dsh 作废稿的二手记录，**非我浏览器亲核完整树**，标为"二手参考，未独立复核 H 层级全文"，不冒充亲核。
- **开头前 100 字**：**缺口**——反爬壳未拿到正文首段原文，浏览器 DOM 快照只有产品名与 FAQ 问题，未取到开头百字。标缺失，不编。
- **证据摆放**：FAQ 三问（洗碗机/食品安全/BPA）在页面后段，以"买家顾虑问答"形式挂证据；`Compare Size` 按钮在中段。二手记录称规格在 `measurements & specs` H2、FAQ 在 `PEOPLE ARE ASKING` H2，未独立复核。
- **三条改法（对照宠物站）**：①把买家最怕的三件事（能否进洗碗机/是否食品级/是否含 BPA）做成 FAQ 问答块，别只在规格表里写材质；②FAQ 问句用买家口吻，不用"材质说明"这种标题；③H1 只放产品名+关键规格（如 Boomer 8），不塞营销句。
- **抓取局限如实报**：HTTP 层反爬、浏览器层 FAQ 亲核但 H 树与开头百字未全取；不编、不照抄 dsh 稿。

## 3. Fable — Ceramic Bowl（陶瓷碗）
- 来源 URL（裸）：https://fablepets.com/products/bowl
- 抓取：curl 亲核 200，379,582 B（raw-pages.json）
- **H1–H3 骨架**：H1 `Bowl` → H2 `Frequently asked questions`。正文结构极简，无 H3（抓取窗口内）。
- **开头前 100 字类型**：**极简定位句 + 社交证明紧跟**。原文："Bowl. 4.7 Rated 4.7 out of 5 stars 83 Reviews … Our minimalist two-textured ceramic bowl fits seamlessly in any home and serves as the perfect vessel for your pet's food and water." 产品名后立刻 4.7 分/83 评论，再一句功能定位。
- **证据摆放**：评分/评论数紧跟 H1（离结论最近）；材质与护理（Ceramic / dishwasher top rack / made in China designed in USA）以无标题字段列在中段；FAQ 在末尾 H2。
- **三条改法（对照宠物站）**：①H1 后第一行就放评分+评论数（真实有则放，无则留空不编）；②一句"极简双纹理陶瓷碗适配任何家居"式定位句讲清场景，不堆参数；③材质/护理用简短字段列，FAQ 收尾。

## 4. Silwy — Magnetic porcelain feeding bowls including mat（磁吸陶瓷碗套装）
- 来源 URL（裸）：https://silwy.de/en/products/porcelain-food-bowl-set
- 抓取：curl 亲核 200，681,702 B（raw-pages.json）
- **H1–H3 骨架（顺序）**：H1 `Magnetic porcelain feeding bowls including mat` → H2 `How the system works` → H2 `Customer Reviews` → H2 `Frequently Asked Questions` → H2 `You Might Also Like This` → H2 社群模块。
- **开头前 100 字类型**：**促销横幅先入 + 卖点清单**。原文开头："🎄 XMAS DEAL: 30% OFF EVERYTHING … 🚀 Order with free shipping* … ♻️ 30 days return policy …" 促销/免运/退货三连在前，产品名与结构在后（抓取序）。
- **证据摆放**：`How the system works` H2 紧跟产品名，把"磁吸系统怎么运作"作为首要证据；评价与 FAQ 依次后置；促销信息压最前。
- **三条改法（对照宠物站）**：①产品名第一句就说清"套装含什么"（碗+垫），别只写单品名；②紧接一个 `How it works` 式 H2 讲机制，让证据紧跟主张；③评价与 FAQ 分节后置，促销信息可放但不挤占机制说明位置。
- **局限**：促销横幅是抓取时点状态（12 月圣诞），不改站时不应照搬促销语；只学"机制节紧跟产品名"的摆法。

## 5. Petco — EveryYay 磁吸餐垫碗套装（磁吸碗）
- 来源 URL（裸）：https://www.petco.com/shop/en/petcostore/o/best-dog-bowls （Petco 官网狗碗导购页）；磁吸碗本体详情见 Amazon 公开页 https://www.amazon.com/EveryYay-Blue-Ombre-Bowl-Cups/dp/B0BKR13JJR
- 抓取：**Petco 官网 curl 亲核返回错误页**（5,881 B，H1 `Whoops! We can't find what you're looking for right now`），非真实导购页内容。Amazon 页本轮未独立抓取。
- **H1–H3 骨架**：**缺口**——官网错误页无有效骨架；Amazon 详情未独立抓取。dsh 作废稿记录（二手、未亲核）：Amazon `H1 EveryYay by Petco Blue Ombre Dog Bowl Set 4 Cups Pack of 3`；Petco 导购页 `H1 Best Dog Bowls of 2025 | Petco` → `H2 What to look for in dog bowls` → `H3` 产品名/FAQ → `H3 Related Pages`。标二手，不冒充亲核。
- **开头前 100 字**：**缺口**——官网错误页无有效正文；不编。
- **证据摆放**：二手记录称导购页证据在 `What to look for in dog bowls` H2，FAQ 以 H3 问句挂末尾；未独立复核。
- **三条改法（对照宠物站）**：①Petco 官网独立页抓不到，改用 Amazon 公开页取证，并在清单标明"二手来源"；②导购型页面用 `What to look for` 式 H2 先给选购框架，再列产品，不堆 SKU；③磁吸碗定位成"防脏乱的生活便利"而非技术参数（二手记录里的摆法），学角度不抄句子。
- **抓取局限如实报**：官网错误页 + Amazon 未抓，本家 H 骨架/开头百字/证据位置均为缺口或二手，不编造亲核结果。

---

## 与宠物站对照：跨 5 家共性摆法（只挑三条）
1. **H1 后紧接社会证明或定位句**（Fable 评分、Outward Hound 问题钩子、Silwy 套装名），不先堆规格。
2. **机制/选购框架做成紧跟 H1 的 H2**（Silwy `How the system works`、YETI FAQ 问答、Petco 二手 `What to look for`），让证据离主张近。
3. **FAQ 与评价分节后置**（Fable/Silwy/YETI 都有 FAQ H2），问句用买家口吻，不写成规格说明。

## 未做/留空（不编）
- YETI 开头百字与完整 H 树、Petco 官网有效正文与 Amazon 详情：缺口，已标；需可用抓取通道后补。
- 作废版 `data/pet-competitors-v225/competitors.md` 未覆盖、未引用其句子，仅核对其结构事实作二手参考并标明。
- 未改站、未部署、未 force push、未写 token、未登录、未 reload WorkBuddy 页。

*End. Teardown list only.*
