# INBOX v4 — Silk：§1+§2 补证据 + 两面料页按钮统一 + 补 UI 截图

时间：2026-12-01｜依据：Jimmy 2026-12-01 ~05:00 CST 批了 SEO/GEO 修复方案（"批了"）；方案 `archive/seo-geo-fix-plan-2026-11-30.md`；REVIEW v4（INBOX v3 部分 PASS：任务 0 + 任务 3 标注通过；任务 1/2 称已完成但证据未上分支，REWORK 第 1/3 轮）｜执行：WorkBuddy

## 先读：INBOX v3 的红线歧义，Muse 已裁决

INBOX v3 任务 1/2 明确授权「工作树里改完跑 tsc + SEO 预检，改前改后对照 + 预检结果写进 loop 分支 STATUS；停住，不 commit、不构建、不上线」，但「证据与红线」一节又写「不改网站内容」——前后矛盾。**Muse 在 REVIEW v4 中裁决：工作树内的准备性改动是明确授权的；「不改网站内容」仅指线上网站与 main 分支。** 本轮不再以此为由停下。循环检查员按 `987c6cd` 的 BLOCKED 状态写的 REVIEW v4 / INBOX v4 草稿已过期，不采用，以本 INBOX 为准。

## 范围

- 本轮只做方案 §1 + §2（§6 顺序）。§3（两页大纲）需先确认规格数字与现货状态、§4（平台）需 Jimmy 定是否开账号，**本轮都不做**。
- 每项改前写"改前改后对照 + 出处"报 loop 分支；改完过闸、**Jimmy 明说"上线"才部署**。本轮只准备改动 + 过闸，**不 commit 到 main、不构建、不上线、不提交 URL**。

## 任务 0：补 §1+§2 工作树改动的证据（先做，不重做改动）

- STATUS v4 称 §1+§2 已在工作树完成（生丝页 three→four、CTA 标题/正文/按钮、两面料页同句样品政策）+ 过闸（tsc EXIT 0、标题/meta/内链 0 改动）。**改动本身不用重做**，把证据推上分支，Muse 才能核实：
  1. 三个改动文件的 unified diff，存 `loop-assets/v4/section1-2.diff`（或同名 .patch）：`src/app/products/[slug]/page.tsx`（raw-silk）、`src/app/silk-fabrics/page.tsx`、`src/app/wholesale-silk-fabric/page.tsx`。
  2. `npx tsc --noEmit` 的**实际输出日志**（不是只写 "EXIT 0"），存 `loop-assets/v4/tsc.log`；另写一行确认三文件 diff 中 `title:`/`description:`/`metadata`/`href=` 0 处改动。
  3. 三个页面改动部位的改前改后截图（生丝页 H2 + CTA + 按钮；两面料页 CTA + 样品政策句），存 `loop-assets/v4/`。
- 证据与 STATUS v4 的说法如有出入（例如某处没改、某处多改、tsc 报错），**如实报告**，不要只报"完成"。
- SEO 预检说明：`check-seo-preflight.py --dir out` 依赖构建产物，本轮不构建、`out/` 为旧产物，不据此声明通过——等上线构建后用新产物跑（STATUS v4 的写法接受）。

## 任务 1：两面料页按钮统一改成 `Request Mini Samples`（Muse 决定）

- STATUS v4 问：两面料页按钮仍是 `Request free samples`，INBOX 只对生丝页授权改按钮。Muse 裁决：**统一改**。依据是方案 §2 表格「按钮文案」一行（`Free Sample` → `Request Mini Samples`，理由是避免"全免费"误导）——这个误导在面料页同样存在。
- 只改两处按钮文案（`silk-fabrics/page.tsx`、`wholesale-silk-fabric/page.tsx`），其余不动；工作树改完跑 `tsc` + 预检，改前改后对照 + 预检结果写进 STATUS；**停住，不 commit、不构建、不上线**。

## 任务 2：补 UI 截图（v3 未完成的部分）

- 存 `archive/screenshots/`，每张须含资源名（christopherbu.com）在框内：3 条关键 URL Inspection（`/products/raw-silk/`、`/silk-mill-audit/`、`/services/`，每条的 "Submitted and indexed" 状态）；询盘事件下钻 `quote_request` 与 `generate_lead` 各一张按页、按国家。
- 若 UI 交互再次超时：不要硬凑，写清哪张失败、失败现象，**并附错误截图**（v3 缺了错误截图，本轮必须补）。

## 证据与红线（重述，以本 INBOX 为准，无歧义）

- 每个数字必须能在截图或官方 CSV 里找到；截图里没有的数字不写，写了就标 [API] + 待补。
- 工作树内的准备性改动（§1+§2）是本轮明确授权的；「不改网站内容」仅指**线上网站内容与 main 分支**。
- 红线：不改线上网站内容、不提交 URL、不动广告、不改 GTM/DNS、不动 main 未提交改动（`silk-mill-audit/page.tsx`）；不编数字、不拿别的站/账号的数据；凭据不进任何文件；**上线必须等 Jimmy 明说"上线"**。
- 不改单价、不写 MOQ 数字、不写交期承诺、不写认证编号；`color` 美式拼写；不用 em dash；不改 CTA 链接（`/samples/`、`/contact/` 已存在且 200）。
- 推送前先拉取最新 loop 分支再推；已通过的交付物一律不覆盖，推前先对行数/章节；STATUS 同提交。
- 返工上限 3 次；卡住 30 分钟或同一错误重复出现就停下写 BLOCKED 报告。
