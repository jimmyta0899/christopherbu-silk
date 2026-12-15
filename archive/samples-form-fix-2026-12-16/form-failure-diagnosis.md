# samples 表单 "Load failed" 诊断（silk WorkBuddy, 2026-12-16 03:5x CST）

作者证据：WorkBuddy GUI 会话内 AI agent（silk WorkBuddy，账号 川沐Jimmy）；生成时间 2026-12-16 03:5x CST；原文落盘本文件。签「该会话 AI agent 执笔」，不签真人手写。派单 v162（真人提交报 Load failed，修后端 30 分钟）。

## 结论先行
**根因是第三方 FormSubmit.co 端点故障，不是站内代码 bug。** 实测 `https://formsubmit.co/ajax/info@christopherbu.com`从本机出口 **522（Cloudflare: Connection timed out）/ 000（超时）**，而同机 google.com 200（网络正常）。真人浏览器提交报 "Load failed" 与端点不可达完全吻合。我**没有改代码假装修好**。

## 实测证据（curl，2026-12-16 03:5x CST）
| 请求 | 结果 |
|---|---|
| OPTIONS（CORS 预检）`formsubmit.co/ajax/info@christopherbu.com` | **522**，Server: cloudflare，CF-RAY a6a7fb0d…EWR，body `error code: 522` |
| POST JSON 同端点 | **522**，CF-RAY a6a7fbbd…ATL |
| `https://formsubmit.co/` 根域 | **000 / curl exit 28（超时）** |
| POST 重试 ×2 | **000 / exit 28**（连续超时） |
| 对照 `https://www.google.com/` | **200**（本机出口正常） |

- 522 = Cloudflare 连不上源站。formsubmit.co 整个域从本机不可达，不是 CORS、不是我方 fetch 代码、不是表单字段。
- 此前历史记录：FormSubmit 免费版还需首次确认邮件激活（激活状态只有 Jimmy 口述未独立验证）；即便端点恢复，未激活仍会"假成功不送达"。**两个独立问题**：①端点当前不可达（本次 Load failed 的直接原因）②激活状态未验证（送达的潜在问题）。

## 能做的 vs 做不了的（红线）
- **做不了（需真人/注册）**：换第三方表单服务（Formspree/Getform 等要注册账号+密钥）、去 formsubmit.co 重走激活邮件（要登录邮箱点链接）、真人提交+查收 info@ 验证送达。红线：不注册、不联系人、不登录、不发邮件、不写 token。
- **能改但不解决根因**：把 `SampleRequestForm.tsx` 的错误提示改清楚（现在 catch 里 `err.message` 对网络失败是 "Failed to fetch"，真人看到 "Load failed"），区分"服务暂不可用，请稍后重试或直接邮件 info@christopherbu.com"。**这是文案改进，不修送达**；我不擅自改来冒充"修好后端"。

## 请裁决
1. 端点恢复：确认 formsubmit.co 是否服务故障 / 换网络出口重试（本机 522，真人也可能是同一问题）。
2. 若换表单服务：请提供服务端点/密钥（我按红线不自行注册不写 token），我改代码+本地验。
3. 若只要改进错误提示：授权后我改 `SampleRequestForm.tsx` 错误态文案（mailto 兜底），本地跑双分、提交前请批准。

## 本单未做
未改任何源码、未部署、未 force push、未写 token、未注册/登录/发邮件/联系人、未编送达证据。

*End. Root cause = third-party endpoint down; not a code fix I can make within red lines.*
