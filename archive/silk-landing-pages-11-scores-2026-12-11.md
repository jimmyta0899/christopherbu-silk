# Silk Landing Pages — 11 页 Lighthouse 跑分（2026-12-11）

> 跑分对象：`https://www.christopherbu.com/<slug>/` 线上生产 URL（非本地预览）。
> 结论先行：**11/11 页 Performance 全部 ≥95（97–100），SEO 全部 100；0 页未达标。**

## 跑分环境

| 项 | 值 |
|---|---|
| 跑分时间 | 2026-12-11 19:05–19:09（本机本地时间）/ 2026-12-12 00:05–00:09 UTC |
| Lighthouse | **13.8.0**（`npx lighthouse`） |
| Node | v26.13.1 |
| 浏览器 | 本机 Chrome（`C:/Program Files/Google/Chrome/Application/chrome.exe`），headless=new |
| 模式 | Lighthouse 默认移动端仿真 + 默认模拟节流（simulated throttling），每页跑 1 次 |
| 分类 | performance, seo, accessibility, best-practices |
| 复现 | `npx lighthouse "https://www.christopherbu.com/<slug>/" --chrome-path="C:/Program Files/Google/Chrome/Application/chrome.exe" --output=json --only-categories=performance,seo,accessibility,best-practices --chrome-flags="--headless=new --no-sandbox --disable-gpu"` |

## 分数总表（11 页）

| # | 页面 slug | URL | Perf | SEO | A11y | Best-Practices | 判定 |
|---|---|---|---|---|---|---|---|
| 1 | wholesale-mulberry-silk-fabric | https://www.christopherbu.com/wholesale-mulberry-silk-fabric/ | 97 | 100 | 100 | 100 | 达标 |
| 2 | wholesale-raw-silk-fabric | https://www.christopherbu.com/wholesale-raw-silk-fabric/ | 98 | 100 | 100 | 100 | 达标 |
| 3 | wholesale-silk-fabric-by-type | https://www.christopherbu.com/wholesale-silk-fabric-by-type/ | 100 | 100 | 100 | 100 | 达标 |
| 4 | wholesale-silk-yarn | https://www.christopherbu.com/wholesale-silk-yarn/ | 99 | 100 | 100 | 100 | 达标 |
| 5 | raw-silk-yarn-price | https://www.christopherbu.com/raw-silk-yarn-price/ | 99 | 100 | 100 | 100 | 达标 |
| 6 | mulberry-silk-fabric-price | https://www.christopherbu.com/mulberry-silk-fabric-price/ | 99 | 100 | 100 | 100 | 达标 |
| 7 | raw-silk-fabric-price | https://www.christopherbu.com/raw-silk-fabric-price/ | 100 | 100 | 100 | 100 | 达标 |
| 8 | mulberry-silk-yarn | https://www.christopherbu.com/mulberry-silk-yarn/ | 100 | 100 | 100 | 100 | 达标 |
| 9 | buy-mulberry-silk-fabric | https://www.christopherbu.com/buy-mulberry-silk-fabric/ | 99 | 100 | 100 | 100 | 达标 |
| 10 | buy-raw-silk-fabric | https://www.christopherbu.com/buy-raw-silk-fabric/ | 100 | 100 | 100 | 100 | 达标 |
| 11 | silk-fabric-manufacturers | https://www.christopherbu.com/silk-fabric-manufacturers/ | 99 | 100 | 100 | 100 | 达标 |

**汇总：Perf 达标 11/11，未达标 0/11；SEO 达标 11/11。** 所有页面 HTTP 落地为请求 URL 本身（无跳 404），document-title 审计均为 1。

## 核心指标（同一次跑分）

| # | 页面 slug | FCP | LCP | TBT | CLS | Speed Index | 总传输 |
|---|---|---|---|---|---|---|---|
| 1 | wholesale-mulberry-silk-fabric | 1.01s | 1.01s | 196ms | 0 | 2.03s | 669 KB |
| 2 | wholesale-raw-silk-fabric | 0.91s | 0.91s | 146ms | 0 | 2.18s | 645 KB |
| 3 | wholesale-silk-fabric-by-type | 1.01s | 1.01s | 60ms | 0 | 2.28s | 660 KB |
| 4 | wholesale-silk-yarn | 0.93s | 0.93s | 96ms | 0 | 2.15s | 665 KB |
| 5 | raw-silk-yarn-price | 0.99s | 0.99s | 81ms | 0 | 2.94s | 665 KB |
| 6 | mulberry-silk-fabric-price | 0.91s | 0.91s | 133ms | 0 | 2.17s | 659 KB |
| 7 | raw-silk-fabric-price | 1.00s | 1.00s | 55ms | 0 | 2.19s | 645 KB |
| 8 | mulberry-silk-yarn | 0.91s | 0.91s | 50ms | 0 | 2.27s | 665 KB |
| 9 | buy-mulberry-silk-fabric | 0.93s | 0.93s | 106ms | 0 | 2.33s | 660 KB |
| 10 | buy-raw-silk-fabric | 0.92s | 0.92s | 44ms | 0 | 2.17s | 645 KB |
| 11 | silk-fabric-manufacturers | 0.93s | 0.93s | 122ms | 0 | 2.23s | 673 KB |

## 每页扣分原因（未满 100 的页）

SEO / Accessibility / Best-Practices 11 页均为 100，无扣分。Performance 未满分的页，扣分仅来自两项共享审计，且均未把分数拉到 95 以下：

| # | 页面 slug | Perf | 扣分审计项 |
|---|---|---|---|
| 1 | wholesale-mulberry-silk-fabric | 97 | TBT 196ms（score 0.90）、Speed Index 2.03s（0.99）；另有未用 JS 约 28 KiB |
| 2 | wholesale-raw-silk-fabric | 98 | TBT 146ms（0.95）、Speed Index 2.18s（0.99） |
| 4 | wholesale-silk-yarn | 99 | TBT 96ms（0.98）、Speed Index 2.15s（0.99）；未用 JS 约 29 KiB |
| 5 | raw-silk-yarn-price | 99 | TBT 81ms（0.99）、Speed Index 2.94s（0.94，本批最高）；未用 JS 约 29 KiB |
| 6 | mulberry-silk-fabric-price | 99 | TBT 133ms（0.96）、Speed Index 2.17s（0.99）；未用 JS 约 43 KiB |
| 9 | buy-mulberry-silk-fabric | 99 | TBT 106ms（0.98）、Speed Index 2.33s（0.98）；未用 JS 约 47 KiB |
| 11 | silk-fabric-manufacturers | 99 | TBT 122ms（0.97）、Speed Index 2.23s（0.99）；未用 JS 约 26 KiB |

第 3/7/8/10 页 Perf=100，仅 Speed Index 约 2.2s（Lighthouse 该项仍给 0.99，属阈值内）。

各页共同的扣分来源（全站模板级、非单页）：
- **图片体积**：`/products/raw-silk-cocoon.webp` 约 322 KB，是每页最大单文件，images 总计约 386–415 KB。
- **共享 JS bundle**：`_next/static/chunks/*.js`，`unused-javascript` 各页估省 26–47 KiB。
- **web font**：两个 woff2 共约 61 KB。
- 无第三方脚本（third-party = 0），CLS 全为 0。

## P1 低分样本（perf=0.93）复核

| 样本 | Lighthouse | 时间(UTC) | Perf | 关键指标 |
|---|---|---|---|---|
| 旧样本 `p1-inline.json` | 13.7.0 | 2026-12-11 11:19 | **93** | FCP 992ms / LCP 1088ms / **TBT 0** / SI 2010ms / CLS 0.0033 |
| 旧样本 `rerun-p1.json` | 13.7.0 | 2026-12-11 11:15 | **93** | FCP 537ms / LCP 637ms / TBT 0 / SI 2730ms / CLS 0.0033 |
| 本轮重测 A `wholesale-mulberry-silk-fabric.json` | 13.8.0 | 2026-12-12 00:05 | **97** | FCP 1013ms / LCP 1013ms / TBT 196ms / SI 2031ms / CLS 0 |
| 本轮重测 B `test-p1.json` | 13.8.0 | 2026-12-12 00:05 | **100** | FCP 1158ms / LCP 1158ms / TBT 74ms / SI 1979ms / CLS 0 |

分析：
- 0.93 的两个旧样本 TBT 都是 0、LCP 0.6–1.1s，**并非加载受阻**；低分主要来自 **Speed Index 偏高（2.0–2.7s）+ Lighthouse 13.7.0 对 FCP/LCP 的评分曲线更严**（旧样本 LCP 1.088s 仅得 0.92）。
- 用当前 13.8.0 对同一 URL 重测两次，Perf = 97 / 100，**均 ≥95，0.93 无法复现**；差异来自 Lighthouse 版本评分规则变化 + 单次运行 TBT/Speed Index 噪声（本轮 TBT 在 74–196ms 间波动）。
- 结论：**P1 无需返工即可达标**。剩余可优化空间（非必需）是全局模板级的 322 KB LCP 图片、共享 JS 的 26–47 KiB 未用代码与 2 个 woff2；属站点级静态产物，不是单页文案/结构问题。**本轮未改动任何页面/资产/部署。**

## 总体结论

1. 11 个线上 URL 全部完成真实 Lighthouse 跑分，**Performance 97–100、SEO 100、Accessibility 100、Best-Practices 100，11/11 达标，无未达标页**。
2. 门槛（Perf ≥95 且 SEO ≥95）**全部满足**。
3. 旧样本 P1=0.93 经同 URL 重测为 97/100，判定为 13.7.0 评分曲线 + 单次噪声所致，非稳定性能缺陷；当前工具下不可复现。
4. 后续如需把 97–99 推到 100，只能做站点级静态产物优化（压缩 raw-silk-cocoon.webp、拆分未用 JS、字体子集化），需重新 build + 部署，**不在本轮授权范围**。
