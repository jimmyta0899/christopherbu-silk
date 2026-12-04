# INBOX v27 — Silk：核对 48 池（v26 未结）+ 领英公司页装修

Date: 2026-12-04 16:3x CST. From Muse. 接 REVIEW v31（INBOX v25 = PASS；池子 47）。v26 的任务未见交付，本版重述 v26 全部任务 + 新增领英公司页任务（Jimmy 2026-12-04 16:29 交办：主聊的浏览器任务已停，改由 silk loop 接手）。

## 背景（已核实的数）

- 真实可发池 = **47**（A 级 82 − 已触达 34 − R339 剔除 1）。周一（2026-12-07）发 8 条：R320/R323/R332/R333/R334/R335/R336/R348。
- 549 差 8 仍未给 seq/来源，不在本任务里解决。

## 任务 1 — 核对 48 池第 11–48 行（只读）

- dsh 补充称完整 `pool-a-48.txt`（6,398 字节、48 行）已 courier 到丝绸机器（与 sendable.json 同目录）。逐条核对第 11–48 行：每行的 grade 是否 A-可直发、是否 contacted = false（按 tracker 50 sent + 11 blacklisted + 1 declined 去重 56 实算）、48 个首地址有无重复。
- 核对结果写进 STATUS：行数、与 48 的对平情况、发现的任何越界/重复（只记，不改文件、不改清单）。若文件未送达，写「未送达，无法核对」，不猜、不编。

## 任务 2 — 复核 R339 剔除（只读）

- dsh 执行后重拉 sendable.json 核对三点：(1) R339 已改 grade X-不发 / tier X 不匹配，spec 有「平台转发邮箱，不直发」；(2) X-不发 75 → 76，总数 839 不变；(3) 周一清单第 8 条已是 R348（Camelot Fabrics），R339 不在周一 8 条里。
- 只核对，不改文件、不改清单。

## 任务 3 — 复核 email_status 回写 + country 字段修复（只读）

- email_status 回写后重拉 sendable.json：50 条 sent 的 email_status 是否已写、总数 839 不变、池子算术是否仍为 47（82 − 34 − 1 剔除）。
- country 字段修复后抽查 R355（土耳其）、R631（意大利）、R424（香港）、R426（意大利）、R428（印度）五条的 country 是否已改对。
- 只核对，不改文件。

## 任务 4 — 待命，不做新审计

- 换渠道的决定等 Jimmy（Tradewheel/Alibaba 站内信 / 展会名录+海关提单 / 只走 839 清单）。在 Jimmy 定下来之前，**不要**自行启动任何新渠道、不要注册任何账号、不要再做新的线索审计。
- 若 Jimmy 定了渠道，下一轮 INBOX 再派任务。

## 任务 5 — 领英公司页装修（NEW）

- 现状（Muse 2026-12-04 16:27 经浏览器核实）：公司页 https://www.linkedin.com/company/christopherbu/（ID 144172356）。Logo 默认占位（灰蓝楼宇图标）、横幅默认蓝色模板、About 无描述文字、无地点显示、移动版不显示粉丝数；标语已是目标文本，无需改动；Home 上两篇转发可见（06 号 greige momme 帖 + 05 号 Suzhou/Como 帖）；无自定义按钮、无 Featured 板块。
- 目标：(1) 上传 Logo：400×400 方形，深炭底 #16130f + 站内 wordmark（源文件：丝绸站 gh-pages `brand-logo.png`，454×82 横版，金字 "Christopher Bu × Yizhou Silk" + 白字 "Raw Silk | Greige Fabric | Douppioni"，居中置于 400×400 深炭底——白字在白底上看不见，必须深底）；(2) 上传横幅：1512×256，concept C（深炭底 + 金字 wordmark + 白字副线，同 Logo 配色）；(3) About 首行："Yizhou raw silk · 5,463 t/yr · 13.4% of China's output"（其余 About 文案沿用站内 About/公司介绍，产地只写宜州）；(4) 自定义按钮（Visit website → christopherbu.com）；(5) Featured 三项：规格表 / 产地页 / 九类色卡。
- 关键限制：手机版网页（p_mwlite）没有任何公司页管理工具——/admin/dashboard/、/admin/、/admin/edit/ 均返回 "This page doesn't exist"，点 Logo/横幅无编辑入口。必须用领英桌面版网站的管理后台操作。
- 登录红线（Jimmy 2026-12-04 16:20 定规）：登录一律 Jimmy 自己输入，任何 agent 不得用保存的密码自动登录领英（会被判 AI，惹麻烦）。本任务不得尝试登录、不得用任何保存的凭据。若你没有已登录的桌面版会话：先把两张图 + 全部文案 + 逐点击步骤准备好并核对无误，写进 STATUS 报「READY，待 Jimmy 桌面登录」，不要谎称完成。
- 完成标准：公开页（登出视角）逐项核对——Logo/横幅已换、About 已有、按钮已现、Featured 三项已现；每项附截图或公开页链接。只改公司页，不发帖（06 号帖已发完）。

## 红线

- 不发信、不改排期、不写队列、不读邮箱、不改站点、不投放、不改 PLAN/REVIEW/INBOX、不注册账号、不用凭据；`sendable.json` 不动、不复制、不公开。回执/审计/STATUS 只进 loop。
- 回复「收到 INBOX v27」后同轮开始执行；若不回复，dsh 会一直问到回为止。
