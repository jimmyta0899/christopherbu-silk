import type { MetadataRoute } from "next";
import { execFileSync } from "node:child_process";
import { siteConfig } from "@/lib/site-config";
import { products } from "@/lib/products";
import { blogPosts } from "@/lib/blog";
import { rtwSeasons } from "@/lib/rtw";

export const dynamic = "force-static";

/**
 * 内容基线日期：只在页面实质内容更新时手动上调。
 * 用 new Date() 当 lastmod 会让每一页都拿到构建时间，Google 会判定该字段
 * 不可信并整体忽略——等于白给。
 *
 * 2026-11-22：全站 40 处 local mill(s) -> local manufacturer(s)、
 * Organization sameAs 加 LinkedIn、/sustainability/ 描述改写。
 */
const CONTENT_UPDATED = new Date("2026-11-22");

/**
 * 真实 lastmod：取负责该路由的源文件最近一次 git commit 时间（UTC 秒），
 * 不拿构建时间刷全站，也不伪造统一日期。git 不可用时回退到已知内容基线日。
 */
function realLastModified(files: string[]): Date {
  try {
    const out = execFileSync("git", ["log", "-1", "--format=%ct", "--", ...files], {
      cwd: process.cwd(),
      encoding: "utf8",
    }).trim();
    const sec = Number(out);
    return Number.isFinite(sec) && sec > 0 ? new Date(sec * 1000) : CONTENT_UPDATED;
  } catch {
    return CONTENT_UPDATED;
  }
}

function routeSource(path: string): string[] {
  const clean = path.replace(/^\/+|\/+$/g, "");
  const page = clean === "" ? "src/app/page.tsx" : "src/app/" + clean + "/page.tsx";
  return [page, "src/lib/site-config.ts"];
}

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;

  /**
   * 站点开着 trailingSlash（next.config），线上真实 URL 一律以 / 结尾：
   *   /samples  -> 301 -> /samples/
   * sitemap 里如果写不带斜杠的地址，Google 抓到的是 301，全部归为
   * "Page with redirect"，等于白交一份地图。所以这里统一补斜杠。
   */
  const abs = (path: string) => (path === "" ? `${base}/` : `${base}${path}/`);

  const staticRoutes: {
    path: string;
    priority: number;
    freq: "weekly" | "monthly" | "yearly";
  }[] = [
    { path: "", priority: 1, freq: "weekly" },
    { path: "/products", priority: 0.9, freq: "monthly" },
    // 长尾矩阵骨架：5 个 hub 页。priority 高于普通静态页，
    // 因为它们是 59 个长尾页的内链父亲，抓取优先级应体现这一点。
    { path: "/silk-fabrics", priority: 0.9, freq: "monthly" },
    { path: "/wholesale-silk-fabric", priority: 0.9, freq: "monthly" },
    { path: "/yizhou-raw-silk", priority: 0.8, freq: "monthly" },
    { path: "/silk-momme-guide", priority: 0.8, freq: "monthly" },
    { path: "/silk-fabric-price-guide", priority: 0.7, freq: "monthly" },
    // 承接页 11 页恢复（v313/v314）：按 archive 原文恢复，sitemap 87 -> 98
    { path: "/wholesale-mulberry-silk-fabric", priority: 0.7, freq: "monthly" },
    { path: "/wholesale-raw-silk-fabric", priority: 0.7, freq: "monthly" },
    { path: "/wholesale-silk-fabric-by-type", priority: 0.7, freq: "monthly" },
    { path: "/wholesale-silk-yarn", priority: 0.7, freq: "monthly" },
    { path: "/raw-silk-yarn-price", priority: 0.7, freq: "monthly" },
    { path: "/mulberry-silk-fabric-price", priority: 0.7, freq: "monthly" },
    { path: "/raw-silk-fabric-price", priority: 0.7, freq: "monthly" },
    { path: "/mulberry-silk-yarn", priority: 0.7, freq: "monthly" },
    { path: "/buy-mulberry-silk-fabric", priority: 0.7, freq: "monthly" },
    { path: "/buy-raw-silk-fabric", priority: 0.7, freq: "monthly" },
    { path: "/silk-fabric-manufacturers", priority: 0.7, freq: "monthly" },
    { path: "/raw-silk-specs", priority: 0.9, freq: "monthly" },
    // 专题 hub：audit 意图的落地入口，聚合合规与规格页并回指清单长文。
    { path: "/silk-mill-audit", priority: 0.8, freq: "monthly" },
    // 工具页：唯一「用工具换停留时长」的资产，之前站上是 0 个。
    // priority 给到 0.8，与 hub 同级——它们是答案层的一部分，不是附属页面。
    { path: "/tools", priority: 0.8, freq: "monthly" },
    { path: "/tools/momme-gsm-oz-converter", priority: 0.8, freq: "monthly" },
    { path: "/tools/silk-yarn-count-converter", priority: 0.8, freq: "monthly" },
    { path: "/tools/silk-order-weight-calculator", priority: 0.8, freq: "monthly" },
    { path: "/tools/silk-spec-comparison", priority: 0.8, freq: "monthly" },
    { path: "/samples", priority: 0.8, freq: "monthly" },
    { path: "/services", priority: 0.8, freq: "monthly" },
    { path: "/couture", priority: 0.8, freq: "monthly" },
    { path: "/trade-terms", priority: 0.7, freq: "monthly" },
    { path: "/about", priority: 0.7, freq: "monthly" },
    { path: "/sustainability", priority: 0.7, freq: "monthly" },
    { path: "/certificates", priority: 0.7, freq: "monthly" },
    { path: "/faq", priority: 0.7, freq: "monthly" },
    { path: "/blog", priority: 0.7, freq: "weekly" },
    { path: "/contact", priority: 0.6, freq: "monthly" },
    { path: "/rtw", priority: 0.5, freq: "yearly" },
    // Momme 阶梯页：每页持有独有数据（哪些织法达到该档、每米重量、
    // 该档定的是什么采购决策），不是换数字的模板页。先上 5 页，T+30 看收录再扩。
    { path: "/silk-weight", priority: 0.8, freq: "monthly" },
    { path: "/silk-weight/6-momme", priority: 0.7, freq: "monthly" },
    { path: "/silk-weight/16-momme", priority: 0.7, freq: "monthly" },
    { path: "/silk-weight/19-momme", priority: 0.7, freq: "monthly" },
    { path: "/silk-weight/22-momme", priority: 0.7, freq: "monthly" },
    { path: "/silk-weight/30-momme", priority: 0.7, freq: "monthly" },
  ];

  const staticEntries = staticRoutes.map((r) => ({
    url: abs(r.path),
    lastModified: realLastModified(routeSource(r.path)),
    changeFrequency: r.freq,
    priority: r.priority,
  }));

  const productRoutes = products.map((p) => ({
    url: abs(`/products/${p.slug}`),
    lastModified: realLastModified(["src/lib/products.ts", "src/app/products/[slug]/page.tsx"]),
    changeFrequency: "monthly" as const,
    priority: p.featured ? 0.9 : 0.6,
  }));

  // 每个系列页都是「高定屋」的证据链，不要漏在 sitemap 之外
  const rtwRoutes = rtwSeasons.map((s) => ({
    url: abs(`/rtw/${s.slug}`),
    lastModified: realLastModified(["src/lib/rtw.ts", "src/app/rtw/[slug]/page.tsx"]),
    changeFrequency: "yearly" as const,
    priority: 0.4,
  }));

  const blogRoutes = blogPosts.map((post) => ({
    url: abs(`/blog/${post.slug}`),
    // 只有该篇真的复核过才用 updatedDate；其余仍用发布日，不拿构建时间刷全站。
    lastModified: new Date(post.updatedDate ?? post.publishDate),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticEntries, ...productRoutes, ...blogRoutes, ...rtwRoutes];
}
