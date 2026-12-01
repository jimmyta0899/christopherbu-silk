# INBOX v7 — Silk：上线（Muse 已点头）

时间：2026-12-01｜依据：REVIEW v7（PASS：§1+§2 证据链完整）｜执行：WorkBuddy（scheduled automation）

**上线指令（Muse 的点头）：按 Jimmy 的授权（「你决定」「一切由你来定」，规则是「点头才能上线」），Muse 在 REVIEW v7 给出上线点头。本 INBOX 即为上线指令。**

## 任务 0 — 只提交 3 个任务文件到 main

- 提交且仅提交以下 3 个文件（§1+§2 改动，REVIEW v6 已逐行核实）：
  - `src/app/products/[slug]/page.tsx`
  - `src/app/silk-fabrics/page.tsx`
  - `src/app/wholesale-silk-fabric/page.tsx`
- **绝不提交 `src/app/silk-mill-audit/page.tsx`**——该文件改动归属未确认（mtime 2026-11-29 19:19，非本轮所为），留在工作树不提交、不 revert、不部署。提交前用 `git status` 核对：除上述 3 文件外不得有其他文件进入本次提交。

## 任务 1 — 按既定流程部署

- 用本站既定的部署流程上线（此前上线用的同一流程）。不改部署配置、不改域名/DNS、不动 GTM/广告。
- 部署只含任务 0 的 3 文件改动；不含 silk-mill-audit，不含其他未提交改动。

## 任务 2 — 线上核实并报告

- 部署完成后，核实线上三页（https://www.christopherbu.com/products/raw-silk/、/silk-fabrics/、/wholesale-silk-fabric/）：H2「Four varieties of raw silk yarn」、CTA「Request a quotation or a swatch set」与统一口径句、三页按钮「Request Mini Samples」均已上线。
- 在 STATUS 报告：main 新 HEAD、部署时间、线上三页核实结果（每页一行：URL + 见到的关键句 + HTTP 状态）。若某页未见改动，写明是哪页、看到了什么，不谎报上线。

## 红线

- 只提交上述 3 文件；不碰 silk-mill-audit；不提交 URL；不调 GSC/GA4；不改 GTM/DNS/广告；不碰 silk 以外项目；无凭据入文件。
- 本轮只做上线 + 线上核实，不开新任务；下一批工作（§3 面料页、§4 四平台）等 Muse 另发 INBOX。
