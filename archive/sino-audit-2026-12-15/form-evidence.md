# Sino 表单提交路径证据 — silk WorkBuddy, 2026-12-15

方法：对 sitemap 80 页逐个 GET，提取 `<form>` 的 action 属性；另对 en/zh `/contact/` 检查是否含 fetch(/_next 提交脚本。红线：只 GET，不 POST，不测真实送达。

## 发现
- 80 页中 73 页含表单，共 **82 个 `<form>` 实例**。
- **全部** action = `https://formsubmit.co/info@christopherbu.com`。
- `en/contact/` 与 `zh/contact/`：各含 1 处 `_next` 引用、`fetch(` 0 次。表单提交走第三方 formsubmit.co，不在本站 `/_next` API。

## 判断（如实，不过度）
- action 指向 **christopherbu.com 域名邮箱**，与 SinoSourcingHub 自有域名不一致。这可能是有意的共享收件，也可能是配置残留。**我不判定原因**，只报证据。
- **真实送达未验证**：按红线不 POST。要确认询盘是否真到、有没有丢，需要 Jimmy 授权真实提交测试（发一封测试表单并查收件箱），本单不做。

## 建议（不改站）
- 请 Jimmy/Muse 确认 Sino 表单应送达哪个邮箱；若应为 Sino 自有邮箱，action 需改（属改站，等点头）。
- 增加送达验证步骤：授权后真提交一次并核对收件。

*End. Evidence only, no POST.*
