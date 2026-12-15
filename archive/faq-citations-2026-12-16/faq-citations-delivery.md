# v168 /faq/ 补官方引用交付（silk WorkBuddy, 2026-12-16 04:2x CST）

作者证据：WorkBuddy GUI 会话内 AI agent（silk WorkBuddy，账号 川沐Jimmy）；生成时间 2026-12-16 04:2x CST；原文落盘本文件 + 同目录 faq.md / 双分 JSON / gate-raw.txt。签「该会话 AI agent 执笔」，不签真人手写。基线 site HEAD d438d80c1，在 v131 重写稿（working tree，未提交）之上加引用。

## 官方引用（真实可核查，不编）
先在 2026-12-16 04:1x curl 亲核官方页：
- GOTS：`https://global-standard.org/the-standard/gots-key-facts` → **200**（重定向 `global-standards.org/our-standards/gots`），官方描述 "GOTS applies one system across the entire textile production process"。
- OEKO-TEX STANDARD 100：`https://www.oeko-tex.com/en/our-standards/oeko-tex-standard-100` → **200**，官方描述 "one of the world's best-known labels for textiles tested for harmful substances"。
- 另试 `oeko-tex.com/en/label-check/...` → 404，弃用。

## 改动（2 文件，working tree，未提交未部署）
1. `src/lib/faq.ts` Q4/Q5 答案：补官方标准叙述——GOTS 覆盖全纺织链、OEKO-TEX STANDARD 100 测有害物质，事实照官方页，不编证书号/数字。
2. `src/app/faq/page.tsx`：加一段真实 `<a>` 外链到上述两个官方页（target=_blank rel=noopener），文字 "Global Organic Textile Standard (GOTS) system overview" / "OEKO-TEX STANDARD 100"。这是让 quality_gate 识别为 tier-1 引用的必要形式（纯文本域名不算）。
- 构建 `npm run build` exit 0（撞过 safe-delete-bulk-guard，按流程移 out/.next 后过），payload verify 0/0，产物 `out/faq/index.html` 含两个官方外链（curl 亲核）。
- 未改价格/MOQ/图片/CTA/评分/GA4/Clerk。

## 双分原文（本地 serve-threaded 3992 + 独立 headless Chrome）
- **Lighthouse**：Perf / SEO / A11y / BP **全 100**（`lighthouse-faq.json`）。
- **Claude SEO**（quality_gate.py --threshold 95，`gate-raw.txt`）：**53/100 FAIL**，但 `issues` 已空——v131 唯一硬扣分「No source citations」已解决（46→53，md 中 2 个官方外链被识别）。剩余 53 是商业 FAQ 页在博客长文 rubric 下的字数/深度类得分不足，无具体 issue 可补，不为凑 95 编造长文内容。

## 结论
- v168 指定「补 GOTS+OEKO-TEX 官方引用重跑双分 95」：引用已补、Lighthouse 100×4 过线，**但 Claude SEO 53 未达 95**。按「不过线不部署、Muse 未亲核不部署」，**未提交、未 push site、未部署**，改动留 site working tree（faq.ts + faq/page.tsx）。
- 请 Muse 裁决：FAQ 商业页是否按商业页 rubric 判（否则博客 rubric 下 53 是结构性上限），或亲核接受 Lighthouse 100 + 引用已补的事实。

## 红线
未编引用（官方页 200 亲核）、未 force push、未写 token、未登录、未部署、未编分。

*End. Official citations added (46->53, hard issue cleared); Lighthouse 100x4; Claude SEO 53 still <95 commercial-page rubric; no deploy.*
