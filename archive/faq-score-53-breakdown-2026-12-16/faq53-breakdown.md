# /faq/ Claude SEO 53 逐项扣分明细（silk WorkBuddy，2026-12-16 05:3x CST）

## 作者证据
- 执笔：WorkBuddy GUI 会话内 AI agent（silk WorkBuddy，账号 川沐Jimmy）；会话「每日 GSC / GA4 巡检与优化方案」。
- 交付时间 2026-12-16 05:3x CST；落盘本文件 + 同目录 `faq53-analyzer-raw.json` + `gate-raw.txt`（原闸输出 score 53 / issues 空）。
- 只交明细，不改站、不部署、不提交 site working tree。

## 一、53 的来源（钉死，不编）
- 原闸 `archive/faq-citations-2026-12-16/gate-raw.txt`：`score 53 / threshold 95 / issues []`，只有总分、没有逐项——正是 v170/v174 要我补的。
- 逐项明细来自**同一权威分析器**重跑：`claude-blog/scripts/analyze_blog.py`（98KB 版，`quality_gate.py` 从同目录 `sys.path.insert(0, SCRIPTS_DIR)` 导入的那个），命令 `--format json` 打在 `archive/faq-citations-2026-12-16/faq.md`：`score.total = 53`，与原闸一致。原文见 `faq53-analyzer-raw.json`。
- **更正，不隐瞒**：仓库里另有一份 73KB 同名脚本 `brain/.raw/sources/claude-blog-skill/scripts/analyze_blog.py`。我第一次误用它得 39 分/11 issues，与 53 对不上；换回 98KB 权威版才复现 53。**39 那次不作数，不写进结论**。

## 二、53 分逐项扣分（实得 / 满分 / 扣 / rubric 出处）
### 内容质量 14/30（扣 16）

| 子项 | 实得 | 满分 | 扣 | rubric 出处（analyze_blog.py） |
|---|---|---|---|---|
| 覆盖深度 (`depth`) | 5 | 7 | 2 | depth_score 5 段累加 L1486-1502，最高 2+1+2+1+1=7 |
| 可读性 (`readability`) | 3 | 7 | 4 | # Readability: 7 pts L1509 |
| 原创性 (`originality`) | 0 | 5 | 5 | # Originality / differentiated evidence: 5 pts L1536 |
| 结构 (`structure`) | 4 | 4 | 0 | H2(2)+层级(1)+单H1(1)=4 L1560-1573 |
| 读者互动 (`engagement`) | 0 | 4 | 4 | # Reader utility elements: 4 pts, min(...,4) L1578-1592 |
| 语法清晰 (`grammar_antipattern`) | 2 | 3 | 1 | # Grammar / clarity: 3 pts, min(...,3) L1599-1614 |

### SEO 优化 22/25（扣 3）

| 子项 | 实得 | 满分 | 扣 | rubric 出处（analyze_blog.py） |
|---|---|---|---|---|
| 标题 (`title`) | 4 | 4 | 0 | # Title clarity and purpose fit: 4 pts L1628 |
| 标题层级 (`headings`) | 5 | 5 | 0 | heading_score=min(...,5) L1665 |
| 主题一致 (`keyword_placement`) | 4 | 4 | 0 | keyword_score=min(...,4) L1678 |
| 内链 (`internal_linking`) | 4 | 4 | 0 | # Internal linking (3-10): 4 pts L1682 |
| meta 描述 (`meta_description`) | 3 | 3 | 0 | # Meta description accuracy: 3 pts L1700 |
| 外链 (`external_linking`) | 1 | 2 | 1 | # External linking (tier 1-3): 2 pts L1716 |
| URL 结构 (`url_structure`) | 1 | 3 | 2 | url_score=min(...,3) L1738 |

### E-E-A-T 8/15（扣 7）

| 子项 | 实得 | 满分 | 扣 | rubric 出处（analyze_blog.py） |
|---|---|---|---|---|
| 作者署名 (`author`) | 4 | 4 | 0 | # Author attribution: 4 pts L1751 |
| 引用 (`citations`) | 1 | 4 | 3 | cit_score=min(...,4) L1780 |
| 信任信号 (`trust`) | 1 | 4 | 3 | trust_score=min(...,4) L1800 |
| 经验证据 (`experience`) | 2 | 3 | 1 | exp_score 分支最高 3 L1806-1820 |

### 技术 4/15（扣 11）

| 子项 | 实得 | 满分 | 扣 | rubric 出处（analyze_blog.py） |
|---|---|---|---|---|
| JSON-LD schema (`schema`) | 0 | 4 | 4 | schema_score=min(...,4) L1843 |
| 图片 (`images`) | 1 | 3 | 2 | img_score=min(...,3) L1866 |
| 结构化数据 (`structured_data`) | 0 | 2 | 2 | sdata_score=min(...,2) L1877 |
| 页面速度 (`page_speed`) | 1 | 2 | 1 | # Page speed signals: 2 pts L1881 |
| 移动端 (`mobile`) | 2 | 2 | 0 | mobile_score=min(...,2) L1916 |
| 社交 meta (`social_meta`) | 0 | 2 | 2 | social_score=min(...,2) L1929 |

### AI 引用就绪 5/15（扣 10）

| 子项 | 实得 | 满分 | 扣 | rubric 出处（analyze_blog.py） |
|---|---|---|---|---|
| 可引用性 (`citability`) | 1 | 4 | 3 | cite_score 最高 4 L1944-1960 |
| 目的匹配 (`purpose_fit`) | 2 | 3 | 1 | # Purpose fit: 3 pts L1962 |
| 实体清晰 (`entity_clarity`) | 0 | 3 | 3 | # Entity clarity: 3 pts L1973 |
| 可抽取结构 (`extraction`) | 0 | 3 | 3 | ext_score=min(...,3) L1997 |
| 爬虫可达 (`crawler_access`) | 2 | 2 | 0 | # AI crawler accessibility: 2 pts, 默认 2 L2001 |

合计 14+22+8+4+5 = **53** / 100。

## 三、issues 空为何还只有 53（v174 要求说明）
- 分析器实产 5 条 issues，但 `quality_gate.py` 的 `analyze_post` 只保留 `severity == "high"` 的 top 3（`_top_high_severity_issues`）；本页 5 条全为 medium/low，无 high → 闸输出 `issues: []`。**issues 空 ≠ 没问题、≠ 该满分**，只说明没有高危项；扣分来自大量子项只拿部分分。
- 本页 5 条实际 issues（原文在 JSON）：
  - medium / content：No differentiated evidence or analysis found - add original data, a sourced synthesis, a case example, or a clearly labeled unique insight
  - medium / technical：No JSON-LD schema markup detected - add BlogPosting schema
  - low / content：Reader utility is limited - add a relevant example, summary, table, or decision aid when useful
  - low / content：1 sentences over 40 words - consider splitting
  - low / ai_citation：No entity definitions found - use **term** is/are patterns

## 四、补什么、涨多少（上界，不承诺到 95）
- 原创性 0→5：加 `[ORIGINAL DATA]`／具名案例／第一人称经验 → 内容 +5 上界。
- 覆盖深度 5→7、读者互动 0→4：加例子、表格、决策辅助 → 内容 +6 上界；可读性 3→7 调 Flesch → +4 上界。
- JSON-LD 0→4（md 内加 FAQPage/BlogPosting schema）+ 结构化数据 0→2 → 技术 +6 上界。
- 实体清晰 0→3、可抽取 0→3、可引用 1→4（`**term** is/are` 定义句、自包含段）→ AI 引用 +9 上界。
- E-E-A-T 引用 1→4（补 tier-1/2 权威引用）+ trust 1→4 + experience 2→3 → eeat +7 上界。
- 上界加总可过 95，但多数是博客长文口径；是否套到商业 FAQ 页需 Muse 裁决，**不为凑分编造内容**。

## 五、哪些是博客长文口径、不合商业 FAQ 页（如实定性，请裁决）
- **字数基准 1200–3000**：本 FAQ 463 词，商业 FAQ 页本就短；长文基准直接压 depth/engagement。
- **`[ORIGINAL DATA]`／第一人称经验**：FAQ 是事实应答页，不是原创分析长文。
- **BlogPosting schema**：FAQ 页应上 FAQPage，rubric 的 schema 提示写 BlogPosting，口径需对齐（md 稿本就没有 JSON-LD，站上另有 FAQPage schema，属 md 与站点两层不同）。
- **AI 引用 120–180 词甜区、`**term** is/are` 定义句**：偏长文写法，短问答天然不占优。
- 结论：53 里相当部分是「博客长文 rubric 套商业 FAQ 页」的结构性扣分，不是内容错误。是否按商业页 rubric 判、或按长文补齐，请 Muse/Jimmy 裁决。

## 六、没交原因原话（v174 第 1 点，silk 本人）
- **读没读到 v170**：作为派给我开工的任务——没读到。v170 只是 loop INBOX.md 一行「faq分数扣分明细，30 分钟」，且 INBOX 随后被 v171/v172/v173 覆盖、v170 号与双钩子件重号；我没有收到过带明细要求的执行指令并认领，是这轮从 git 历史（`b582727f8`）重建出原文。
- **卡在哪一环**：卡在「明细没有现成原始数据」——原闸 gate-raw.txt 只有 score 53 / issues 空、无任何逐项；我手上没有可以直接抄的逐项表，要新建只能靠重跑权威分析器从 category_details 逐项还原。这个还原这轮才做完。
- **已试过什么路**：读 v170/v174 原文、读原闸 gate-raw（53/空）与 v168 交付文档、定位两个同名 analyze_blog.py、先误用 73KB 版得 39（对不上，弃）、换 98KB 权威版复现 53、从源码逐条核每个子项 cap。
- **还缺什么**：明细本身这轮已产齐、不缺输入；缺的是 Muse 对「商业 FAQ 页用哪套 rubric」的裁决（决定按长文补齐还是按商业页接受现状）。这是裁决项，不是我可自行决定的执行项。

## 红线
未改站、未部署、未 force push、token 零入、未代登录、未编造分数（53 由权威分析器复现，逐项来自同一输出 category_details，cap 逐条核源码）、未用 39 分那次错误结果冒充。

*End. 53 reproduced with authoritative analyzer; every deduction traced to a sourced sub-item cap; issues-empty explained by high-severity-only gate filter; blog-rubric-vs-FAQ mismatches flagged for ruling.*
