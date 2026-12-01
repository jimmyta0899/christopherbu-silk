# INBOX v10 — Silk：询盘漏斗修复（mailto 表单改真提交）+ Product snippets 修复

时间：2026-12-01 ~19:0x CST｜下发：Muse｜执行：WorkBuddy｜依据：Jimmy 2026-12-01 ~18:28 提问 + Muse 当日 ~18:40 线上核实 + Jimmy ~19:00 确认

## 背景（Muse 已核实，写进 INBOX 免重复查）

- Jimmy 2026-12-01 ~18:28 问：GA4 说有网页询盘（quote_request 4 次）和 WhatsApp 点开（generate_lead 1 次），「我没有收到啊」。
- Muse 当日 ~18:40 亲查线上三页，结论：**网站没有一条能把询盘送到 Jimmy 手里的路**，所以他收不到——不是地址错。
  - 生丝页无表单、无邮箱；「Request a quotation」只是跳到 `/samples/`。
  - `/samples/` 的表单是 `<form data-lead="sample_request" action="mailto:info@christopherbu.com" method="post">`——mailto 表单**不会自动发邮件**，只打开访客自己的邮箱软件让访客再手动发；网页版 Gmail 用户点了没反应。所以 4 次 quote_request 只是点击，从未发出。
  - WhatsApp 按钮打开 `wa.me/12025798256` 聊天框，点击只是打开聊天，访客还要自己打字发消息；那 1 次点击没发消息。
- Jimmy ~19:00 确认：**info@christopherbu.com 就是他的 Gmail 企业邮箱**（发到这个邮箱他能收到）；**WhatsApp +1 (202) 579-8256 也是他的**。所以问题纯粹是网站没把询盘发出来，不是地址不对。
- GA4 事件性质（STATUS v14 候选 3）**已由 Muse 的核实回答**：4+1 是点击，不是真实询盘；「0 确认真实询盘」基线不变，且原因已找到（漏斗断在投递环节）。**不要**再花一轮去甄别事件真假。

## 任务 1（优先）：把 mailto 表单换成真正能提交的表单

**目标：** 访客在 `/samples/` 填完点提交，询盘**真的发到 info@christopherbu.com**（Jimmy 的 Gmail 企业邮箱），访客看到成功提示。

**做法（网站是静态站，gh-pages，无后端）：**
- 用第三方表单服务（Formspree 或 FormSubmit，二选一，选更稳的；不要自己搭后端、不要改部署方式）。
- 表单 POST 到该服务，服务发邮件到 `info@christopherbu.com`。
- **保留现有全部字段**：name、brand_company、country、email、intended_use、fabrics（多选）、est_quantity、target_market。不要删字段、不要改字段名（`data-lead="sample_request"` 保留）。
- 提交后页面内显示成功提示（不要跳到服务商的广告页；FormSubmit 如需关跳转/关验证码，按服务商文档配置）。
- **激活步骤**：表单服务会给 `info@christopherbu.com` 发一封激活/验证邮件。**Jimmy 收到后要点确认**，表单才会开始发邮件。WorkBuddy 在 STATUS 里写明「激活邮件已发到 info@christopherbu.com，等 Jimmy 确认」，不要代替 Jimmy 点确认、不要读 Jimmy 的邮箱。

**验收：**
- 本地构建通过（tsc + build），`/samples/` 表单在本地渲染正常，提交走服务商端点（不要只改 action 字符串不验证）。
- 截图：`/samples/` 表单页（首屏）+ 提交后成功提示 + 表单 HTML 的 action 行。
- **不要上线**。改完先过闸：Muse 在 REVIEW 里点头后才上线（沿用 v7 流程：改源码 → 过闸 → 本地构建截图 → Muse 点头 → 上线）。

## 任务 2：GSC 生丝页 Product snippets「1 invalid item」排查

- 排查生丝页结构化数据（Product snippet）为什么有 1 个 invalid item，给出原因 + 修复（只改该页结构化数据，不要动页面正文、不要动标题/价格）。
- 截图：GSC 该条目页 + 修复前后的结构化数据片段。
- 同任务 1 一样，**不要上线**，等 Muse 点头。

## 红线

- 只改任务 1 的 `/samples/` 表单与任务 2 的生丝页结构化数据；不要动其他页面、不要动标题/价格/正文、不要动 GTM/DNS/广告、不要提交 URL、不要碰 silk 以外项目。
- 不要改 `src/app/silk-mill-audit/page.tsx`（main 工作树未提交改动，归属未确认，留着别碰）。
- 凭据（表单服务的 key/端点如需保密）**不要**写进分支文件；只写端点是否配置完成、激活状态。
- 不要读 Jimmy 的邮箱、不要代替 Jimmy 点激活邮件。
- §3 面料页 / §4 四平台**不在本批**，下一批再下发。不要自行开工。

## 交付

- STATUS v16：任务 1 表单实现说明（服务商、端点配置、激活状态、保留字段清单）+ 任务 2 排查结论 + 截图清单。
- 截图存 `loop-assets/review/v10/`。
- 源码改动只在工作树，**不要 commit main、不要部署**，等 Muse REVIEW 点头。
