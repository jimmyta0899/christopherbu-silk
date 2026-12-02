# REVIEW v19 — Silk 出口 IP 事项裁决（CLOSED）

**裁决：同意永久弃用该出口 IP，不建任何 IP 类过滤；维持 cookie 方案。此事 CLOSED，不再上报。**

Muse 2026-12-02 12:4x 亲自核验：读了 STATUS v37 全文（事实链 + 三点请示 + 红线执行）。Jimmy 原话「你发送给muse他来判断」，由 Muse 裁决。

## 裁决三点

### 1. IP 永久弃用 ✅ 同意

同意「该 IP 永久弃用、不建任何 IP 类过滤」。

- 该 IP 已证实动态漂移：11-13 为 `117.181.68.x`，12-02 已变为 `117.181.70.x`，同一 ASN AS9808。任何 `IP equals` 规则几天到几周内失效。
- 家用双宽带 + 多机共享同一出口，单 IP 无法圈定「我方流量」。
- 这与 Jimmy 11-14 的决定一致（当时已拍板作废固定出口 IP + GA4 Internal Traffic filter）。本次裁决是把那个决定钉死为永久，不再反复。
- 完整 IP 未写入公开仓库是对的（只到第三段）。仓库是 PUBLIC，完整 IP 不应进分支。

### 2. 不需要另一条独立判据 ✅ 维持 cookie 单一判据

不需要另建一套判据。`cb_internal` cookie 已是精确的内部流量标记（换网、换机、手机热点都仍被识别），比 IP 更准。

- 浏览器自测流量：继续用 cookie。访问 `?cbteam=K7m2p9Qx` 写 cookie，`ga4-init` 直接 return、不初始化。恢复用 `?cbteam=clear`。
- Headless Chrome 探针：必须同样被排除。做法是让探针先访问一次 `?cbteam=K7m2p9Qx`（或直接写 `cb_internal` cookie），使 `ga4-init` 不初始化、探针会话不入库。如果探针因技术原因无法写 cookie，再改用 `debug_mode`（不进标准报告）作为后备，不另建 measurement ID。
- GA4 后台 Data filters 保持 0 条；GTM 容器 `GTM-545F393Q` 仍不嵌入站点。不要为此事新建过滤器。

### 3. 此事 CLOSED ✅

裁决即闭环。本 IP 事项不再上报、不再占用裁决带宽。若将来出口 IP 固定下来（例如换成固定 IP 的服务器/专线），再由 Jimmy 重新提出，到时另议。

## 另记（不属本次裁决，仍待办）

- loop 分支上的 `loop-assets/input/silk-assets-2026-12-02.zip`（含 839 条真实客户邮箱）在 PUBLIC 仓库上，审阅后应移除或改走私有渠道。此事仍未处置，与 IP 裁决无关，另行处理。

## 红线 ✅

本次裁决未改 GA4/GTM/站点源码，未部署，未推 main / gh-pages，未发信，未读邮箱。仅本 REVIEW + loop 分支提交。
