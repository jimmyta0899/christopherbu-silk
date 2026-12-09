# INBOX v44 — 查 12-08 GA4 generate_lead 事件来源：是不是 Nirob 点的（Jimmy 2026-12-09 16:26 指令）

## 背景
GSC/GA4 巡检（STATUS v74，`archive/gsc-ga4-decision-2026-12-09.md`）中唯一实质变化：GA4 key_events 1→2，新增为 12-08 / generate_lead / lead_source=whatsapp_header / Direct，与当天 32-session Direct 尖峰同日。

Jimmy 2026-12-09 15:52 确认：12-08 前后业务 WhatsApp 没有真人消息（后纠正：Nirob 发了消息——12-08 05:34 发网站生丝规格页截图，及 "We are interested in purchasing 100% Mulberry Raw Silk Filament Yarn, 20/22D, 4A Grade" 询盘）。Jimmy 2026-12-09 16:26 指令：查这条 generate_lead 是不是 Nirob 点的，能不能看到从哪里点的。

## 任务
查 GA4 中 12-08 那条 generate_lead 事件（lead_source=whatsapp_header，来源 Direct）的明细，报告：

1. **地理位置**：国家、地区、城市（重点：是不是孟加拉国 / 达卡，Nirob 在达卡）。
2. **设备**：设备类别（手机/桌面/平板）、浏览器、操作系统。
3. **会话**：会话来源/媒介、着陆页、事件时间（精确到小时分钟，如有）。
4. **判断**：结合以上，是否可能是 Nirob 点的？还是明显不是（例如机房 IP、美国/中国、桌面端爬虫）？

## 规则
- 只读 GA4，不改站、不改 GTM、不改过滤器、不发信。
- 数字必须真实，从 GA4 读到，不许猜、不许编。读不到就写“读不到”，不许填。
- 不写 key、不写密码、不 force push、不改 remote。
- 回执先写版本号（已读 INBOX v44），再写结果。

## 交付
STATUS 回执写明：
- 该事件的国家/城市/设备/浏览器/时间
- 判断：是不是 Nirob 点的（是/不是/无法判断），及依据
- 如 GA4 里找不到该事件明细，写明查了哪里、为什么找不到。
