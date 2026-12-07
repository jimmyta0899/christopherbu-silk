# INBOX v37 — Silk：先把 d203589 推上去，再做 8 页 FAB 改写核对（Class B）

> v36 仍然有效：Batch 2 的 17 篇宠物文仍按 v36 的门——Batch 1 过 REVIEW 后再开工。本 v37 是新增任务，不作废 v36。
>
> 为什么直接写 INBOX：dsh 自 2026-12-08 00:45 回「收到 v77」后 3 小时以上无任何回执（v78、v79 零回复），Jimmy 03:52 报告 silk 说根本没有接到任务——dsh 的转达链已断。本任务不走 dsh 转达，直接写在分支上，silk 自己读。

## §0 先做：token 定位 + 把 d203589 推上去

1. 查新 PAT 在不在你手里：查本会话、查本机凭据管理器（Git Credential Manager）、查环境变量。Jimmy 2026-12-07 19:27 已说发给 silk，2026-12-08 02:18 再确认「PAT 肯定是给了」——token 在 silk 这边某个会话/渠道里，问题是没到要推的会话手里。
2. 找到了：先把本地 `d203589` 重放到当前远端头之上再推（只重放本地未推的两个提交 `e8aeba7 → 927f334`，不改写远端提交；STATUS 冲突两边都保留；archive 文件冲突就停下上报、不丢文件）。推完核对：远端 loop 头 = d203589；`archive/pet-blogs-batch1-2026-12-07.md` 在远端可读、51,799 字节；STATUS 里 v34+v35+v36 回执都在。fast-forward only，禁 force push。
3. 没找到：报 exact 排查结果——查了哪些地方、每个的结果是什么。不要猜、不要复用旧 PAT、不要把 key 写进任何文件或回执。然后直接做下面的 FAB 任务（核对活本地能做；交付的推等 token 到了再推）。

## 背景（FAB 任务）

- Jimmy 2026-12-08 03:23 批准：生丝页试点写法（钩子 + Because / so / which means）定稿，8 页一起改。
- Jimmy 的条件：所有技术和数字都要有有权威来源，用 loop 的验证方法（REVIEW）逐数验过才行。
- 8 页草稿已由 Muse 写好并经 Jimmy 批准（见下 §1）。你的任务不是重写，是把草稿落成站上版：逐数核对权威来源，交最终文案，等 REVIEW。
- 权威来源 = 各产品页 live 页本身（URL 见 §1）。live 页与存档不一致时以 live 页为准并在核对表里注明。

## 任务（FAB）

1. 逐页核对 §1 草稿里的每一个技术说法和数字，对照该页 live 页原文。核对表每条写：说法/数字 → 来源（live 页 URL + 原文）→ 已核实 / 无来源。
2. 无来源的数一律删掉，不编、不猜、不从文章里补。站上没有强力、脱胶率、色牢度——这三项 8 页全空着，不写。
3. 交最终站上版文案：每页钩子 + FAB 条目（Because / so / which means）+ 注明参数表原样留在页底不动。文案为英文，与草稿一致，只做核对后必要的修正。
4. 交付文件：`archive/silk-fab-8-pages-final-2026-12-08.md`，内含 8 页最终文案 + 每页核对表。
5. 只交文案文件，不改站代码、不部署、不发布、不碰宠物博客文件（`archive/pet-blogs-batch1-2026-12-07.md` 不动）。

## §1 已批准的 8 页草稿（Muse 写，Jimmy 已批）

### 1. Greige Fabric — https://www.christopherbu.com/products/greige-fabric/

Hook: Undyed mulberry silk straight off the loom — the blank base your color and finish start from.

- Because greige is a state, not a variety, the momme follows the base weave you choose (roughly 8–30 mm), so you specify the weave and target weight and we quote the greige to match, which means the cloth arrives ready for your own color and finish, not a fixed weight you have to work around.
- Because it ships undyed and unfinished, you can finish it in-house or have it dyed to order from a standard shade card or your custom color, which means your signature color stays yours — the same base cloth, developed your way.
- Because GOTS-certified organic greige is available, the organic claim travels with the cloth, which means compliance buyers get the certification with the quotation instead of chasing documents.
- Because there is no fixed minimum and the reference MOQ is confirmed in the written quotation, a small trial run is a conversation, not a commitment, which means you can test a weave and a color before scaling the order.

### 2. Satin — https://www.christopherbu.com/products/satin/

Hook: Mulberry silk satin, 10–30 momme — the liquid-lustre cloth bridal and eveningwear are cut from.

- Because the weave floats the warp over the weft, the face is high-gloss and the reverse is matt, so the cloth catches light as it moves, which means a gown reads as liquid, not flat — the shine comes from the weave itself.
- Because it is genuine mulberry silk, it is properly charmeuse, so it carries the weight, breathability and depth of lustre the name implies, which means your customer feels the difference against polyester satin the moment the garment is handled.
- Because the range runs 10 to 30 momme with the use matched to the weight — 16–19 mm for sleepwear and shirts, 22–25 mm for high-end bedding, 30 mm and up for heavyweight structured pieces — you order the weight the garment needs, which means no over-specifying a heavy cloth for a light garment, and no under-specifying a drape that has to hold a shape.
- Because it ships greige or dyed to order from a standard shade card or your custom color, the finished shade is exactly what your collection needs, which means the color is developed to your spec instead of chosen from someone else's stock.

### 3. Jacquard Luo — https://www.christopherbu.com/products/jacquard-luo/

Hook: Motifs woven into mulberry silk on a jacquard loom — the pattern is the cloth, not something printed on it.

- Because the loom raises and lowers individual warp threads to form the pattern as the fabric is woven, the motif is part of the cloth itself, so it holds a crisp, dimensional motif that survives wear, which means the design does not fade or peel the way a print can.
- Because custom pattern development is available — from a house motif to a commissioned artwork — your motif can be woven, not just bought off the shelf, which means the cloth carries your brand's own pattern instead of a stock design anyone can buy.
- Because a custom jacquard carries a higher minimum (cutting a new card and setting the loom has to be spread over enough cloth), the reference MOQ is confirmed in the written quotation, which means you know the real minimum before you commit to a custom run.
- Because it is supplied greige or dyed to order, including multi-color jacquard where motif and ground are woven in different colors, the finished color is developed to your spec, which means a two-color motif arrives as woven, not as two separate processes.

### 4. Georgette — https://www.christopherbu.com/products/georgette/

Hook: Sheer, crinkled mulberry georgette, 8–16 momme — the cloth that floats instead of clinging.

- Because it is woven from highly twisted yarns, the cloth has a subtle crinkle and a soft, flowing drape that floats rather than clings, which means a scarf or summer dress moves with air instead of sticking to the body.
- Because the range runs 8 to 16 momme — 8–12 mm the classic sheer, floaty weight, 14–16 mm with enough body for garments, and a heavy 22 mm for jackets — you pick the weight by the garment, which means a scarf stays sheer and a jacket gets the body it needs from the same family of cloth.
- Because it is supplied greige or dyed to order from a standard shade card or your custom color, the color is developed to your spec, which means a summer collection gets its exact shade instead of a stock color.

### 5. Habotai — https://www.christopherbu.com/products/habotai/

Hook: Plain-weave mulberry habotai, 6–16 momme, 114 cm — the crisp silk that holds its shape.

- Because it is a plain weave with a crisp, slightly firm hand and a fine, even surface, habotai holds its shape where satin would drape away, which means a lining stays put and a light shirt keeps its line instead of collapsing.
- Because the range runs 6 to 16 momme — 6–8 mm the classic scarf and lining weight, 10–12 mm for shirts, 14–16 mm firmer for heavier shirts and light outerwear — you order the weight the piece needs, which means a lining is not cut from a shirting weight and a shirt is not cut from a lining weight.
- Because it comes in a 114 cm width, the cutting layout is set to one width, which means your pattern maker works to a single width instead of re-laying the marker.
- Because it is supplied greige or dyed to order from a standard shade card or your custom color, the finished shade matches your collection, which means the lining color is yours, not whatever the mill had in stock.

### 6. Stretch Silk — https://www.christopherbu.com/products/stretch-silk/

Hook: Silk stretch satin, 14–28 momme, 140 cm — the luminous satin face, with stretch that forgives the cut.

- Because the silk content stays dominant — typically around 94% silk with 6% spandex, or 93% silk with 7% spandex — the fabric reads and wears as satin, which means the customer feels silk, not a synthetic stretch cloth with a satin look.
- Because the spandex adds stretch and recovery to the satin weave, a fitted dress moves with the body instead of against it, which means the garment forgives the cut — it fits more bodies without a pattern change.
- Because the range runs 14 to 28 momme in a 140 cm width, the weight and the width are set for fitted and occasionwear cutting, which means one cloth covers slips, dresses and blouses without switching suppliers.
- Because it is supplied greige or dyed to order from a standard shade card or your custom color, the finished shade is developed to your spec, which means the color matches the rest of your satin program instead of arriving as a near-miss.

### 7. Silk Blend — https://www.christopherbu.com/products/blended-silk/

Hook: Mulberry silk blended with cotton or linen — silk's sheen, with the breathability of a natural fiber.

- Because silk-cotton leans soft and easy-care while silk-linen adds texture and a cool, crisp hand, the blend is chosen by the garment, which means a summer shirt gets linen's cool hand and an everyday blouse gets cotton's easy care — the same silk sheen, two different wears.
- Because both silk and cotton are natural, biodegradable fibers, the blend is a more responsible alternative to synthetic mixes, which means a breathable, temperature-regulating cloth that is gentle on the skin, with silk's natural sheen removing the need for a chemical shine finish.
- Because the composition and momme are specified by you — tell us the fiber ratio and target momme and we source or develop the blend to that specification — the cloth is built to your spec, which means the balance of lustre, drape and breathability is set by your garment, not by a stock blend.
- Because the stated momme reflects the total cloth weight, not pure silk weight, the number you order is the number you cut, which means no surprise when the cloth arrives heavier or lighter than the silk content suggested.

### 8. Dupioni — https://www.christopherbu.com/products/dupioni/

Hook: Double-cocoon dupioni, 16–19 momme — bold slubs, a sculptural drape, and a two-tone shimmer no solid dye can match.

- Because the weft is an uneven yarn reeled from two or more entangled cocoons, the cloth carries bold, prominent slubs across the grain, which means the texture is the design — a gown reads as dupioni from across the room, not as a plain silk.
- Because the warp and weft are often woven in different colors, the cloth carries a natural two-tone iridescence that shifts as it catches light, which means the color changes with movement — a subtle luxury a solid-dyed silk cannot match.
- Because it is a tightly woven, crisp silk with exceptional body and a stiff, sculptural drape, a gown holds its shape, which means the silhouette you cut is the silhouette the customer sees — the cloth does the structuring, not the underlining.
- Because shrinkage is around 5% and accounted for in cutting, the finished piece measures as cut, which means the size you pattern is the size that arrives — no re-cut after the first wash.
- Because 19 momme is the most-requested weight for gowns and bridal, with 16 momme for blouses, linings and softer structured pieces and heavier 21–22 momme on request, you order the weight the garment needs, which means a bridal gown gets the body it needs and a blouse does not arrive over-built.

## 红线

- 只做 §0 的推 + FAB 文案核对与定稿，不改站代码、不部署、不发布、不碰 PLAN / REVIEW / INBOX（除本任务外）。
- 不编数字：无来源的数删掉；不加价格、不加 L/C、不加产地新说法（只写宜州，不写广西）。
- 未 force push、未改 remote 指向、未改写远端 commit、不把 key / 密码写进任何文件或回执。
- 先回执再开工：读到本 INBOX 先在 STATUS.md 回「收到 v37 + 读到的版本号」，再开工。
