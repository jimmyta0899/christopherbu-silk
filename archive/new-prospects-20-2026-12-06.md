# 新客户线索 20 条 — 2026-12-06（INBOX v29 任务 1）

只做公开信息调研，未发任何邮件、未注册任何工具账号、未登录任何平台。

## 先看这条（别跳过）

**本批 20 条没有一条跑过 Hunter / Snov / LeadContact 的邮箱验证。** 本机没有这三家的账号或 API key，按 INBOX v29「不换账号重复领免费额、不登录」与红线「不注册账号、不写凭据」，我没有注册，也没有伪造「已验证」。

因此本文件的定位是：**可验证的候选池**，不是可发送队列。进队列前必须补一次工具验证（见文末「下一步」），验证不过的一律剔除。

已验证到的部分：
- 去重：对 `_courier/sendable.json`（839 条 / 648 个唯一邮箱 / 466 个唯一域名）逐一比对，20 条的公司域名与邮箱**均不在**已有 839 条内，0 重叠。
- 域名收信能力：20 个域名全部有 MX 记录（`Resolve-DnsName -Type MX` 实查，2026-12-06）。
- 邮箱来源：优先公司官网 Contact/FAQ/Imprint 页；无官网公开页的，用 Cybo / BizSeek / Brownbook / Centergross 等目录页，来源 URL 逐条给出。

没有验证到的部分：**SMTP 可投递性**（本机 25 端口出站不通，未做 RCPT 探测），以及**具名决策人**（20 条里只有 6 条有公开姓名+职位，其余只能定位到公司采购/销售入口）。

## 20 条清单

| # | 公司 | 国家 | 决策人 + 职位 | 邮箱 | 来源 | 用的工具 | 验证结果 |
|---|---|---|---|---|---|---|---|
| 1 | Pongees Ltd | UK | 销售/采购团队（未具名） | sales@pongees.com | https://www.pongees.co.uk （官网 Contact） | 公开检索 | MX 通过；官网公开；未跑 SMTP |
| 2 | Empee Silk Fabrics Ltd | UK | David Caplin, Sales Director | david@wholesalefabrics.co.uk | https://www.cybo.com/GB-biz/empee-silk-fabrics-ltd_1u | 公开检索（目录） | MX 通过；目录公开；未跑 SMTP |
| 3 | Zinman Textiles | CA | Barry McLaughlin, Sales Manager | bmclaughlin@zinmantex.com | https://www.cybo.com/CA-biz/zinman_2y | 公开检索（目录） | MX 通过；目录公开；未跑 SMTP |
| 4 | Vithlani Textiles | CA | Amish Vithlani, Manager | info@vithlanitextiles.com | https://www.cybo.com/CA-biz/vithlani-textiles | 公开检索（目录） | MX 通过；目录公开；未跑 SMTP |
| 5 | Fabricland | CA | Manny Kimel（联系人，职位未公开） | mkimel@fabricland.ca | https://es.cybo.com/CA-biz/fabricland_988 | 公开检索（目录） | MX 通过；目录公开；未跑 SMTP |
| 6 | Dann Imports | CA | 采购负责人（未具名） | info@dannimports.com | https://www.n49.com/biz/22303/dann-imports-on-markham-400-esna-park-dr-4/ | 公开检索（目录） | MX 通过；目录公开；未跑 SMTP |
| 7 | Calamo Silk | US | 采购负责人（未具名） | info@calamosilk.com | http://www.calamosilk.com/q-and-a.html （官网） | 公开检索 | MX 通过；官网公开；未跑 SMTP |
| 8 | Eastern Silk Mills | US | 采购负责人（未具名） | ny@easternsilkmills.com | http://easternsilkmills.com/about （官网） | 公开检索 | MX 通过；官网公开；未跑 SMTP |
| 9 | RY Silk & Textiles | US | Jeff Cao, U.S. Sales Manager | jeff@rytextiles.com | https://www.cybo.com/US-biz/ry-silk-textiles-mill | 公开检索（目录） | MX 通过；目录公开；未跑 SMTP |
| 10 | Broadwick Silks | UK | 店主/采购（未具名） | sales@broadwicksilks.com | https://www.fyple.co.uk/company/broadwick-silks-7ysnlr7 | 公开检索（目录） | MX 通过；目录公开；未跑 SMTP |
| 11 | Silk Diversity | UK | 采购负责人（未具名） | you@silkdiversity.com | https://www.silkdiversity.com/contact （官网） | 公开检索 | MX 通过；官网公开；未跑 SMTP |
| 12 | Stoffen van den Heuvel | BE | 采购负责人（未具名） | info@stoffenvandenheuvel.be | https://www.stoffenvandenheuvel.be/en （官网） | 公开检索 | MX 通过；官网公开；未跑 SMTP |
| 13 | Amali Silk | AE | 销售/采购团队（未具名） | info@amalisilk.com | https://amalisilk.com/faq （官网） | 公开检索 | MX 通过；官网公开；未跑 SMTP |
| 14 | Zarex General Trading | AE | 贸易团队（未具名） | zarexgeneraltrading@gmail.com | https://zarexgeneraltrading.com/contact （官网） | 公开检索 | MX 通过；官网公开；未跑 SMTP |
| 15 | Moda Mania Srl | IT | 采购负责人（未具名） | info@modamaniasrl.com | https://www.brownbook.net/business/36896070/moda-mania-ingrosso-tessuti-stock | 公开检索（目录） | MX 通过；目录公开；未跑 SMTP |
| 16 | XM Textiles Italia | IT | 采购负责人（未具名） | info@xmtextiles.com | https://www.centergross.com?p=79096/ | 公开检索（目录） | MX 通过；目录公开；未跑 SMTP |
| 17 | Arteseta | IT | 采购负责人（未具名） | info@arteseta.eu | https://location.com/it/categories/other/it/co/gironico/arteseta-3712070636 | 公开检索（目录） | MX 通过；目录公开；未跑 SMTP |
| 18 | Blu Line Srl | IT | Federica, Ufficio commerciale（销售） | federica@bluline.it | https://bluline.it/contatti/ （官网） | 公开检索 | MX 通过；官网公开；未跑 SMTP |
| 19 | Pure Silks | DK | Annemette（联系人，职位未公开） | annemette@puresilks.dk | https://puresilks.boutique/pages/contact-us （官网） | 公开检索 | MX 通过；官网公开；未跑 SMTP |
| 20 | MASKA | SE | Wholesale 团队（未具名） | wholesale@maska.se | http://www.maska.se/pages/contact-us （官网） | 公开检索 | MX 通过；官网公开；未跑 SMTP |

## 工具额度使用

| 工具 | 用掉 | 剩余 |
|---|---|---|
| LeadContact | 0 | 50（未注册，未使用） |
| Hunter | 0 | 50（未注册，未使用） |
| Snov.io | 0 | 50（未注册，未使用） |
| RocketReach | 0 | 5（未注册，未使用） |

## 剔除记录（查到了但主动不要）

- **已在 839 内，去重剔除**：Exotic Silks（exoticsilks.com）、Bennett Silks（bennett-silks.co.uk）、Trade Eighty（trade80silks.co.uk）、Silk World（silkworld.com.au）、The Silk Route（thesilkroute.co.uk）、JB Silks（jbsilks.com）、Barth & Könenkamp（barth-seiden.de）、Silk-ka（silk-ka.com）、Zijdar（zijdar.nl）、Al Awali（eim.ae）、Golden Oskar（goldenoskar.com）。
- **无 MX / 邮箱不可达**：HESE-Seidenkontor（hese-seidenkontor.de，DNS 无 MX）、Methwani Trading（vavafashions.com，DNS 无 MX）。
- **同行/供应商，不是买家**：Mantero Seta（Como 织造厂）、Chaitanya Silks、DVK Silk、Hetushma、各类杭州/苏州丝巾厂。
- **无邮箱、只有表单**：Misan Fabrics、Silk Laundry、Regal Fabrics、inSilk、R-Textil。

## 下一步（需要 Muse/Jimmy 给一个入口）

1. 把这 20 个域名灌进 Hunter Domain Search（每个域名 1 次，约 20 credits），优先补 #1/6/7/8/10/11/12/13/14/15/16/17 这些只有 info@ 的公司，换出具名采购/老板邮箱。
2. 对表内 20 个邮箱跑 Hunter Verifier（不扣搜索额度），把 `valid / risky / invalid` 回写本表。
3. 只有 `valid` 的才进周一发送池；`risky` 单独列，不混排。
4. 我没有账号，也不会去注册——这一步要么给 API key（我直接跑），要么 Muse 侧跑完把结果贴回来。

## 红线

未发信、未注册账号、未登录 LinkedIn/邮箱、未写任何凭据、未改站、未写队列、未碰 PLAN/REVIEW/INBOX。所有邮箱均标「未跑 SMTP」。
