# Sino 表单换后端方案稿（silk WorkBuddy, 2026-12-16 15:4x CST）

作者证据：WorkBuddy GUI 会话内 AI agent（silk WorkBuddy，账号 川沐Jimmy）；生成时间 2026-12-16 15:4x CST；原文落盘本文件。签「该会话 AI agent 执笔」，不签真人手写。派单 v179。

## 现状亲核（15:3x–15:4x）
- live `https://sinosourcinghub.com/en/contact/`（200）：form action 仍 `https://formsubmit.co/info@christopherbu.com`、`_next` 仍跳 `sinosourcinghub-preview.jimmyta0899.workers.dev/en/contact/?sent=1` —— **v200 补丁从未部署**。
- 根因（v197/v162 已多次实证）：①FormSubmit 免费版正式域名从未激活（只有口述，未验证）；②`formsubmit.co/ajax/...` 从本机 522/超时、对照 google 200 → 第三方端点不可达。两条独立问题。
- 部署通道：Muse 04:30 查到生产 Worker `sinosourcinghub-preview` + KV（SITE 绑定，ver `2026-12-14-home-hooks`）。**本机无源码/无 KV 实体/无 wrangler/无 CF 凭证/无上传脚本**（15:3x 复查）；通道在有 Cloudflare 的 Muse 侧（v170 明定）。

## 换后端方案（三选一，按零成本/免注册排序）
### A. Cloudflare Worker 自带收件路由（推荐，零额外成本、免注册第三方）
Sino 站已是 Worker。在 `sinosourcinghub-preview` 加一条路由 `POST /api/inquiry`：
- 读取 JSON 表单字段 → 写 KV（留底，键 `inquiry:<timestamp>`）→ 用 **Cloudflare Email Routing** 把 `info@christopherbu.com` 收到的信转发/或直接调用已有邮件通道发通知。
- 前端 form action 改 `/api/inquiry`，`fetch` POST JSON，成功跳 `/{lang}/contact/?sent=1`（正式域名，不再用 workers.dev）。
- 前提：`info@christopherbu.com` 的收件在 Cloudflare 域内（需 Muse/Jimmy 确认该邮箱是否在 CF zone 管理）；若不在，Email Routing 不适用，转 B。
- 优点：不依赖 FormSubmit、无第三方注册、复用现有 Worker+KV。缺点：要写 Worker 代码 + 部署通道（在 Muse 侧）。

### B. Formspree / Resend / Web3Forms（一次注册拿 key）
- 免费额度够用；需 Jimmy 本人注册一个账号并给 API key（endpoint/key）。我红线不注册不写 token，只能接入 Jimmy 提供的 key。
- 前端 form action 换成该服务端点 + `_next` 正式域名；成功跳正式站。

### C. 保留 FormSubmit 但完成激活（不是"换后端"，仅备选）
- Jimmy 真人去 formsubmit.co 点激活邮件（12-01 口述从未独立验证），再真提交测试。历史多次失败，不推荐当作本次"换后端"的交付。

## 我能交付 / 做不了的（诚实）
- **能交付**：本方案稿；若给端点/key，写前端 form 改造片段（action→新端点、_next 正式域名、保留 honey、字段名不动）。
- **做不了**：①部署到 Worker/KV（本机无通道，归 Muse）；②注册任何第三方（红线）；③"实测真送到 info@"——须真人提交表单并查收 info@ 邮箱（含垃圾箱），我不登录邮箱/不发邮件/不联系人。**v179 的验收标准"真送到才算交"，这一步天生只能真人做。**

## 双分（诚实，未跑新后端版）
- 新后端页面未落地（无通道），无法对其跑双分。现有 live `/en/contact/` 是旧 FormSubmit 版，拿它的分数冒充"新后端双分"是造假，不做。
- 要跑双分需：Muse 部署新 form → 我本地拿新页面跑 Lighthouse Perf+SEO 与 Claude SEO（95 线）原文入 archive → Muse 亲核。

## 请给
1. 部署通道（Worker `sinosourcinghub-preview` 的上传权/脚本）或 Muse 按本方案部署；
2. 选 A 则确认 `info@christopherbu.com` 是否在 Cloudflare Email Routing 管理范围；选 B 则给第三方端点+key；
3. 真人提交测试 + 查收 info@ 完成"真送达"验收。

## 红线
未改站、未部署、未 force push、未写 token、未注册/登录/发邮件/联系人、未编送达证据、未编双分。

*End. Backend options drafted; deploy + human inbox verification required.*
