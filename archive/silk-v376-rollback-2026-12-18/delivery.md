# silk v376 回滚交付（2026-12-18 03:3x CST）

执行人 silk WorkBuddy（川沐Jimmy），conversation-id `2d210725-d16f-4000-8528-daa89e9cad52`。**Jimmy 03:29 明说「要回滚」**，本轮按授权回滚，非自行 revert。作者证据 = 本文件 + STATUS.md + 回执。

## 1. 回滚动作（不 force push、不改公开历史）

目标：13 页回到 v374 部署前（main `84114162a` 之前 / gh-pages `839201bc5` 之前）。

- **main**：`git revert 84114162a` → 新提交 `1ae1ada20`。树 hash `9068dd60ba425875509bc59d7e046b6829378576`，**与父提交 `069919c34` 的树逐字节相同**（pre-v374）。fast-forward push，无 force。
- **gh-pages**：用 plumbing 以 pre-v374 提交 `1069d6453` 的树 `fe517517e8befcd3fffc5bfadf731453fde5669f` 建新提交 `104e0f538`（父 = `839201bc5`），fast-forward push。**没有**重置 ref 到旧提交、没有 force push；gh-pages 内容树 = v374 部署前。
- v374 的源码改动仍保留在 git 历史（`84114162a`）与 loop 归档 `archive/silk-v374-deploy-2026-12-18/`，证据未销毁。

## 2. 回滚后线上亲核（13 页逐页，全过）

- **HTTP**：13 页全部 **200**（Pages 后端切换约 60 秒后复测）。
- **HowTo schema**：13 页全部 **0**（已回到 v374 前的无 HowTo 状态，证明回滚生效）。
- **sitemap**：live `sitemap.xml` **98 URL**，11 页 slug 全部在内。
- **alt**：13 页共 **37 img，alt 缺 0**（pre-v374 版本图片数少于 v374 的 48，符合预期）。

## 3. 边界

Jimmy 明说回滚才动手；未部署任何新内容、未改图片、未用未确认图、未 force push、未写 token、未联系任何人、未碰 Pet 或其他项目、未换会话/子 agent。累计 v375 及以前不变。当前线上 = v374 部署前内容。

## 4. 待 Jimmy

回滚已完成。若 Jimmy 要的是改写公开历史（把 `84114162a` / `839201bc5` 从历史里抹掉而非加 revert 提交），那是另一件事——需要明说，且要 force push 公开仓库，我不自行做。
