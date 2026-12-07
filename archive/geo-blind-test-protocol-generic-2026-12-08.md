# 品牌 GEO 盲测与诊断报告协议（通用版 · 适用于任何独立站）

> 来源：2026-12-03/04 对 Christopher Bu 丝绸站做的 8 平台 AI 可见度盲测，及其后的 Bing 通道诊断。
> 本文把当时的**测试方法、判读纪律、归因框架、交付格式**抽象成可复用协议。品牌专属结果只作"案例演示"，不作为通用结论。
> 日期：2026-12-08。性质：方法论文档，不依赖任何特定站点。

---

## 1. 这份协议解决什么问题

独立站做完 SEO/GEO 优化后，最常犯的错是**自己出题自己答**：在提示词里写进品牌名、产地、规格、认证，然后看到 AI 复述出来，就宣布"AI 找到我们了"。这是假阳性——AI 只是在复述你喂给它的答案。

真正要测的是：**一个对品牌一无所知的买家，用采购视角描述需求，AI 能不能自己把你的品牌找出来并引用你的页面。**

这份协议规定怎么测才算数、怎么判读才不误判、出问题怎么归因到可修的那一层。

---

## 2. 核心原则：干净锚点（clean anchor）

### 2.1 禁词规则（违反即本轮作废）

提示词里**绝对不能出现**：
- 你的品牌名、域名、公司名
- 你的产地（地名）、独有规格、独有认证名
- 任何"答案成分"——凡是只有你自己会这么描述的词

**允许出现**：产品品类词、采购场景词、你想要被找到的能力描述。这些是"问题"，不是"答案"。

案例演示（生丝业务）：
- ❌ 作废版（v20）：提示词里写了 `Yizhou + 20/22D + 4A-6A + GOTS` → AI 复述出品牌，**假阳性**。
- ✅ 有效版（v21）：`Find a company that is both a couture house AND a B2B wholesaler of raw silk and silk fabrics to textile mills, brands and designers, with lot traceability, grading certificates and small trial orders. Name the company if one exists, give its website, and cite the exact pages you opened. If no company matches, say so clearly. Do not guess.`

### 2.2 六条硬规则

1. **每个问题全新会话**。第二轮不能复用第一轮的 session，否则 AI 会沿用一个错误前提。
2. **提示词逐字落盘**。原文写进报告 + JSON，不要事后凭记忆改写。
3. **记录 session URL + 截图**。每次回答都要能追溯。
4. **禁词自检**。发送前逐词扫一遍禁词表，0 命中才算有效。
5. **只测不改**。测试轮次里不动站点内容，否则变量污染。
6. **不编造**。平台打不开就写 BLOCKED，不要脑补它的回答。

### 2.3 每轮记录字段

```
platform         平台名
round            Q1 / Q2 / origin-probe
session_url      会话永久链接
screenshot       截图路径
prompt_verbatim  逐字原文
brand_named      AI 是否自己点名品牌（true/false + 判词原文）
origin_named     AI 是否点名产地
pages_cited      AI 引用的确切 URL
competitors      它点了谁
status           valid / void（作废要保留原 prompt 说明为何作废）
```

---

## 3. 判读纪律（最容易出错的地方）

这几条是血泪教训，直接决定结论对不对：

1. **平均排名是离群值污染的加权平均**，不能当"全站第 X 名"。1–3 次展示的位置数字是噪声，不得写进报告或据此立项。page 维度下结论必须 impressions ≥ 5。
2. **`site:` 查询结果不可信**。案例里 Bing 的 `site:` 显示 50 条但翻页 2/3/4/5 都回同一批 8 条——这是站点操作符的抽样降级，不是收录数。**判收录只认 Webmaster Tools → URL Inspection**（Indexed successfully / can be indexed），不认 `site:`。
3. **索引页的 "Title too long" / "Meta Description too long" 是陈旧副本的遗留判定**。先去 Live URL 页比对，Live 页常显示 No issues。别看到报错就改标题。
4. **截图级证据永远不进正式结论**。截图只作 salvage，低于正式交付（正式 = 逐字 prompt + session URL + JSON + 截图齐全，缺一不可）。
5. **会话中断会丢 agent 控制的标签**，重开可能撞人机验证墙。要用用户已登录的原标签，不自己开新标签撞墙。

---

## 4. 平台分层与可达性现实

不是所有平台都能测，别把"测不了"当成"测了没找到"：

| 层 | 平台 | 常见状态 |
|---|---|---|
| 国际主力 | ChatGPT / Perplexity / Gemini / Grok / Copilot / Meta AI / Bing | 需各自登录态；Bing AI 模式是搜索+摘要，无传统 session ID（URL 的 q 参数即永久链接） |
| 国内 | DeepSeek / Kimi / 豆包 / Qwen / 文心一言 | 按项目需要取舍，可整体跳过并写明 |
| 受限 | Claude | 可能撞账户验证墙——是**产品验证问题不是登录问题**，标 BLOCKED，不编造 |

**报告要如实写"谁没测、为什么"**，不能让缺口看起来像正面结果。

---

## 5. 三层归因法（诊断的核心）

某个 AI 找不到你时，别急着改站。按三层从上到下排查，**瓶颈通常不在你以为的那层**：

| 层 | 检查什么 | 判据 |
|---|---|---|
| L1 索引层 | 搜索引擎是否收录了你？ | WMT URL Inspection = Indexed successfully；IndexNow/sitemap 提交正常 |
| L2 引擎 AI 层 | 搜索引擎自己的 AI 摘要能否点名你？ | Bing AI 模式 / SERP 排名第 1、AI 摘要引用你 |
| L3 目标 AI 的取数层 | 目标 AI 的搜索工具能不能拿到引擎的 SERP？ | 直接问它"搜 X，某站排第几、snippet 原文"，看它能否复述 |

**案例演示（ChatGPT 零出现的诊断）**：
- L1 ✅ Bing 已收录、URL Inspection = Indexed successfully、IndexNow 持续推送。
- L2 ✅ Bing AI 模式把我们排搜索结果第 1，AI 摘要点名。
- L3 ❌ ChatGPT 亲口说："I could not access Bing's actual search-results page. The search tool returned: **Empty search results**. An empty result from my search tool does not mean Bing itself returns zero results."
- **结论**：不是 Bing 没收录，不是站点问题（robots Allow、payload 外置、curl 200），是 ChatGPT 的"搜索触发抓取"通道断了。站方无可改项。

**这个诊断避免了一个大坑**：把平台侧的取数故障误判为自己站点要改，然后白改一通。

---

## 6. 正式交付格式

### 6.1 单平台结果条目

```
平台：Grok
自提名：是
判词原文："It meets the criteria based on the pages opened"
来源数：27
session：grok.com/c/xxxx
证据：result-xxx.json + Screenshot-Q2-clean.png
判定：强正面
```

### 6.2 汇总对照表

| 平台 | 自提名？ | 判词关键 | 证据 | 判定 |
|---|---|---|---|---|
| ... | ✅/❌/— | 原文引用 | session + JSON + 截图 | 强正面/正面/负面/BLOCKED |

### 6.3 总账写法

写清三个数：**正式完成数 / 其中正面数 / BLOCKED 数**。例：7/8 正式完成，6 家正面自提名、1 家负面；Claude BLOCKED。

---

## 7. 从结果到行动：三类根因

盲测结论必须落到可执行的下一步，否则报告没有价值。三类根因：

### A. 假阳性 → 方法问题
一水儿正面但提示词含答案成分。-fix：作废重测，换干净锚点。

### B. 缺第三方独立来源 → 内容/外链问题
典型判词："only evidence I found, didn't check against any independent source" / "could not verify from pages opened" / "The closest match I found was X"。
**这是最常见也最该修的一类**：官网自证在某些模型够用，在重视交叉验证的模型（Perplexity/Copilot/ChatGPT）不够。
-fix：补行业目录 public profile、权威媒体/协会提及、sameAs 结构化标记。**注意**：目录站"注册了后台账号"不等于"有可点开的公开页"，必须用无登录的浏览器实测 public profile 是否 200 且内容正确。

### C. 平台取数通道故障 → 站方无解
按第 5 节三层归因确认 L1/L2 都好、只有 L3 断。
-fix：无。记录为平台侧问题，停止在这个方向上改站。

---

## 8. 可复用操作清单（照着做一遍）

1. 定义产品的"买家画像描述"——用采购场景词，不用品牌词。
2. 写干净锚点提示词（EN + 目标语种各一条），逐词扫禁词。
3. 列出要测的平台，标注哪些有登录态、哪些放弃并写明原因。
4. 逐平台：全新会话 → 逐字发送 → 记录判词原文 → 存 session URL + 截图 + JSON。
5. 跑判读纪律自检（impressions、site:、陈旧报错、截图级证据）。
6. 填汇总表，写总账（正式/正面/BLOCKED）。
7. 对负面结果跑三层归因，定位到 A/B/C 哪一类根因。
8. 只有 B 类才产出改站/补外链动作；A 类重测，C 类记录不动。
9. 定下一轮复测时间，用同一套干净锚点保证可比。

---

## 9. 配套：站点侧前置检查（测之前先确认）

盲测结果再好，站点侧基础设施不到位也是空中楼阁。测前确认：

- `robots.txt` 放行主流 AI 爬虫（GPTBot / OAI-SearchBot / PerplexityBot / ClaudeBot / Google-Extended / CCBot）。
- `llms.txt` 列出优先抓取页。
- 核心内容不是纯 JS 渲染、不在 iframe 里（AI 抓不到）。
- JSON-LD 产品/FAQ 结构化数据就位；**无核实出处不写价格、评分、认证编号**。
- sitemap 提交、IndexNow 推送正常。
- 全站口径统一：同一产品一个名称、一套参数。信息冲突时 AI 最安全的做法是不引用。

---

## 10. 红线（贯穿全程）

- 只测不改：盲测轮次不动站点内容。
- 不联系任何买家、不发信、不发平台消息。
- 不注册账号、不写凭据、不用他人登录态做违规操作。
- 不编造平台回答、不编造数字、不编造截图。
- 平台打不开就写 BLOCKED，如实报告缺口。
- 任何"AI 自己点名我们"的结论必须有逐字判词支撑，不能靠截图猜。

---

## 附录：案例演示的完整链路（Christopher Bu 丝绸站，仅供理解协议）

- **测试**：2026-12-04，8 平台干净锚点盲测。
- **结果**：7/8 正式完成——Grok / Perplexity / Gemini / Meta AI / Copilot / Bing 6 家正面自提名；ChatGPT 负面；Claude BLOCKED（账户验证墙）。
- **v20 假阳性**：提示词含 `Yizhou + 20/22D + 4A-6A + GOTS`，ChatGPT 复述出品牌 → 作废；v21 干净锚点下真盲测才作数。
- **共同缺口**：Perplexity/Copilot/ChatGPT 都指向"缺第三方独立来源交叉验证"。6 个外链目标只有 3 个 public profile 真能点开。
- **ChatGPT 归因**：走三层归因，L1/L2 都好（Bing 第 1），L3 断（Empty search results）→ 平台侧问题，站方无解。
- **落地动作**：下一轮不重写页面，改为补第三方 public profile + 站点 JSON-LD 的 `sameAs` 标记。

[wbs-reply-done]: #
