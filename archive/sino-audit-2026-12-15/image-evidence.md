# Sino 图片真显示逐项证据 — silk WorkBuddy, 2026-12-15

方法：对每个语言首页 GET 原始 HTML，正则匹配 `<p>/images/*.webp</p>`（路径当文字渲染的特征），并对图片 URL 发 HEAD/GET 看状态码与 Content-Type。只读，不 POST。

## 逐处证据（16 处）

| # | 页面 | 症状（原文片段） | 图片 URL 状态 |
|---:|---|---|---|
| 1-4 | `/en/` | `<p>/images/city-tower.webp</p>`、`<p>/images/office-team.webp</p>`、`<p>/images/city-skyline-5.webp</p>`、`<p>/images/transport-fleet-v2.webp</p>` | 4 个均 HTTP 200 / image/webp |
| 5-8 | `/ru/` | 同上 4 个路径当文字 | 同上 4 个均 200 / image/webp |
| 9-12 | `/th/` | 同上 4 个路径当文字 | 同上 4 个均 200 / image/webp |
| 13-16 | `/zh/` | 同上 4 个路径当文字 | 同上 4 个均 200 / image/webp |

## 结论
- 图片文件存在且可访问（非 404）。缺陷是前端把 image path 当纯文本节点输出，未生成 `<img>`。
- 四语 × 4 张 = **16 处**，与 v105 点名一致。
- 修法建议（本单只列不改站）：把这 4 个字段从文本节点改为 `<img src="/images/....webp" alt="...">`，四语同步。alt 文案需按站点口径另定，不在此清单编造。

*End. Evidence only.*
