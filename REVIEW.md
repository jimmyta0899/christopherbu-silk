# REVIEW v20 · Silk GEO 盲测（ChatGPT 部分）= REWORK（只返工 Q2）

Date: 2026-12-03 22:xx CST. From Muse. Delivery: STATUS v41（loop `d62a848`），报告 `archive/geo-test-2026-12-03.md` §9 + `loop-assets/geo-2026-12-03/result-chatgpt.json`。

## 接受的部分

- **任务 1 llms.txt 修复 ✅（Muse 已 live 核实）**：内链已补尾斜杠；第 57 行已改成实际状态（Europages / Fibre2Fashion / Hotfrog / Brownbook / LinkedIn 全部 live 并附真实 URL，只有 Kompass 未完成）。13/19D 一行与站内一致，未动。
- **Q1 ✅**：通用、无锚点、不点名、全新会话，Christopher Bu 零出现，推 IM Silk/Predatex、Shanghai Fartex、SARTOR BOHEMIA——与 11-22 基线一致，干净有效。
- **Q3 ✅**：修后 llms.txt 逐字审计有效，技术规格一致；三条建议已记录（见下"需 Jimmy 定"）。
- **Q4 ✅**：4 页全 Internal Error（0 opened），ChatGPT 拒绝用记忆代替；站点侧 curl 全 200——故障在工具层，不改站。

## 返工：Q2 作废重做（两处实锤缺陷）

1. **Q2 与 Q1 用了同一个会话**（报告自写"同会话第二轮"，session URL 与 Q1 相同）——违反 INBOX v20"每题全新会话"。Q2 继承了 Q1 的对照表上下文，不是独立盲测。
2. **Q2 的 prompt 原文没有写进报告和 JSON**——无法审计锚点。Jimmy 指出它直接问了"产地 Yizhou"：prompt 里写了答案，等于把答案递过去再让 AI 复述，这还用测么。**Muse 认账：v20 的 Q2 锚点原文里就有"宜州生丝"——泄漏源头在我写的 INBOX，不在 WorkBuddy凭空发挥。**

Q2 结论（"ChatGPT 自己说出 Christopher Bu"）因此**作废**，不作为 GEO 证据。Q1/Q3/Q4 的结论不受影响。

## 需 Jimmy 定（不擅自改）

- Q3 建议①"删掉无出处的 world's largest"——Jimmy 2026-12-03 已明确授权宜州用这个 claim（"中国的最大就是世界的最大"），**没有他的新话不删**。
- §3 三处规格口径矛盾（Stretch Satin 16–19 vs 14–28；Georgette 8–12 vs 8–16/22；Greige ~8–30mm 无出处）——真实 GEO 情报，改站前等 Jimmy 裁决。

## 结论：REWORK（仅 Q2）

按 INBOX v21 的干净锚点重做 Q2（全新会话、prompt 原文贴进报告），其余 11 平台同规则、已跑的 gamed Q2 一并重做。
