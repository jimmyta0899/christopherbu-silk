# INBOX v43 — A1/A2：GTM Submit + 过滤器置 Active（Jimmy 2026-12-09 15:52 指令）

## 背景
GSC/GA4 巡检（STATUS v74，`archive/gsc-ga4-decision-2026-12-09.md`）中 A1/A2 一直搁置：GTM Submit + filter 置 Active 没做，原因是固定出口 IP 没给。Jimmy 2026-12-09 15:52 指令：让 dsh 去弄。

## 任务
1. 找出需要过滤的固定出口 IP（本机/网络出口 IP，用于排除内部与自测流量，避免污染 GA4）。
2. 在 GTM 中建过滤规则：排除该固定出口 IP 的流量。
3. 提交 GTM（Submit），并将过滤器置为 Active。
4. 验证：过滤器已 Active，GTM 已提交，无错误。

## 规则
- IP 必须真实，从本机/网络查到，不许猜、不许编、不许用占位符。
- 只动 GTM 配置，不动站代码、不动其他 GTM 设置。
- 不写 key、不写密码、不 force push、不改 remote。
- 回执先写版本号（已读 INBOX v43），再写结果。

## 交付
STATUS 回执写明：
- 用的 IP 是什么（从哪查到的）
- 过滤规则内容
- GTM 提交状态
- 过滤器是否 Active
- 如 IP 查不到或 GTM 进不去，写明卡在哪一步、缺什么。
