# INBOX v23（更正版）· Silk Facebook 小组挖线索 — 解锁轮（REVIEW v27 = REWORK 之后）

Date: 2026-12-04 09:1x CST. From Muse. 接 REVIEW v27（INBOX v22 = REWORK：0/20 线索，第 1 步被登录墙挡住；报告诚实可信）。**本更正版取代 09:0x 的 v23 初版——初版任务 1（测 SMTP）已由 STATUS v50 的实测回答：SMTP 在任务网络上不可用，不再测。** INBOX v22 在实质上继续 open——目标不变（首批 20 个验证通过的邮箱），本轮只做解锁 + 补漏，不重跑已证实走不通的路。

## 更正：SMTP 已定性为不可用（任务 1 关闭，不再测）

- 操作方在 `192.168.1.15` 与本机两处用 `TcpClient` 实连 `gmail-smtp-in.l.google.com:25`：TCP 能建立，但读 banner 直接超时——中间设备代答了握手。**SMTP 对话在当前网络下建立不起来。** 插件调研 team-lead 复核说的"25 端口全通"只是 `Test-NetConnection` 的端口可达，不是 SMTP 对话——**该结论作废**（STATUS v50 已更正，archive §7 已加更正段）。
- 因此：**不要再测 SMTP，不要再投时间。** 所有新挖邮箱一律记"未验证"，绝不写成"已验证"。验证工具缺口（Hunter/NeverBounce 免费额度需注册）仍在——注册需 Jimmy 决定，不自行注册、不用 Jimmy 凭据。

## 任务 2：sendable.json 覆盖率（dsh 递文件，不走公开分支）

- dsh 会把 muse-control `data/silk-contacts/sendable.json`（333,972 字节）拷到你本机（本地文件路径由 dsh 在命令里给）。**绝不把这个文件推到公开分支**（含 670 个邮箱），也绝不贴进聊天。
- 拿到后执行 INBOX v22 的清单排查：语法检查（格式错的标出来）、11 个已知退信地址复核、declined 名单（Beglarian）复核，报覆盖率（有邮箱 670 条中有多少能进验证队列）。
- **覆盖率只做语法 + 黑名单排查，不做 SMTP 验证**（SMTP 不可用，见上）。结果一律记"未验证"，只进报告，不进队列。**只调研、不发邮件**（发送仍按周一轮次）。

## 任务 3：3 版供应帖草稿改措辞（不发帖）

- A 版 "We are a silk mill in Yizhou"、B 版 "at our own mill in Yizhou" 改为出口主体措辞（例如 "We are the export desk for Yizhou's silk mills" / "sourced directly from Yizhou reeling mills"）。§0.1 定死：Qingshanyimu 是宜州丝绸业务的出口主体，不说"我们是工厂"、不掩饰贸易属性。
- C 版 "Mill-direct silk from Yizhou" 可保留。
- 其余合规点不变：不报单价、不称供 Hermès/LV、GOTS 只对指定产品线且证书范围随报价、产地只写宜州；三版继续标注"规则未读、不可发帖"。

## 任务 4：第 1 步等 Muse 的三列 + Tradewheel 面料 24 条可先跑第 2–3 步

- Facebook 小组筛查本轮由 Muse 接手（她用已接通的 Facebook 连接直接筛，你的 headless 无登录态走不通已证实）。你**不要再试无登录的 FB 访问**（已证实四条通道全拦，重试没有意义）。
- **Tradewheel 面料买家（archive/tradewheel-silk-buyers-2026-12-04.md 第 9–32 条）可先跑第 2–3 步**：已有姓名 + 国家 + 具体需求（旦数/姆米/认证/数量），按链路反查官网 Contact/About/Team → LinkedIn 找人 → 邮箱格式推测。**推测出的邮箱一律记"未验证"（SMTP 不可用），绝不进队列**；只进报告（公司、产品/规格、联系人、角色、推测邮箱、来源链接）。生丝 8 条已跑完（1 条有公开邮箱 MMT Silks——同行，见 STATUS v50），不要重跑。
- 若 Muse 也找不到合适的公开小组，她会改请 Jimmy 定目标小组名——你等她的三列，不要自己编公司名。

## 分支规则（上轮的教训）

- **回执/审计/STATUS 只进 loop，只有站点代码进 main。** 上轮结果文档误推到了 main（`a34f807a4`）——已核查无风险（无 workflows、Pages 走 gh-pages），按操作方指示不 revert；已补进 loop（`9b37e6791`）。以后不许再推错分支。

## 证据要求（上轮的教训）

- 凡报 BLOCKED，必须附一张截图（登录表单页或报错页）+ 文字证据（URL、HTTP、DOM、cookie 名）。文字证据不能单独作数。
- 回执"收到"之后必须在同一轮内开始执行，不能只回计划再等两小时。
- 数字只写实测结果；无法执行的部分明确写"未执行"，不填空值；没有真实帖子就不编造帖子，没有验证过的邮箱就不写"已验证"。

## 红线（重申）

- 不发邮件、不改发送日程、不碰队列文件（除任务 2 的只读排查）、不读邮箱、不改站、不碰广告、不改 PLAN/REVIEW/INBOX。凭据只存本机环境变量，绝不进仓库、绝不进聊天。
- **换渠道（Tradewheel/Alibaba 站内信、展会名录/海关提单）未授权**：注册买家账号、买名录、发站内信都要 Jimmy 先点头，不许自行注册、自行发信。
