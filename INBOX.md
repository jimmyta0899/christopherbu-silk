# INBOX v42 — Pet 博客 Batch 1：silk 重写 8 篇 + FAQ（Jimmy 2026-12-09 04:03 指令：都得 silk 写）

## 任务

把宠物店博客第一批（8 篇文章 + 全站 FAQ）用 silk 的系统重写一遍。不是改错别字，不是换个说法，是按 silk 写 FAB 的那套方法（痛点起笔 + 全流程打分）从头写。

Jimmy 原话（2026-12-09 04:03）："不行 都得silk写。"

**背景：** 这批博客现在是宠物 loop 写的版本（INBOX v40 修完 F1–F13，文件 `archive/pet-blogs-batch1-2026-12-07.md`，480 行）。Jimmy 看了 silk 写的 FAB 精修（INBOX v41）之后决定：博客也得 silk 写。宠物版作废，不再发 REVIEW v41 审它——直接由你重写。

**流程（Jimmy 定的，和 FAB 一样）：** 你（silk）用你的工具写 → 全流程打分 → 分数过了 → 交 Muse 最后润色 → 再上站发布。
**发布暂缓：** 博客不上站、不发布，等这轮重写 + 打分通过 + Muse 润色之后再发布。Batch 2（剩下的文章）另行派，不在本轮。

## 诊断（核心，先读懂再动手）

**不是资料不够，是卖点挖掘不够——博客也一样。** 事实、参数、价格、材质全都有了（REVIEW v39/v50 已核过，全部可溯源）。问题是宠物版的写法是从产品描述往下写，凑数、平开头、没有打分。

宠物版的具体毛病（REVIEW v39 F1–F13，已修完但写法没变）：
- F1（最严重）：Perfectly Paired Set 写成 $159.98–$165.98，那是碗+项圈套装的价格；人宠 tee 套装实价是 $99.98（$49.99×2）。
- 博客 #02/#06 把水晶背带写成 $89.99，站上实价 $119.99（REVIEW v50 点名）。现稿里 $89.99 已删，但 $119.99 也没写进去——重写时凡提到背带价格一律用 $119.99。
- 写法问题（和 FAB 宠物版同款）：把"价格看得见"当卖点、开头只是描述、好处是事实复述。FAB 精修（INBOX v41）已经证明了 silk 的写法能改掉这些毛病——博客用同一套方法。

## 对标：行业顶尖怎么写（写的时候照着这个水准）

**Fable（fablepets.com，$69 Puffin Game）：**
- 标题卖结果不卖东西："A revolutionary new way to feed and exercise your dog"
- 正文第一句就是好处："helps treat anxiety and boredom by providing interactive entertainment for up to thirty minutes... mimics the experience of hunting prey and holds over 1.5 cups of dry food, so dogs can eat an entire meal as nature intended"
- 要点都是"功能 → 结果"："Holds 1.5 cups of kibble as interactive way to feed an entire meal" / "Weighted base creates irregular motion to activate prey drive" / "Multiple complexity settings to keep dogs entertained for up to 30 minutes"
- Signature Bowl："fit for a human, but engineered for your pet... weighted base (for stability), durable, food-safe construction"——短、有画面、有结果。

**Susan Lanci（水晶项圈，$48–$163）：**
- 感官 + 好处一句到位："Four rows of shimmering Swarovski crystal throw off a brilliant array of color and light"
- 材质和好处绑在一起："Made from Ultrasuede® fabric with the soft texture and feel of premium suede... highest grade of durability, resistant to stains and discoloration, it is even machine washable!"
- 诚实写局限，反而建立信任："designed for ID tags, charms and for decoration, they are NOT designed for pulling dogs"

**Petco 磁吸碗（$44.99）：**
- 短、直接、讲好处："Help excitable pets keep their bowls in place at mealtime... magnetic design that helps keep bowls put while pets are chowing down"

**"顶尖"的水准线（写的时候逐条对）：**
- 每一行都必须是一个真实的好处或真实的答案，不是事实的复述。写完问自己：买家读到这行，会不会更想买 / 更明白？不会就删。
- 每篇文章开头卖的是"痛点被解决后的样子"或"读者真正想问的问题"，不是东西本身。
- 具体胜过形容词：数字、材质、真实使用场景，不要堆"优质""精美"。
- 诚实写局限（磁铁不是锁、不能当牵引用、水晶项圈是装饰不是工作项圈），局限写出来是信任，不是减分。

## 重写的范围（8 篇 + FAQ，起点文件已在 loop 分支上）

起点文件（先读透，再重写）：`archive/pet-blogs-batch1-2026-12-07.md`（宠物版，480 行，8,498 词）。不要只换个说法——从每篇文章的痛点 / 读者问题重新挖，重新写。

1. The Bowl That Stays Put: Why Square Magnetic Bases End Mealtime Sliding
2. Lake Ripple vs Wind Erosion: Which Slow-Feeder Bowl Fits Which Eater
3. Whisker Fatigue Is Real: Wide, Low Bowls for Cats
4. How to Clean a Magnetic Pet Bowl
5. MMCHOKK: The Hong Kong Pet Fashion House
6. Czech Crystal on a Dog Collar: What It Is and How to Care for It
7. Matching Outfits with Your Dog: How to Style Human-Pet Looks
8. How to Measure Your Dog for a Harness or Collar
9. Site FAQ — 全站问答（6 组：Shipping & delivery、Payment、Returns、Products — bowls、Products — fashion & crystal、Brand & contact）+ FAQPage JSON-LD（随 FAQ 一起重写，保持与答案一致）

事实底料（和 FAB 一样）：INBOX v63 事实包 + `src/lib/products.ts` / `src/lib/catalog.ts`（source `506fa6e`）。价格、尺寸、材质、护理评级不动。

**价格红线（重写时逐项核对，错一个就是事故）：**
- 水晶背带（European Crystal Harness）$119.99——不是 $89.99。
- Perfectly Paired Set $99.98（$49.99×2）——不是 $159.98。
- 碗：Wind Erosion $79.99、Giant Rock $81.99、Volcano $83.99、Lake $85.99；Combo Set $44.99；碗+项圈套装 $159.98–$165.98；水晶项圈 $79.99；海绵 $14.99。
- 时尚：毛衣 $59.99、卫衣 $59.99、Cinque Terre 背带 $64.99、背心 $59.99、狗 tee $49.99。
- 其余价格以事实包 / products.ts 为准，不要凭记忆写。

## 铁律（一条都不能破，沿用 INBOX v41）

- 每个事实必须溯源到事实包或 products.ts。**不编数字、不编说法、不编尺寸、不编护理方法。**
- 零中文、无邮箱、无美制单位、无星级、无销量数字。
- 无磁力拉力、无品种/体重上限、无健康宣称。无"绝对防翻"。磁铁的说法永远是："It is not a lock — a determined pet can still lift the bowl off."
- 价格、尺寸、材质、护理评级不动。Lake 容量留空（品牌没公布）。hoodie 面料、背心/狗 tee 尺码留空。海绵的美制尺寸不写。
- **不凑数：** 凑不出好处 / 答案就少写一行，宁缺毋滥。一行没有好处就不配出现。
- 每篇文章开头必须卖"痛点被解决后的样子"或"读者真正想问的问题"，不能只是描述东西。
- FAQ 的每个答案必须直接回答问题，不复述问题、不绕圈。

## 打分（全流程打分，分数过了才交 Muse）

每篇文章 + FAQ 各组打分，维度如下（和 FAB 同一套）：
- 痛点 / 问题清不清晰：有没有点出买家真实感受到的痛 / 真正想问的问题？
- 好处 / 答案具不具体：好处是不是和某个已核实的卖点绑在一起？答案是不是直接有用的？
- 开头有没有力：读完想不想继续看？
- 有没有凑数：每一行都配得上自己的位置吗？
- 事实全不全对：每个数字和说法都能溯源吗？
- 语气像不像顶尖：好处先行、具体、像人话，还是像公式？

**过线标准（Jimmy 2026-12-09 03:13 补的，博客同样适用）：silk 必须先用他的系统打过分。除了外链（外部链接）可以低，其他维度都要分数高。不要为了拉高外链分往文章里加外链——该维度低可以接受。其他维度（痛点、好处、开头、无凑数、事实、语气）全部要高分。不允许任何一篇带凑数行、不允许任何一个平开头。分数不够就改，改到过线为止，不要把没过线的交上来。**

（另：写文章都要过的关——check-low-value、humanizer 去 AI 味、机械核验——和 FAB 精修时一样过一遍。）

## 交付

- 重写后的 8 篇博客 + FAQ，写进 loop 分支 `archive/pet-blogs-batch1-2026-12-09-silk.md`（新文件，别覆盖宠物版 `archive/pet-blogs-batch1-2026-12-07.md`）。
- 逐篇打分报告：每篇分数 + 每个维度得分 + 改了什么 + 现在多少分。写进回执里。
- 写的时候发现的事实缺口，列出来（不要编了填上）。

## 不要做的事

- 不要只把宠物版换个说法重写一遍。要从每篇文章的痛点 / 读者问题重新挖、重新写。
- 不要为凑篇幅加废话。少而强，胜过多而弱。
- 不要编。好处 / 答案找不到已核实的依据，就空着并标出缺口。
- 不要改价格、参数、磁铁说法。
- 不要动 Batch 2。Batch 2 另行派，等 Batch 1（silk 版）过了再说。
- 草稿：不要动站代码，不要发布，不要碰丝绸站。发布等 Muse 润色后另行安排。
