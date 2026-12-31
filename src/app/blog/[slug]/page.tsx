import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { blogPosts, getPost } from "@/lib/blog";
import { clusterSiblings } from "@/lib/blog-clusters";
import { pageOpenGraph } from "@/lib/seo-metadata";
import { imgDims } from "@/lib/image-dims";
import { siteConfig } from "@/lib/site-config";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

// 行内标记：**加粗**、[n] 引用上标、[text](/path) 与 [text](https://…) 链接
function renderInline(text: string) {
  const cleaned = text
    .replace(/<!--.*?-->/g, "")
    .replace(/\[(?:ORIGINAL DATA|UNIQUE INSIGHT|PERSONAL EXPERIENCE)\]/gi, "");
  const parts = cleaned.split(
    /(\*\*[^*]+\*\*|\[\d+\]|\[[^\]]+\]\((?:https?:\/\/|\/)[^)\s]+\))/g
  );
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-ink">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (/^\[\d+\]$/.test(part)) {
      return (
        <sup key={i} className="text-gold">
          {part.slice(1, -1)}
        </sup>
      );
    }
    const link = part.match(/^\[([^\]]+)\]\(((?:https?:\/\/|\/)[^)\s]+)\)$/);
    if (link) {
      const [, label, href] = link;
      if (href.startsWith("/")) {
        return (
          <Link
            key={i}
            href={href}
            className="font-medium text-gold underline decoration-gold/40 underline-offset-2 transition-colors hover:text-jade"
          >
            {label}
          </Link>
        );
      }
      return (
        <a
          key={i}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-gold underline decoration-gold/40 underline-offset-2 transition-colors hover:text-jade"
        >
          {label}
        </a>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

// 正文块：空行分段；连续 "- " 行渲染为真列表
function renderBody(text: string) {
  const blocks = text.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  return blocks.map((block, i) => {
    if (block.startsWith("- ")) {
      const items = block
        .split("\n")
        .map((l) => l.trim())
        .filter((l) => l.startsWith("- "))
        .map((l) => l.replace(/^-\s+/, ""));
      return (
        <ul
          key={i}
          className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-ink-soft"
        >
          {items.map((item, j) => (
            <li key={j}>{renderInline(item)}</li>
          ))}
        </ul>
      );
    }
    return (
      <p key={i} className="mt-3 text-base leading-relaxed text-ink-soft">
        {renderInline(block)}
      </p>
    );
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.metaDescription,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: pageOpenGraph(`/blog/${post.slug}`, "article"),
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  // 结构化数据文本清洗：去内部标记、引用角标与 Markdown，供 articleBody 与 FAQ 共用。
  const cleanSchemaText = (text: string) =>
    text
      .replace(/<!--.*?-->/g, "")
      .replace(/\[(?:ORIGINAL DATA|UNIQUE INSIGHT|PERSONAL EXPERIENCE)\]/gi, "")
      .replace(/\[\d+\]/g, "")
      .replace(/\[([^\]]+)\]\((?:https?:\/\/|\/)[^)\s]+\)/g, "$1")
      .replace(/\*\*([^*]+)\*\*/g, "$1")
      .replace(/^-\s+/gm, "");

  // 正文全文（供 AI/搜索引擎从结构化数据直接读取，而不只是抓正文 HTML）
  const articleBody = [
    post.intro,
    ...(post.takeaways ?? []),
    ...post.sections.map((s) => `${s.heading}\n${s.body}`),
  ]
    .join("\n\n")
    .replace(/<!--.*?-->/g, "")
    .replace(/\[(?:ORIGINAL DATA|UNIQUE INSIGHT|PERSONAL EXPERIENCE)\]/gi, "")
    .replace(/\[\d+\]/g, "")
    .replace(/\[([^\]]+)\]\((?:https?:\/\/|\/)[^)\s]+\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/^-\s+/gm, "");

  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    articleBody,
    datePublished: post.publishDate,
    dateModified: post.updatedDate ?? post.publishDate,
    author: {
      "@type": "Person",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    mainEntityOfPage: `${siteConfig.url}/blog/${post.slug}/`,
    keywords: post.keywords.join(", "),
  };

  // 文章封面图入 schema，便于文章 Rich Result 带缩略图。
  // coverImage 缺失时不输出，避免占位值。
  if (post.coverImage?.src) {
    // schema 里必须是绝对 URL：相对路径会让 Rich Results 抓不到图。
    jsonLd["image"] = `${siteConfig.url}${post.coverImage.src}`;
  }

  // 面包屑结构化数据：页面本身已有可视面包屑，但缺 JSON-LD，
  // 搜索结果里就没法用 Home › Journal › 文章标题 替换裸 URL。
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.url}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: "Sourcing journal",
        item: `${siteConfig.url}/blog/`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `${siteConfig.url}/blog/${post.slug}/`,
      },
    ],
  };

  // HowTo 结构化数据：只给方法类文章输出。步骤来自正文「How to run ...」段，
  // 逐句拆成命名步骤，措辞不超出原文，不新增任何事实。
  const methodSection = post.sections.find((s) =>
    s.heading.startsWith("How to run the checklist")
  );
  const howToJsonLd =
    methodSection && post.howToSteps?.length
      ? {
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: post.title,
          description: post.metaDescription,
          step: post.howToSteps.map((text, i) => ({
            "@type": "HowToStep",
            position: i + 1,
            name: `Step ${i + 1}`,
            text: cleanSchemaText(text),
          })),
        }
      : null;

  // FAQPage 结构化数据：抽取正文里以问号结尾的问答小标题（level 3），
  // 内容一字不改，只做 Markdown 清洗。没有问答对的文章不输出空 schema。
  const faqPairs = post.sections.filter((s) => s.heading.trim().endsWith("?"));
  const faqJsonLd = faqPairs.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqPairs.map((s) => ({
          "@type": "Question",
          name: cleanSchemaText(s.heading),
          acceptedAnswer: { "@type": "Answer", text: cleanSchemaText(s.body) },
        })),
      }
    : null;

  return (
    <>
      <Header />
      <main id="main-content" className="mx-auto max-w-3xl px-6 py-16 md:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {howToJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }}
        />
      )}
      {faqJsonLd && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
          />
        )}

        {/* 面包屑 */}
        <nav className="text-sm text-ink-muted">
          <Link href="/" className="hover:text-jade">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link href="/blog" className="hover:text-jade">
            Blog
          </Link>
          <span className="mx-2">/</span>
          <span className="text-ink-soft">{post.type}</span>
        </nav>

        <div className="mt-8">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="rounded-full border border-gold/40 px-3 py-1 font-medium text-gold">
              {post.type}
            </span>
            <span className="text-ink-muted">Published {post.publishDate} · Updated {post.updatedDate ?? post.publishDate}</span>
          </div>
          <h1 className="font-display mt-4 text-4xl font-medium text-jade-deep md:text-5xl">
            {post.title}
          </h1>
          <div className="mt-5 space-y-4 text-lg leading-relaxed text-ink-soft">
            {post.intro
              .split(/\n{2,}/)
              .map((para) => para.trim())
              .filter(Boolean)
              .map((para, i) =>
                para.startsWith("- ") ? (
                  <ul key={i} className="list-disc space-y-2 pl-5">
                    {para
                      .split("\n")
                      .map((l) => l.trim())
                      .filter((l) => l.startsWith("- "))
                      .map((l, j) => (
                        <li key={j}>{renderInline(l.replace(/^-\s+/, ""))}</li>
                      ))}
                  </ul>
                ) : (
                  <p key={i}>{renderInline(para)}</p>
                ),
              )}
          </div>
        </div>

        {post.reviewNote && (
          <p className="mt-4 text-xs leading-relaxed text-ink-muted">
            {post.reviewNote}
          </p>
        )}

        {/* 摘要框（Key Takeaways） */}
        {post.takeaways && post.takeaways.length > 0 && (
          <aside className="mt-10 rounded-lg border border-gold/30 bg-ivory-deep p-6">
            <h2 className="font-display text-sm font-medium uppercase tracking-wide text-jade-deep">
              Key takeaways
            </h2>
            <ul className="mt-4 space-y-2.5">
              {post.takeaways.map((t) => (
                <li key={t} className="flex gap-2.5 text-sm leading-relaxed text-ink-soft">
                  <span className="mt-0.5 text-gold">›</span>
                  <span>{renderInline(t)}</span>
                </li>
              ))}
            </ul>
          </aside>
        )}

        <div className="mt-12 space-y-12">
          {post.sections.map((s) => (
            <section key={s.heading}>
              {s.level === 3 ? (
                <h3 className="font-display border-t border-line pt-8 text-xl font-medium text-jade-deep">
                  {s.heading}
                </h3>
              ) : (
                <h2 className="font-display text-2xl font-medium text-jade-deep">
                  {s.heading}
                </h2>
              )}
              {renderBody(s.body)}

              {/* 对比表格（含 thead，利于 AI 提取） */}
              {s.table && (
                <div className="mt-6 overflow-x-auto">
                  <table className="w-full border-collapse text-sm">
                    <thead>
                      <tr>
                        {s.table.headers.map((h) => (
                          <th
                            key={h}
                            className="border border-line bg-ivory-deep px-4 py-2.5 text-left font-medium text-jade-deep"
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {s.table.rows.map((row, i) => (
                        <tr key={i}>
                          {row.map((cell, j) => (
                            <td
                              key={j}
                              className="border border-line px-4 py-2.5 text-ink-soft"
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {s.table.caption && (
                    <p className="mt-2 text-xs text-ink-muted">{s.table.caption}</p>
                  )}
                </div>
              )}

              {/* 上下文内链 */}
              {s.links && s.links.length > 0 && (
                <p className="mt-4 text-sm text-ink-muted">
                  Related:{" "}
                  {s.links.map((l, i) => (
                    <span key={l.href}>
                      {i > 0 && " · "}
                      <Link
                        href={l.href}
                        className="font-medium text-gold transition-colors hover:text-jade"
                      >
                        {l.text}
                      </Link>
                    </span>
                  ))}
                </p>
              )}

              {/* 图文穿插：这一步紧跟它的配图 */}
              {(s.image || s.secondImage || s.thirdImage || s.fourthImage) && (
                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  {[s.image, s.secondImage, s.thirdImage, s.fourthImage]
                    .filter((img): img is NonNullable<typeof img> => Boolean(img))
                    .map((img) => (
                      <figure key={img.src} className="overflow-hidden border border-line">
                        <img
                          src={img.src}
                          alt={img.alt}
                          {...imgDims(img.src)}
                          loading="lazy"
                          decoding="async"
                          className="h-auto w-full object-cover"
                        />
                        {img.caption && (
                          <figcaption className="border-t border-line bg-ivory-deep px-4 py-3 text-xs text-ink-muted">
                            {img.caption}
                          </figcaption>
                        )}
                      </figure>
                    ))}
                </div>
              )}
            </section>
          ))}
        </div>

        {/* 来源清单：序号与正文 [n] 上标一一对应 */}
        {post.references && post.references.length > 0 && (
          <section className="mt-14 border-t border-line pt-8">
            <h2 className="font-display text-sm font-medium uppercase tracking-wide text-jade-deep">
              Sources and further reading
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-ink-muted">
              Each bracketed number in the text points to the source below that backs it.
            </p>
            <ol className="mt-5 space-y-4">
              {post.references.map((r, i) => (
                <li key={r.title} className="flex gap-3 text-xs leading-relaxed">
                  <span className="mt-0.5 shrink-0 font-mono text-jade-deep">[{i + 1}]</span>
                  <div>
                    <p className="text-ink-soft">
                      <span className="font-medium text-jade-deep">{r.publisher}</span>
                      {": "}
                      <span className="italic">{r.title}</span>
                      {` (${r.year})`}
                      {r.url && (
                        <>
                          {" "}
                          <a
                            href={r.url}
                            target="_blank"
                            rel="noopener noreferrer nofollow"
                            className="text-gold underline decoration-gold/40 underline-offset-2 hover:text-jade"
                          >
                            open
                          </a>
                        </>
                      )}
                    </p>
                    {r.supports && (
                      <p className="mt-1 text-ink-muted">{r.supports}</p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* 内链 CTA */}
        <div className="mt-14 border-t border-line pt-8">
          {post.methodology && (
            <p className="mb-6 text-xs leading-relaxed text-ink-muted">
              {post.methodology}
            </p>
          )}
          {post.sourceUrl && (
            <p className="mb-6 text-sm text-ink-muted">
              Source:{" "}
              <a
                href={post.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-gold underline decoration-gold/40 underline-offset-2 hover:text-jade"
              >
                {post.sourceLabel ?? post.sourceUrl}
              </a>
            </p>
          )}
          <p className="text-sm text-ink-muted">
            Related:{" "}
            <Link
              href={post.linkTo}
              className="font-medium text-gold transition-colors hover:text-jade"
            >
              {post.anchorTexts[0]} →
            </Link>
          </p>
          <div
            data-cta-location="blog-end"
            className="mt-8 border border-gold/30 bg-ivory-deep p-6"
          >
            <h2 className="font-display text-xl font-medium text-jade-deep">
              Need a shade card or a quotation?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Greige or dyed to order from a standard shade card, with custom
              color matching available. Tell us your fabric, quantity and
              destination and our B2B team will reply with a tailored quotation.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                href="/samples"
                className="rounded-full bg-jade px-7 py-3.5 text-sm font-medium text-ivory transition-colors hover:bg-jade-deep"
              >
                Request a free fabric sample
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-jade px-7 py-3.5 text-sm font-medium text-jade transition-colors hover:bg-jade hover:text-ivory"
              >
                Ask for a quotation
              </Link>
              <a
                href={`https://wa.me/${siteConfig.social.whatsapp.replace(/[^0-9]/g, "")}`}
                target="_blank"
                rel="noopener noreferrer nofollow"
                data-lead="whatsapp_blog"
                className="text-sm font-medium text-gold underline decoration-gold/40 underline-offset-4 hover:text-jade"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* 相关阅读：把 14 篇互相串起来，避免只靠列表页一条入链 */}
        {(() => {
          const idx = blogPosts.findIndex((p) => p.slug === post.slug);
          const rotated = [
            ...blogPosts.slice(idx + 1),
            ...blogPosts.slice(0, Math.max(idx, 0)),
          ];
          // 先放同簇成员（blog-clusters.ts 里显式钉过的），再补同类/轮转，
          // 保证有真实流量的页之间永远互链，而不是被发布时间冲散。
          const bySlug = new Map(blogPosts.map((p) => [p.slug, p]));
          const curated = clusterSiblings(post.slug)
            .map((s) => bySlug.get(s))
            .filter((p): p is (typeof blogPosts)[number] => Boolean(p));
          const pool = [
            ...curated,
            ...blogPosts.filter((p) => p.slug !== post.slug && p.type === post.type),
            ...rotated,
          ];
          const seen = new Set<string>();
          const related = pool
            .filter((p) => p.slug !== post.slug && !seen.has(p.slug) && seen.add(p.slug))
            .slice(0, 3);
          if (!related.length) return null;
          return (
            <nav aria-label="Related reading" className="mt-12 border-t border-line pt-8">
              <h2 className="font-display text-sm font-medium uppercase tracking-wide text-jade-deep">
                Related reading
              </h2>
              <ul className="mt-4 grid gap-4 sm:grid-cols-3">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link
                      href={`/blog/${r.slug}`}
                      className="block h-full border border-line p-4 transition-colors hover:border-gold"
                    >
                      <span className="text-xs uppercase tracking-wide text-ink-muted">
                        {r.type}
                      </span>
                      <span className="font-display mt-2 block text-base font-medium text-jade-deep">
                        {r.title}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          );
        })()}
      </main>
      <Footer />
    </>
  );
}
