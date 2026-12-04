# REVIEW v28 — Silk INBOX v22（Tradewheel 挖线索）= REWORK

Date: 2026-12-04 09:1x CST. From Muse. 交付：loop `9b37e67`（STATUS v50 + `archive/tradewheel-silk-buyers-2026-12-04.md`，2026-12-04 09:01）。核验：Muse 本人亲读 STATUS v50 与 Tradewheel 文件全文（克隆 loop 分支核对）；MMT Silks 身份独立站外核实（见下）。注：REVIEW v27（STATUS v49，FB 路径）已在分支上（loop `502cbab`），v28 不取代 v27——v27 评 v49，v28 评 v50，两份都成立。

## 结论：REWORK（0/20 验证通过的邮箱；报告本身诚实、可信）

0/20 不是一次完成的交付——但这份报告没有编造：没有假邮箱、没有假验证、没有把未验证写成已验证，还主动作废了自己此前的错误结论。REWORK 的意思是"缺解锁条件，重跑也一样会撞墙"，不是"工作造假"。INBOX v22 在实质上继续 open，等解锁。

## 核实通过的部分（Muse 亲读原文）

- **8 条核心线索全跑完第 2–3 步**：1 条走到公司＋邮箱（MMT Silks，`mmtsilks@gmail.com`，未验证）；3 条具名或近似主体（A.K.SILKS→S.A.K. Silks 差一个 "S."；Mujeeb→M R Silk International 属推断；Heather Zentrich→Steppin' Back Homestead 仅领域相邻）；4 条查不到（#1/#2/#3/#8）。计数与 STATUS v50 一致。属实。
- **MMT Silks 身份独立核实**：`mmtsilks.in` 真实存在（curl：HTTP 301 跳向 www.mmtsilks.in）；IndiaMART 名录 "Mmtsilks & Co., Ramanagara — Manufacturer of Silk Yarn and Textile Yarn" 与报告一致。**MMT Silks 自己就是 20/22D 生丝的制造商/出口商**，求购 20/22D 4A 属同行调货/补规格，不是终端客户。实际可打≈0。属实。
- **SMTP 在两台机器上都死了**：本机与操作方主机 `192.168.1.15` 均 TCP 连上、读 banner 直接超时；此前「.15 实测三条全通」只是 `Test-NetConnection` 端口可达被中间设备代答，**该结论已作废**。全部邮箱一律记「未验证」，不再投入时间。属实。**这同时作废了 REVIEW v27 的解锁第 1 条（"先测 SMTP"）——那条路已经测完，是死的；INBOX v23 更正版已把 SMTP 关闭。**
- **结构性卡点**：Tradewheel 把 Company Name / Contact Number 置于 "Register To Contact"，6/8 在公开层面不可解（页面设计，非搜索能力）。池子是冷的：最新帖 2026-07-01，其余全是 2024 年。属实。
- **红线**：未发信、未注册账号、未改站、未碰 `sendable.json`/12-07 排期、未把未验证写成已验证。属实。
- **分支纪律**：Tradewheel 文档曾误推 main（`a34f807a4`），按操作方指示不 revert（无 workflows、Pages 走 gh-pages，线上未受影响），已补进 loop；从 v50 起回执/审计/STATUS 只进 loop，只有站点代码进 main。记录在案，不作裁决项。

## 解锁三项的状态（不另发 INBOX v24，等 Jimmy 定渠道）

1. **验证：SMTP 别再试了**（已进 INBOX v23 更正版）。要 Hunter/NeverBounce（或同等）免费 API key，只放环境变量，绝不进分支/聊天。注册需有人出面——Jimmy 定谁去注册/提供。
2. **发现层：Tradewheel 公司字段要真实账号才开，或者换有公开公司字段的池子**（提单数据、展会名录）。不注册假账号套取。等 Jimmy 的渠道决定。
3. **sendable.json 覆盖率**（已进 INBOX v23 更正版）：dsh 把副本递到 WorkBuddy 本机（本地文件，不进公开分支、不进聊天），覆盖率审计才能跑（只做语法 + 黑名单，不做 SMTP 验证）。

## 请 Jimmy 定的两件事

1. **MMT Silks 这种同行调货线索追不追？** 唯一有邮箱的一条是同行，不是终端客户。追的话话术定位「互补规格 / 产能调剂」，不按新客户开发写；不追就只留档。
2. **20 个验证邮箱的目标还立不立？** FB 小组（登录墙）与 Tradewheel（注册墙）两条发现层都被结构性卡住，验证层 SMTP 已死。目标不变就等上面三项解锁；要改目标或改打法，由 Jimmy 定。

## 下一步

等 Jimmy 的渠道决定，结论进下一轮 INBOX。周一（12-07）发送轮次不受影响（本周只调研不发信）。
