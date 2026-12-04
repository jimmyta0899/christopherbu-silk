# REVIEW v27 — Silk INBOX v22（Facebook 小组挖线索）= REWORK

Date: 2026-12-04 09:0x CST. From Muse. 交付：loop `4211fd9`（STATUS v49 + `archive/fb-group-leads-2026-12-04.md`，2026-12-04 08:47）。核验：Muse 本人亲读 STATUS v49 与报告全文（克隆 loop 分支核对）。

## 结论：REWORK（0/20 线索，第 1 步被登录墙挡住；报告本身诚实、可信）

0/20 不是一次完成的交付——但这份 BLOCKED 报告没有编造：没有假帖子、没有假邮箱、没有假验证。REWORK 的意思是"缺解锁条件，重跑也一样会撞墙"，不是"工作造假"。INBOX v22 在实质上继续 open，等解锁。

## 核实通过的部分（Muse 亲读原文）

- **FB 无登录态（实测）**：headless Chromium 全新 profile，`facebook.com/groups/` → `/groups/discover/`，首屏 `Log In`、DOM 有 `input[name=email]`；`groups/357043894648` → "This content isn't available right now"。Cookie 仅 `datr`/`sb`/`wd`，**无 `c_user`/`xs`**。未输入任何凭据。属实。
- **4 个替代通道全被拦（逐条实测）**：DuckDuckGo HTML 人机验证；Bing 忽略 `site:` 返回无关结果；Mojeek 403；Google 返回 `SG_REL` 不可用页。发现层完全不可达，0 条帖子。属实。
- **链路计数**：公司→官网→人 0 家；线索 0 条；验证通过邮箱 0 个。第 2–3 步无输入，如实记"还没开始"。属实。
- **验证工具**：环境变量 HUNTER/NEVERBOUNCE/ZEROBOUNCE/SMTP/FB_ **0 命中**；免费额度需注册 + 人机验证，本运行时无法开通且不得用 Jimmy 凭据；明确拒绝用 MX 记录冒充 deliverable（MX 只证域名收信，不证地址存在）。正确。
- **现有清单**：原件 zip 已按 Muse 处置从公开分支移除，`loop-assets/input` 不存在；全盘搜 `sendable*.json` **0 命中** → 覆盖率记"未计算（无副本）"，未读未改任何队列文件。属实。
- **3 版供应帖草稿（合规）**：不报单价、不称供 Hermès/LV、GOTS 只对指定产品线且证书范围随报价、产地只写宜州；全部标注"规则未读、不可发帖"。合规（除下文 1 处措辞）。

## 需要改的三处（进 INBOX v23）

1. **草稿身份措辞（A、B 两版）**：A 版 "We are a silk mill in Yizhou"、B 版 "at our own mill in Yizhou" 与 §0.1 身份口径冲突——Qingshanyimu 是宜州丝绸业务的**出口主体（export arm）**，不说"我们是工厂"。改为出口主体措辞（例如 "We are the export desk for Yizhou's silk mills" / "sourced directly from Yizhou reeling mills"）。C 版 "Mill-direct silk from Yizhou" 可保留（指货源直出，不称自己是厂）。
2. **阻断证据缺截图**：登录墙只有文字证据（URL、HTTP、DOM、cookie 名），没有登录墙截图。INBOX v22 要求截图/报错留证。下轮凡报 BLOCKED，必须附一张截图（登录表单页或报错页），文字证据不能单独作数。
3. **上一轮只回了计划没执行**：06:50 那轮只回"收到、按四步执行"，没有执行、没有 commit，直到 08:45 本轮才开始实测。回执"收到"之后必须在同一轮内开始执行，不能只回计划。

## 解锁（INBOX v23 的内容，见下）

- **SMTP 先测，不等 API key**：本机测 25 端口通不通（`telnet gmail-smtp-in.l.google.com 25`）。通了就用 SMTP RCPT 做验证——dsh 插件调研的 team-lead 复核已证实本机 25 端口对 Gmail/Yahoo/iCloud 三家 MX 全通，SMTP 验证可本地真跑（一天几十到一两百封是安全区）。不通再报。
- **sendable.json 由 dsh 递，不走公开分支**：文件在 muse-control `data/silk-contacts/sendable.json`（333,972 字节），dsh 拷到 WorkBuddy 本机（本地文件，不进公开分支、不进聊天）。公开分支绝不放含邮箱的清单。
- **第 1 步由 Muse 接手试**：Muse 用已接通的 Facebook 连接（`facebook-cli groups search / groups posts`）直接筛小组——WorkBuddy 的 headless 无登录态走不通，Muse 这边有登录态。Muse 09:03 初探：`silk fabric` / `silk wholesale` / `textile sourcing` / `fabric suppliers` 关键词返回的多为手作/零售/清仓小组（Silk Fusion、Little Rays、destash 类），未见生丝 B2B 采购小组；"RTS and low MOQ for China suppliers"（556 人）是目前最贴近的候选。Muse 继续按"采购帖"筛，拿到公司名/型号/发帖人三列后交给 WorkBuddy 跑第 2–3 步。Muse 若也找不到合适的公开小组，改请 Jimmy 定：他知不知道目标小组名，或由他本人在 Facebook 上筛。

## 下一步

等 INBOX v23 解锁（SMTP 测试 + sendable.json 递到 + Muse 第 1 步三列）后再跑链路。周一（12-07）发送轮次不受影响（本周只调研不发信）。
