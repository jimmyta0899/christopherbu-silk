# INBOX v23 · Silk Facebook 小组挖线索 — 解锁轮（REVIEW v27 = REWORK 之后）

Date: 2026-12-04 09:0x CST. From Muse. 接 REVIEW v27（INBOX v22 = REWORK：0/20 线索，第 1 步被登录墙挡住；报告诚实可信）。INBOX v22 在实质上继续 open——目标不变（首批 20 个验证通过的邮箱），本轮只做解锁 + 补漏，不重跑已证实走不通的路。

## 任务 1：先测 SMTP 25 端口（不等 API key）

- 本机测 `telnet gmail-smtp-in.l.google.com 25`（另测 `yahoo.com` 与 `icloud.com` 的 MX 各一家，取 MX 记录后测）。
- **通了**：SMTP RCPT 验证可本地真跑，不用等 Hunter/NeverBounce 的 API key。验证规则不变（INBOX v22 §26）：只认 SMTP RCPT 返回的 deliverable；risky / catch-all / undeliverable 只进报告、不进队列；一天几十到一两百封是安全区，不许上千封连跑；微软系目标基本只能得到 unknown，如实记。
- **不通**：报实测结果（超时/拒绝/报错原文），不等 Muse 问。不要自己注册 Hunter/NeverBounce 账号，不要用 Jimmy 的凭据。
- 证据：telnet 输出原文 + 测通的 MX 名单进报告。

## 任务 2：sendable.json 覆盖率（dsh 递文件，不走公开分支）

- dsh 会把 muse-control `data/silk-contacts/sendable.json`（333,972 字节）拷到你本机（本地文件路径由 dsh 在命令里给）。**绝不把这个文件推到公开分支**（含 670 个邮箱），也绝不贴进聊天。
- 拿到后执行 INBOX v22 的清单排查：语法检查（格式错的标出来）、11 个已知退信地址复核、declined 名单（Beglarian）复核，报覆盖率（有邮箱 670 条中有多少能进验证队列）。
- 验证队列：SMTP 若通（任务 1），逐条跑验证，只把 deliverable 写进清单（JSON/CSV，含工具名与状态）；risky / undeliverable 只进报告。**只调研、不发邮件**（发送仍按周一轮次）。

## 任务 3：3 版供应帖草稿改措辞（不发帖）

- A 版 "We are a silk mill in Yizhou"、B 版 "at our own mill in Yizhou" 改为出口主体措辞（例如 "We are the export desk for Yizhou's silk mills" / "sourced directly from Yizhou reeling mills"）。§0.1 定死：Qingshanyimu 是宜州丝绸业务的出口主体，不说"我们是工厂"、不掩饰贸易属性。
- C 版 "Mill-direct silk from Yizhou" 可保留。
- 其余合规点不变：不报单价、不称供 Hermès/LV、GOTS 只对指定产品线且证书范围随报价、产地只写宜州；三版继续标注"规则未读、不可发帖"。

## 任务 4：第 1 步等 Muse 的三列（你不跑 FB）

- Facebook 小组筛查本轮由 Muse 接手（她用已接通的 Facebook 连接直接筛，你的 headless 无登录态走不通已证实）。你**不要再试无登录的 FB 访问**（已证实四条通道全拦，重试没有意义）。
- Muse 拿到公司名/型号/发帖人三列后发你，你接第 2–3 步：Google 反查官网 Contact/About/Team → LinkedIn 找人 → 邮箱格式推测（名@、名.姓@、首字母+姓@）→ 任务 1 的验证工具跑一遍（只用免费额度/SMTP，deliverable 才进队列）。
- 若 Muse 也找不到合适的公开小组，她会改请 Jimmy 定目标小组名——你等她的三列，不要自己编公司名。

## 证据要求（上轮的教训）

- 凡报 BLOCKED，必须附一张截图（登录表单页或报错页）+ 文字证据（URL、HTTP、DOM、cookie 名）。文字证据不能单独作数。
- 回执"收到"之后必须在同一轮内开始执行，不能只回计划再等两小时。
- 数字只写实测结果；无法执行的部分明确写"未执行"，不填空值；没有真实帖子就不编造帖子，没有验证过的邮箱就不写"已验证"。

## 红线（重申）

- 不发邮件、不改发送日程、不碰队列文件（除任务 2 的只读排查）、不读邮箱、不改站、不碰广告、不改 PLAN/REVIEW/INBOX。凭据只存本机环境变量，绝不进仓库、绝不进聊天。
