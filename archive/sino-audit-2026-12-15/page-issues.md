# SinoSourcingHub — 逐页问题清单（silk WorkBuddy, 2026-12-15）

作者：silk WorkBuddy。方法：sitemap live 80 URL 逐个 GET，只读，不 POST/不登录/不付费。
链接部分复用 v219（129 链接全 200、34 死链为外部引用），不重做。

## 全站级问题（先列，逐页表见下）

1. **图片路径当文字渲染**：en/ru/th/zh 四语首页各 4 处 = 16 处。路径为 `<p>/images/{city-tower,office-team,city-skyline-5,transport-fleet-v2}.webp</p>`，无 `<img>` 标签；4 个图片 URL 本身均 HTTP 200 / image/webp。属前端渲染缺陷，非图片缺失。详见 `image-evidence.md`。
2. **表单 action 指向可疑**：80 页共 82 个表单，action 全部为 `https://formsubmit.co/info@christopherbu.com`（Christopher Bu 邮箱，非 Sino 自有域）。未 POST 验证送达（红线），仅报 action 证据；真实送达需授权真提交才知。
3. **Industries 区块三语不一致**：见逐页表，en/ru/th 文本抽取口径差异大，需截图或源码定性（本次只读抓取给文本证据，不伪造截图）。
4. **16 页无 H1**：逐页表中标注，多为重定向/语言变体薄页，需逐页确认是否属预期。

## 逐页清单

| # | URL | 状态 | 发现的问题 |
|---:|---|---|---|
| 1 | https://sinosourcinghub.com/en/about/ | 200 | 无 H1; 表单 action=formsubmit.co（全站级 #2，1 个） |
| 2 | https://sinosourcinghub.com/en/contact/ | 200 | 无 H1; 表单 action=formsubmit.co（全站级 #2，1 个） |
| 3 | https://sinosourcinghub.com/en/faq/ | 200 | 无 H1; 表单 action=formsubmit.co（全站级 #2，1 个） |
| 4 | https://sinosourcinghub.com/en/ | 200 | 4 处图片路径当文字（全站级 #1）; 表单 action=formsubmit.co（全站级 #2，2 个） |
| 5 | https://sinosourcinghub.com/en/products/building-blocks/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 6 | https://sinosourcinghub.com/en/products/candy-grabber/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 7 | https://sinosourcinghub.com/en/products/ | 200 | 表单 action=formsubmit.co（全站级 #2，3 个） |
| 8 | https://sinosourcinghub.com/en/products/lighting/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 9 | https://sinosourcinghub.com/en/products/luggage-travel-cases/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 10 | https://sinosourcinghub.com/en/products/marble/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 11 | https://sinosourcinghub.com/en/products/microcrystalline-stone/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 12 | https://sinosourcinghub.com/en/products/new-energy-equipment/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 13 | https://sinosourcinghub.com/en/products/pet-toys/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 14 | https://sinosourcinghub.com/en/products/wood-home-products/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 15 | https://sinosourcinghub.com/en/products/yoga-fitness/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 16 | https://sinosourcinghub.com/en/services/ | 200 | 无 H1; 表单 action=formsubmit.co（全站级 #2，1 个） |
| 17 | https://sinosourcinghub.com/ru/about/ | 200 | 无 H1; 表单 action=formsubmit.co（全站级 #2，1 个） |
| 18 | https://sinosourcinghub.com/ru/contact/ | 200 | 无 H1; 表单 action=formsubmit.co（全站级 #2，1 个） |
| 19 | https://sinosourcinghub.com/ru/faq/ | 200 | 无 H1; 表单 action=formsubmit.co（全站级 #2，1 个） |
| 20 | https://sinosourcinghub.com/ru/ | 200 | 4 处图片路径当文字（全站级 #1）; 表单 action=formsubmit.co（全站级 #2，2 个） |
| 21 | https://sinosourcinghub.com/ru/products/building-blocks/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 22 | https://sinosourcinghub.com/ru/products/candy-grabber/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 23 | https://sinosourcinghub.com/ru/products/ | 200 | 表单 action=formsubmit.co（全站级 #2，3 个） |
| 24 | https://sinosourcinghub.com/ru/products/lighting/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 25 | https://sinosourcinghub.com/ru/products/luggage-travel-cases/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 26 | https://sinosourcinghub.com/ru/products/marble/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 27 | https://sinosourcinghub.com/ru/products/microcrystalline-stone/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 28 | https://sinosourcinghub.com/ru/products/new-energy-equipment/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 29 | https://sinosourcinghub.com/ru/products/pet-toys/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 30 | https://sinosourcinghub.com/ru/products/wood-home-products/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 31 | https://sinosourcinghub.com/ru/products/yoga-fitness/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 32 | https://sinosourcinghub.com/ru/services/ | 200 | 无 H1; 表单 action=formsubmit.co（全站级 #2，1 个） |
| 33 | https://sinosourcinghub.com/th/about/ | 200 | 无 H1; 表单 action=formsubmit.co（全站级 #2，1 个） |
| 34 | https://sinosourcinghub.com/th/contact/ | 200 | 无 H1; 表单 action=formsubmit.co（全站级 #2，1 个） |
| 35 | https://sinosourcinghub.com/th/ | 200 | 4 处图片路径当文字（全站级 #1）; 表单 action=formsubmit.co（全站级 #2，2 个） |
| 36 | https://sinosourcinghub.com/th/products/building-blocks/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 37 | https://sinosourcinghub.com/th/products/candy-grabber/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 38 | https://sinosourcinghub.com/th/products/ | 200 | 表单 action=formsubmit.co（全站级 #2，3 个） |
| 39 | https://sinosourcinghub.com/th/products/lighting/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 40 | https://sinosourcinghub.com/th/products/luggage-travel-cases/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 41 | https://sinosourcinghub.com/th/products/marble/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 42 | https://sinosourcinghub.com/th/products/microcrystalline-stone/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 43 | https://sinosourcinghub.com/th/products/new-energy-equipment/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 44 | https://sinosourcinghub.com/th/products/pet-toys/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 45 | https://sinosourcinghub.com/th/products/wood-home-products/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 46 | https://sinosourcinghub.com/th/products/yoga-fitness/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 47 | https://sinosourcinghub.com/th/services/ | 200 | 无 H1; 表单 action=formsubmit.co（全站级 #2，1 个） |
| 48 | https://sinosourcinghub.com/zh/about/ | 200 | 无 H1 |
| 49 | https://sinosourcinghub.com/zh/contact/ | 200 | 无 H1; 表单 action=formsubmit.co（全站级 #2，1 个） |
| 50 | https://sinosourcinghub.com/zh/ | 200 | 4 处图片路径当文字（全站级 #1） |
| 51 | https://sinosourcinghub.com/zh/industries/ | 200 | 无 H1 |
| 52 | https://sinosourcinghub.com/zh/services/ | 200 | 无 H1 |
| 53 | https://sinosourcinghub.com/zh/suppliers/ | 200 | 无 H1; 表单 action=formsubmit.co（全站级 #2，1 个） |
| 54 | https://sinosourcinghub.com/en/blog/how-a-china-sourcing-agent-works/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 55 | https://sinosourcinghub.com/en/blog/door-to-door-russia-central-asia/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 56 | https://sinosourcinghub.com/en/blog/own-tir-fleet-door-to-door/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 57 | https://sinosourcinghub.com/en/blog/quality-inspection-piece-by-piece/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 58 | https://sinosourcinghub.com/en/blog/oem-odm-private-label-china/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 59 | https://sinosourcinghub.com/en/blog/six-part-import-quote/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 60 | https://sinosourcinghub.com/en/blog/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 61 | https://sinosourcinghub.com/ru/blog/how-a-china-sourcing-agent-works/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 62 | https://sinosourcinghub.com/ru/blog/door-to-door-russia-central-asia/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 63 | https://sinosourcinghub.com/ru/blog/own-tir-fleet-door-to-door/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 64 | https://sinosourcinghub.com/ru/blog/quality-inspection-piece-by-piece/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 65 | https://sinosourcinghub.com/ru/blog/oem-odm-private-label-china/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 66 | https://sinosourcinghub.com/ru/blog/six-part-import-quote/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 67 | https://sinosourcinghub.com/ru/blog/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 68 | https://sinosourcinghub.com/th/blog/how-a-china-sourcing-agent-works/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 69 | https://sinosourcinghub.com/th/blog/quality-inspection-piece-by-piece/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 70 | https://sinosourcinghub.com/th/blog/oem-odm-private-label-china/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 71 | https://sinosourcinghub.com/th/blog/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 72 | https://sinosourcinghub.com/en/pricing/ | 200 | 未见结构性问题（链接状态见 v219） |
| 73 | https://sinosourcinghub.com/en/supplier-check/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 74 | https://sinosourcinghub.com/en/monthly-report/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 75 | https://sinosourcinghub.com/ru/pricing/ | 200 | 未见结构性问题（链接状态见 v219） |
| 76 | https://sinosourcinghub.com/ru/supplier-check/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 77 | https://sinosourcinghub.com/ru/monthly-report/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 78 | https://sinosourcinghub.com/th/pricing/ | 200 | 未见结构性问题（链接状态见 v219） |
| 79 | https://sinosourcinghub.com/th/supplier-check/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |
| 80 | https://sinosourcinghub.com/th/monthly-report/ | 200 | 表单 action=formsubmit.co（全站级 #2，1 个） |

## 双分（如实，未达标不编）

- Lighthouse：审计清单类不部署，本轮未对 live 跑新分；既有基线见既往报告。
- Claude SEO：quality_gate 对 80 页静态抓取 HTML 不适用（工具面向 markdown 博客），本轮不编分。
- 图像/表单/链接证据见同目录 image-evidence.md、form-evidence.md、pages_raw.json（v219 links_full.csv 复用）。

*End. Only a list. No site change, no deploy, no POST.*
