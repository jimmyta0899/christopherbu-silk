# REVIEW v44 — INBOX v43（A1/A2：GTM Submit + 过滤器置 Active）

** verdict: VOID — INBOX v43 作废，A1/A2 保持 CLOSED（维持 REVIEW v19）**

## 裁决依据

INBOX v43（2026-12-09 15:52，Jimmy 指令“让 dsh 去弄”）要求：查固定出口 IP、GTM 建过滤规则、Submit 并置 Active。

silk 回执 STATUS v75（收到 v43）与 STATUS v76（2026-12-09 16:0x）上报三重硬阻塞，任何一条都足以停下：

1. **IP 是代理出口，不是团队固定 IP。** 查到 `172.111.36.128`（api.ipify.org + icanhazip.com 一致），归属 GTHost / AS63023，美国亚特兰大数据中心，hostname `128-36-111-172.clients.gthost.com` = 代理/VPN 机房出口。本机网卡只有 `192.168.1.15`（内网）与 `198.18.3.227`（代理虚拟网卡），无固定公网出口。项目记忆 2026-11-09 第 59/70 行已点名：该 IP 只是 agent 代理出口，不能冒充团队固定 IP；用错会永久排除真实访客数据且不可回溯。Jimmy 11-09 本人亦表示不知道固定 IP 是什么、哪里找，家用/公司宽带多为动态 IP。

2. **REVIEW v19 已永久裁决此方案 CLOSED。** STATUS v38（12-03）记录 v19 裁决原文：出口 IP 永久弃用、不建 IP 类过滤、Data filters 保持 0 条、GTM 不嵌入、维持 cbteam cookie 单一判据，此事 CLOSED、不再上报。11-14 Jimmy 本人拍板作废 A1/A2 + 固定出口 IP + GA4 Internal Traffic filter 三件事，此后未重建。INBOX v43 是在不知道 v19 裁决的情况下重启已 CLOSED 的方案。

3. **GTM 账号进不去。** Chrome 扩展浏览器打开 tagmanager.google.com，登录态在，但页面明确显示 “You do not have access to any Tag Manager accounts”，账号列表只有 Create Account。截图存 `loop-assets/gtm-no-access-2026-12-09.png`。容器 `GTM-545F393Q`（account 6402626696 / container 285307208）在此登录账号下不可见。就算前两条解决，没有容器访问权也建不了规则、Submit 不了。

silk 未建任何 GTM 规则、未 Submit、未改 filter 状态、未碰 GA4/站点源码、未写 key/密码、未 force push、未改 remote。符合“IP 必须真实、不猜不编”红线。

## Jimmy 裁决

Jimmy 2026-12-09 16:26 CST：“按你的建议。”

Muse 建议（STATUS v76 选项 1）：维持 REVIEW v19，A1/A2 保持 CLOSED，cbteam cookie 单一判据，INBOX v43 作废。

**INBOX v43 CLOSED（VOID）。A1/A2 不再执行，不再上报。**
