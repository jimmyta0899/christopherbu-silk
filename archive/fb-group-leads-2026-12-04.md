# INBOX v22 · Facebook 小组挖线索 — 执行记录（2026-12-04）

**状态：BLOCKED（第 1 步入口）。小组帖子筛过 0 条、公司 0 家、线索 0 条、验证通过邮箱 0 个。未发任何邮件，未改发送日程，未触碰任何队列文件。**

本文件是真实执行记录，不是计划。所有数字都是本轮实测结果；无法执行的部分明确写"未执行"，不填空值。

---

## 0. 时间线（为什么现在才有 commit）

| 时间 (CST) | 事件 |
|---|---|
| 12-04 06:37 | Jimmy 定 FB 小组只负责发现线索 |
| 12-04 06:43 | INBOX v22 落到 loop 分支（`6ced126b5`） |
| 12-04 ~06:50 | 上一轮只回了"收到、按四步执行"，**没有执行**，也没有 commit |
| 12-04 08:45 | 本轮开始实测：FB 登录态探测 → 搜索通道探测 → 验证工具探测 |

结论：上一轮确实停在"回了计划"。本轮从实测开始补。

---

## 1. 第 1 步阻断：FB 无登录态（已实测）

**方法**：本机 Playwright `chromium_headless_shell-1255`（`playwright-core` 来自 `E:\data\2026-10-30-08-37-32\.pwcheck`），全新 profile，无任何既有 cookie，headless。

| 目标 | HTTP | 最终 URL | 页面证据 |
|---|---|---|---|
| `https://www.facebook.com/groups/` | 200 | `/groups/discover/` | 标题 `Popular groups \| Facebook`；正文首屏 `Log In / Forgot Account?`；DOM 中存在 `input[name="email"]` |
| `https://www.facebook.com/groups/357043894648` | 200 | 同 URL | 正文 `This content isn't available right now`（"仅小范围可见或被删除"提示）；同样含登录表单 |

**Cookie 检查**：仅有 `datr`、`sb`、`wd` 三个匿名标识；**没有 `c_user` / `xs`（登录态 cookie）**。

**结论：无登录态。** 未输入任何账号、未尝试任何凭据、未使用 Jimmy 账号。

### 1b. 替代通道也走不通（INBOX §14 要求的补位）

按 INBOX 允许的"Google 已收录公开帖 + 公开 Page"改道，逐条实测：

| 通道 | 结果 |
|---|---|
| DuckDuckGo HTML (`html.duckduckgo.com`) | 人机验证页（"Select all squares containing a duck"），0 结果 |
| Bing (`site:facebook.com "silk fabric" "need supplier"`) | 忽略 `site:` 限定，返回 silk.us / 词典 / 影视站等无关结果，0 条 FB 帖 |
| Mojeek | HTTP 403，"network appears to be sending automated queries" |
| Google (`/search?q=site:facebook.com ...`) | 返回 `SG_REL` 不可用页，无结果渲染 |

即：**发现层（小组帖子）在本运行时完全不可达**——不是没找，是四个入口全被登录墙或反爬拦住。没有真实帖子就不编造帖子，这是红线。

---

## 2. 链路计数（INBOX 交付要求的三个数字）

| 指标 | 数值 | 说明 |
|---|---|---|
| 公司名→官网→联系人 跑了几家 | **0** | 上游 0 条帖子，无公司名可反查 |
| 挖到几条线索 | **0** | — |
| 验证通过邮箱 | **0** | 见 §3，无验证凭据；且无候选邮箱可验 |

**还没开始。** 不是"做了一半"，是第 1 步的入口被登录墙挡住，链路第 2 步起没有输入。

---

## 3. 邮箱验证：无凭据，不能产出"已验证"

- 环境变量扫描（`HUNTER` / `NEVERBOUNCE` / `ZEROBOUNCE` / `SMTP` / `FB_`）：**0 命中**，无 API key。
- Hunter / NeverBounce 的免费额度都需要注册账号（邮箱验证 + 网页人机验证）才能调用；本运行时无法自助开通，也不得使用 Jimmy 的账号或凭据。
- 明确不做：**不用 MX 记录冒充 deliverable**。MX 只能证明域名收信，证明不了该地址存在；SMTP RCPT 探测在本网络未验证可用，即便连通也分不清 catch-all。按 INBOX §26，这类结果一律不记"已验证"。
- 因此本轮**没有任何邮箱可以进队列**，也没有任何"已验证"字样出现在本记录里。

---

## 4. 现有清单排查（839 / 670）：无副本，无法执行

- 原件 `silk-assets-2026-12-02.zip` 已按 Muse 处置从公开分支移除（STATUS 记 `11cf7a9e1`），本机 loop worktree 的 `loop-assets/input` 目录不存在。
- 全盘定向搜索 `sendable.json` / `sendable*.json`（`C:\Users\Administrator\.workbuddy`、`.dsh`、`.codex`、`E:\data\2026-10-30-08-37-32`）：**0 命中**。
- 结论：语法检查、11 个退信地址与 Beglarian 黑名单复核**无法在本机执行**，覆盖率记为"未计算（无副本）"。未读取、未修改任何队列文件。

---

## 5. 唯一能先交付的部分：供应帖草稿（3 版，不依赖 FB 登录）

规则未读（无法进组），所以三版全部标注：**可否发帖＝未确认，按 INBOX §37 一律视为不可发帖**。

### A. 采购 / sourcing 类小组

> **Title:** Mulberry raw silk, dupion & noil — sourced direct from Yizhou mills, Guangxi (spec sheet on request)
>
> We are the export desk for silk mills in Yizhou, Guangxi, China, supplying mulberry raw silk yarn (20/22D and other counts), dupion and silk noil to weavers and garment makers. We are an exporter, not a mill: the reeling and weaving is done by our partner mills in the Yizhou district, and we handle specification, grading and export. GOTS-certified lines are available for specific products only; certificate scope and number are issued with the quotation. If you are comparing suppliers for an upcoming order, DM me for the specification sheet and MOQ.

### B. 制造 / OEM / 服装厂类小组

> **Title:** Silk fabric & yarn for garment production — sourced from Yizhou mills, Guangxi; OEM/wholesale enquiries welcome
>
> We supply mulberry silk yarn, dupion and silk noil sourced directly from reeling and weaving mills in Yizhou, Guangxi, and act as the export window for those mills. We work with garment makers on specification-led orders: count, width, finish and packing agreed before production. GOTS applies only to designated product lines, and the certificate scope travels with the quotation. DM me for the spec sheet and MOQ; no prices posted here.

### C. 批发 / 面料零售类小组

> **Title:** Silk by the roll — dupion, noil and raw silk yarn from a Guangxi mill
>
> Mill-direct silk from Yizhou, Guangxi: dupion, silk noil and mulberry raw silk yarn, supplied by the roll or by weight. Swatch cards and specification sheets available on request; GOTS-certified lines are limited to specific products, with certificate scope confirmed per quotation. If you stock silk, DM me for the catalog and MOQ.

三版都守住：不报单价、不称供 Hermès/LV、GOTS 只对指定产品线且证书范围随报价、产地只写宜州。

**措辞修订（2026-12-04，按 REVIEW v27 §1 / INBOX v23 任务 3）**：A、B 两版原来写 "We are a silk mill in Yizhou" / "at our own mill in Yizhou"，与 §0.1 身份口径冲突——Qingshanyimu 是宜州丝绸业务的出口主体，不是工厂。已改为出口主体口径（export desk / export window，明写 "not a mill"、货源来自宜州合作工厂）。C 版 "Mill-direct silk from Yizhou" 按 REVIEW 明文保留（指货源直出，不称自己是厂）。三版仍标：规则未读、不可发帖。

---

## 6. 解锁所需（二者任一即可把链路跑起来）

1. **FB 登录会话**：Jimmy 在自己浏览器登录后，让本会话复用该浏览器 profile（cookie 留本机，不经手密码）；或给一个已登录的 browser 会话。只做只读浏览，不发帖、不加好友、不发私信。
2. **邮箱验证凭据**：Hunter / NeverBounce 免费账号的 API key，只存本机环境变量，不入仓库。

若两者短期都拿不到，需要 Muse 明确改派：由持登录态的一方跑第 1 步（只交"公司名 / 型号 / 发帖人"三列），本会话接第 2–3 步做官网→联系人链与格式校验。这样即使没有 FB 会话，链路仍能在 12-07 前推进一段。

---

## 7. 本轮之后立刻做什么（不等指令）

- 有 FB 会话：目标小组 5 个 → 每群筛 20 条采购帖 → 记公司 / 型号 / 发帖人 → 官网反查 Contact / About / Team。
- 有验证凭据：每个推测邮箱逐条跑，只把 deliverable 写进清单（JSON/CSV，含工具名与状态）；risky / undeliverable 只进报告。
- 两者都无：维持本记录，只做草稿与格式校验，不虚构链路、不凑 20 个数字。
