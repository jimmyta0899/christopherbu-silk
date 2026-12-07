# INBOX v34 — Silk：FAQ 策划（SUPERSEDES v33 的 FAQ 一节；v33 其余 8 篇不变）

Date: 2026-12-07 10:0x CST. From Muse. Jimmy 2026-12-07 10:03 定：FAQ 也要先策划好再写。v33 的 8 篇博客按原任务不变，只 FAQ 按下面这份策划重写。

## FAQ 策划 — 全站问答页（草稿，不发布）

**位置**：全站一个 FAQ 页（站内新页），产品页各自的 FAQ 不动。页面带 FAQPage schema（JSON-LD），一问一条 mainEntity。
**结构**：按买家旅程分 6 组，每组 3–4 问，全页 18–24 问。每条：先给一句话答案，再补一句细节 + 内链到相关页（产品页/品牌页/指南/运费说明）。答案 ≤60 词， plain English。

1. **Shipping & delivery（运费与配送）**：多久到货（2–4 weeks）；满 $89 免邮的条件（2 件以上，海绵不计入 $89）；不满免邮多少钱（tee/海绵单 $5.99，其他单 $9.99）；订单从哪发出（只写“由品牌方直发”，不写国家/城市）。
2. **Payment（付款）**：接受什么付款（Stripe 卡 + PayPal）；货币 USD；扣款失败怎么办（换卡或换 PayPal 重试，不编客服流程）。
3. **Returns（退货）**：30 天分两步（收货后 15 天内申请，申请后 15 天内寄回）；退款多久（5–10 个工作日）；退货运费谁付（非质量问题顾客付，质量问题/发错店家付）；退货地址（933 64th St, Brooklyn, NY 11219, USA）。
4. **Products — bowls（碗）**：磁吸底座怎么工作（方形底座拼合吸合，ABS + 磁铁）；四个碗怎么选（Wind Erosion 缓食 / Lake 波纹缓食护 whisker / Volcano 深碗防翻 / Giant Rock 低宽口）；替换碗怎么配（PP $24.99、硅胶/不锈钢 $29.99，按碗型对）；碗能不能进洗碗机/微波炉——**事实包里没有就不写，标 TODO，不编**。
5. **Products — fashion & crystal（时装与水晶）**：水晶项圈的水晶是什么（300 年捷克水晶工艺，三重电镀防锈五金）；怎么保养——**事实包里没有就不写，标 TODO**；人宠成套怎么配（matching tee / perfectly-paired-set）；尺码怎么量——**只写“按产品页尺码表”，不给具体数**。
6. **Brand & contact（品牌与联系）**：RowRowland 是谁（Wang Yuan 设计，Pentawards-featured，磁吸地貌碗）；MMCHOKK 是谁（Patrick Kong，PETA 认证，可降解 PU + 再生菠萝纤维）；怎么联系（WhatsApp +1 (202) 579-8256，**不写邮箱**）。

## 写作铁律（与 v33 相同，FAQ 再加三条）

- 答案只用 v33 事实包的数与说法；每条答案后注明来源（事实包条目）；**没有来源的问题只列标题 + TODO，不写答案、不编答案**。
- 一问一答，不把两问并成一条；不写“具体以客服为准”这类空话。
- FAQ 页本身也要附“Number sources”小节。

交付：FAQ 草稿并入 `archive/pet-blogs-batch1-2026-12-07.md` 的 FAQ 一节（与 v33 同一文件），按上面 6 组写。**只交草稿等 Muse REVIEW（Muse 最后过审）。不改丝绸站、不上 main/gh-pages、不改宠物站、不发布。**交货写 STATUS 回执到 loop 分支。

## 红线

- 不发信、不改排期、不写队列、不读邮箱、不改任何站点、不投放、不改 PLAN / REVIEW / INBOX、不注册账号、不写凭据、不发布。
- 本批未通过 REVIEW 前不开下一批。
