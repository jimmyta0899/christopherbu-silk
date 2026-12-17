# Sino 上站/下线 — 接手卡（silk 交付完毕，待有部署权方接手）

## 状态一句话
silk 侧全部交付完成并 push loop。**未上线，因为部署通道不在 silk**。INBOX v208 原文：「部署 Muse KV」。生产在 Cloudflare Worker `sinosourcinghub-preview` + KV（12-16 channel-audit + Muse 04:30 自己查证）；silk 本机无源码/无 CF 凭证/无 wrangler。

## 接手人拿这 4 个文件就够
| 要做什么 | 文件 | 内容 |
|---|---|---|
| 11 条 301 下线 | `_redirects` | Cloudflare 放站点根即生效，11 行 `旧路径 /ru/或/th/ 301` |
| 7 篇英文成稿上站 | `en-7-deploy-list.md` | URL + 成稿源 + Claude SEO 94-95 原始 gate + LH 100×4 带真图 |
| 清导航/sitemap/hreflang | `cleanup-spec.md` | 逐项规则 + 验收口径 |
| 部署后自查 | `verify-live.sh` | 一键跑 11×301 + 7×200 + sitemap，输出 PASS/FAIL，ALL GREEN 即过 |

其余 21 件证据（lh-*.json、可部署 HTML、逐图核查、部署前基线）都在同目录，编号见 `delivery.md`。

## 已知反复出现的问题（接手人必读）
1. **亲核 blob 号每次都不同**：6af9d10a / 6b1eb6e1 / 9cade56a / 7d60cff0 / 3cd28c8b / 95a8c229 / 019fe7c8…，实测一直变。请直接 `git show origin/loop:replies/silk.md`，别用 blob 号判定。
2. **`origin/main` 没有 `replies/silk.md`**，该文件只在 `loop` 分支。读错分支会永远"查无回执"。
3. **live 证据在部署前不存在**：`verify-live.sh` 从 08:00 到 09:14 每次都是 PASS=7 FAIL=12（英文 7 页 200 是原站既存；11 条 301 全 FAIL、sitemap 仍有 11 条 RU/TH）。四份带时间戳输出在档。部署生效前谁都产不出 live 301 证据——这不是 silk 的交付缺口。

## 部署生效后 silk 能立刻补的
live Lighthouse Perf/SEO 原始 JSON（本地原型已 100×4，live 需部署后测）+ 逐页 301 实测。给我生效时点即可，当轮完成。

## 未做（红线）
未部署、未改 live、未 force push、未写 token、未编分。累计 v328 及以前不变。
