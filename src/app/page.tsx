import type { Metadata } from "next";
import Link from "next/link";
import { pageOpenGraph } from "@/lib/seo-metadata";
import { AnswerBlock } from "@/components/AnswerBlock";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { HeroCarousel } from "@/components/HeroCarousel";
import { products } from "@/lib/products";
import { pressItems } from "@/lib/press";
import { blogPosts } from "@/lib/blog";
import { faqs } from "@/lib/faq";
import { siteConfig } from "@/lib/site-config";
import { ORGANIZATION_ID } from "@/lib/organization-schema";
import { imgDims } from "@/lib/image-dims";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: pageOpenGraph("/"),
};

export default function HomePage() {
  // 首页只精选 4 篇故事版，其余文章在这里兜底列出, 
  // 否则新技术稿只剩 /blog 列表页一条内链，爬虫很难爬到。
  const offHomepagePosts = blogPosts.filter(
    (p) => !pressItems.some((item) => item.slug === p.slug),
  );

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.tagline,
    logo: `${siteConfig.url}/brand-logo.png`,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      addressCountry: "CN",
    },
    brand: {
      "@type": "Brand",
      name: siteConfig.name,
    },
    founder: {
      "@type": "Person",
      name: "Christopher Bu",
      jobTitle: "Founder & Designer",
    },
    sameAs: [siteConfig.social.instagram, siteConfig.social.facebook],
  };

  const rawSilk = products.find((p) => p.slug === "raw-silk")!;
  const otherProducts = products.filter((p) => p.slug !== "raw-silk");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <Header />
      <main id="main-content">
        {/* Hero：深墨绿 + 金，紫禁城绿金刺绣的意象；左文右图 */}
        <section className="bg-jade-deep text-ivory" data-cta-location="hero">
          <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
            <div className="grid items-center gap-10 md:grid-cols-2">
              <div>
                <h1 className="font-display text-4xl font-medium leading-[1.15] md:text-6xl">
                  Raw Silk and Fabrics, sourced from Yizhou, China&apos;s largest raw silk producing county.
                </h1>
                <AnswerBlock
                  tone="dark"
                  label="In short"
                  answer="Christopher Bu supplies Yizhou mulberry raw silk yarn, greige fabric and nine finished silk fabrics to mills, brands and designers worldwide, with OEKO-TEX and GOTS certification available on request. The couture house behind red-carpet gowns brings its design judgment to the silk it sources."
                />
                <p className="mt-6 text-lg leading-relaxed text-ivory/80">
                  Christopher Bu is the couture house behind some of the world&apos;s most-watched red-carpet silk gowns. Now the brand brings that same eye for silk to its own line of Yizhou mulberry raw silk, greige fabric and dupioni, for textile mills, brands and designers worldwide.
                </p>
                <p className="mt-4 text-base leading-relaxed text-ivory/70">
                  From our roots in Yizhou, China&apos;s largest raw silk producing county, we offer silk fabric for wholesale and export from China, with OEKO-TEX and GOTS certification available on request.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ivory/60">
                  Need a custom width, weight or private-label program? See{" "}
                  <Link href="/services" className="text-gold-bright underline underline-offset-4 hover:text-ivory">
                    how we work with mills and brands
                  </Link>
                  .
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    href="/samples"
                    className="rounded-full bg-gold-bright px-7 py-3.5 text-sm font-semibold text-jade-deep transition-colors hover:bg-ivory"
                  >
                    Request Free Samples
                  </Link>
                  <Link
                    href="/contact"
                    className="rounded-full border border-gold-bright/60 px-7 py-3.5 text-sm font-medium text-ivory transition-colors hover:border-gold-bright hover:text-gold-bright"
                  >
                    Request a Quote
                  </Link>
                  <Link
                    href="/products"
                    className="rounded-full border border-gold-bright/60 px-7 py-3.5 text-sm font-medium text-ivory transition-colors hover:border-gold-bright hover:text-gold-bright"
                  >
                    Explore Products
                  </Link>
                </div>
                <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-ivory/20 pt-5 text-sm text-ivory/80">
                  <li><strong className="text-gold-bright">5,463 tons</strong> of raw silk a year from Yizhou, 13.4% of national output (district government figures)</li>
                  <li><strong className="text-gold-bright">20 consecutive years</strong> ranked first among Chinese counties for raw silk production (district government figures)</li>
                  <li><strong className="text-gold-bright">9 finished silk fabrics</strong> plus raw silk yarn and greige fabric, grades 4A to 6A</li>
                  <li><strong className="text-gold-bright">OEKO-TEX and GOTS</strong> certification available on request</li>
                  <li><strong className="text-gold-bright">Free mini samples</strong>, no material charge, you cover the courier</li>
                </ul>
              </div>
              <div className="relative w-full">
                <HeroCarousel />
              </div>
            </div>
          </div>
        </section>

        {/* 核心产品 */}
        <section className="mx-auto max-w-6xl px-6 py-12 md:py-16">
          <div className="mb-10">
            <h2 className="font-display text-3xl font-medium text-jade-deep md:text-4xl">
              Our Primary Silk Products
            </h2>
            <p className="mt-3 text-base text-ink-soft">
              Our core supply spans the three forms buyers request
              most: raw silk for weaving, greige fabric for finishing, and
              dupioni for structured couture.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              All of it comes from Yizhou, in Guangxi, China, China&apos;s
              largest raw silk producing county, ranked first among Chinese
              counties for mulberry field area, cocoon output and raw silk
              production for twenty consecutive years, according to district
              government figures cited on our Yizhou origin page. Its raw silk
              is graded from 4A to 6A, with 5A and 6A the highest tiers.
            </p>
            <p className="mt-4 text-sm text-ink-muted">
              &ldquo;世界桑蚕看中国，中国桑蚕看宜州&rdquo;, World
              sericulture looks to China; China&apos;s sericulture looks to
              Yizhou.
            </p>
          </div>

          {/* raw silk 主推大卡（左图右文）+ 4 绿色统计卡同行 */}
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-stretch">
            <Link
              href="/products/raw-silk"
              className="group flex flex-col overflow-hidden border border-line bg-ivory transition-colors hover:border-gold sm:flex-row"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/products/raw-silk-cocoon.webp"
                alt="White silk cocoons and raw silk skeins on a linen cloth, raw silk from Yizhou"
                {...imgDims("/products/raw-silk-cocoon.webp")}
                className="aspect-[4/3] w-full object-cover sm:w-2/5 sm:aspect-auto"
              />
              <div className="flex flex-1 flex-col p-8">
                <h3 className="font-display text-3xl font-medium text-jade-deep group-hover:text-jade">
                  {rawSilk.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  {rawSilk.introAnswer}
                </p>
                <span className="mt-4 inline-block text-sm font-medium text-gold transition-transform group-hover:translate-x-1">
                  Source raw silk yarn →
                </span>
              </div>
            </Link>
            <div className="grid grid-cols-2 gap-4 lg:w-[340px] lg:self-stretch">
              {[
                { n: "4A–6A", l: "Raw silk grades supplied" },
                { n: "20+ yrs", l: "No.1 silk county ranking" },
                { n: "20/22D", sub: "and more", l: "Standard raw silk denier" },
                { n: "OEKO-TEX / GOTS", l: "Certification available on request" },
              ].map((s) => (
                <div
                  key={s.l}
                  className="flex h-full min-h-[96px] flex-col justify-center border border-gold/70 bg-jade px-5 py-4 text-ivory"
                >
                  <p className="font-display text-2xl font-semibold text-gold-bright">
                    {s.n}
                    {"sub" in s && s.sub && (
                      <span className="ml-1 align-middle font-sans text-sm font-normal text-ivory/75">
                        {s.sub}
                      </span>
                    )}
                  </p>
                  <p className="mt-2 text-sm text-ivory/85">{s.l}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Raw Silk参数规格页：首页显式入口，锚文本直接覆盖目标长尾词 */}
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border border-gold/50 bg-ivory px-6 py-4">
            <p className="max-w-3xl text-sm leading-relaxed text-ink-soft">
              Buying raw silk yarn? See the full{" "}
              <strong className="font-medium text-jade-deep">
                20/22D 4A/5A/6A specification sheet
              </strong>{" "}
             , HS heading 5002, 60 kg bale packing, MOQ, FOB/FCA terms and T/T
              payment in one structured page.
            </p>
            <Link
              href="/raw-silk-specs"
              className="text-sm font-medium text-jade hover:underline"
            >
              View spec sheet →
            </Link>
          </div>

          {/* 下方：左 9 产品两列 + 右 blog 同 level，统一米色底 */}
          <div className="mt-16 bg-ivory-deep p-6 md:p-8">
            <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-12">
              {/* 左：其余 9 个产品，两列 */}
              <div>
                <h3 className="font-display text-2xl font-medium text-jade-deep">
                  Silk Fabrics
                </h3>
                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  {otherProducts.map((p) => (
                    <Link
                      key={p.slug}
                      href={`/products/${p.slug}`}
                      className="group flex flex-col border border-line bg-ivory p-5 transition-colors hover:border-gold"
                    >
                      <h4 className="font-display text-lg font-medium leading-snug text-jade-deep group-hover:text-jade">
                        {p.name}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                        {p.introAnswer}
                      </p>
                      <span className="mt-auto pt-3 inline-block text-sm font-medium text-gold transition-transform group-hover:translate-x-1">
                        Source →
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* 右：blog（press 故事），与产品同 level */}
              <aside>
                <h3 className="font-display text-2xl font-medium text-jade-deep">
                  From local looms to the red carpet.
                </h3>
                <p className="mt-3 text-sm text-ink-soft">
                  Stories of the silk we source, from the longevity town that
                  grows it, to the couture gowns that wore it.
                </p>
                <div className="mt-6 flex flex-col gap-5">
                  {pressItems.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/blog/${item.slug}`}
                      className="group flex gap-5 border border-line bg-ivory p-4 transition-colors hover:border-gold"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`/${item.image}`}
                        alt={item.imageAlt}
                        {...imgDims(`/${item.image}`)}
                        loading="lazy"
                        className="aspect-[3/4] w-24 shrink-0 self-start object-cover"
                      />
                      <div className="flex min-w-0 flex-col">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="rounded-full border border-gold/40 px-2.5 py-0.5 font-medium text-gold">
                            {item.type}
                          </span>
                          <span className="text-ink-muted">{item.publishDate}</span>
                        </div>
                        <h4 className="font-display mt-2 text-base font-medium leading-snug text-jade-deep group-hover:text-jade">
                          {item.title}
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                          {item.summary}
                        </p>
                        <span className="mt-auto pt-2 inline-block text-sm font-medium text-gold transition-transform group-hover:translate-x-1">
                          Read article →
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>

                {/* 抓取入口：故事版之外的技术稿在这里兜底，保证每篇至少有首页一条内链 */}
                {offHomepagePosts.length > 0 && (
                  <div className="mt-6 border-t border-line pt-5">
                    <p className="text-xs font-medium uppercase tracking-[0.18em] text-gold">
                      Sourcing guides
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {offHomepagePosts.map((post) => (
                        <li key={post.slug}>
                          <Link
                            href={`/blog/${post.slug}`}
                            className="text-sm font-medium leading-snug text-jade-deep transition-colors hover:text-gold"
                          >
                            {post.title} →
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href="/blog"
                      className="mt-4 inline-block text-sm font-medium text-gold hover:text-jade"
                    >
                      All {blogPosts.length} articles →
                    </Link>
                  </div>
                )}
              </aside>
            </div>
          </div>
        </section>

        {/* Why Us：B2B 批发采购核心风险解决方案 */}
        <section className="bg-ivory">
          <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
            <div className="mb-12">
              <h2 className="font-display text-3xl font-medium text-jade-deep md:text-4xl">
                Why us: built to solve core B2B wholesale sourcing risks
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft">
                Five areas address the key wholesale procurement demands:
                greige and dyed-to-order options, broad product-category
                coverage, applicable certification documentation, ethnic
                product differentiation and responsive custom-order review.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  t: "Greige or Dyed to Order",
                  d: "Raw silk and silk fabrics can be supplied greige or dyed to order, using a standard shade card or custom color matching.",
                },
                {
                  t: "Complete Product Portfolio",
                  d: "Full product portfolio including 6A Grade raw silk, silk fabrics, supporting bulk raw material supply, and finished private label and wholesale orders.",
                },
                {
                  t: "Extensive Industry Immersion",
                  d: "From looms to red carpet, our expertise in textiles, production, fashion design and retail makes us unparalleled in this role.",
                },
                {
                  t: "Documented Compliance Review",
                  d: "Available GOTS, OEKO-TEX Standard 100 Class II, China Organic and ISO files support buyer review within their stated scope and validity. Order applicability is confirmed in writing.",
                },
                {
                  t: "Flexible Cooperation",
                  d: "Diversified flexible cooperation modes: in-stock bulk wholesale, custom private label OEM, full ODM development and high-end limited-edition customized production.",
                },
              ].map((item) => (
                <div
                  key={item.t}
                  className="border border-line bg-ivory-deep p-8 transition-colors hover:border-gold"
                >
                  <h3 className="font-display text-xl font-medium text-jade-deep">
                    {item.t}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                    {item.d}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 采购指南 hub 入口：5 个长尾矩阵骨架页。
            全站级入口是必须的, 没有入链的 hub 会被 Google 当成孤立页，
            下辖的长尾页也就拿不到抓取优先级。 */}
        <section className="bg-ivory">
          <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
            <div className="mb-10">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-gold">
                Buying guides
              </p>
              <h2 className="font-display mt-3 text-3xl font-medium text-jade-deep md:text-4xl">
                Work out the specification before the price
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-soft">
                Five guides on construction, origin, weight, the wholesale
                process and what actually moves cost, written by the people who
                cut the cloth.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  href: "/silk-fabrics",
                  t: "Silk fabric types",
                  d: "22 constructions by weave, momme and use, and which nine we hold as standing products.",
                },
                {
                  href: "/yizhou-raw-silk",
                  t: "Yizhou raw silk",
                  d: "The origin behind the supply, with the official production figures and their qualifying conditions.",
                },
                {
                  href: "/silk-momme-guide",
                  t: "The momme guide",
                  d: "What weight actually measures, and why a greige figure overstates finished momme by a fifth.",
                },
                {
                  href: "/wholesale-silk-fabric",
                  t: "Wholesale silk fabric",
                  d: "Seven steps from enquiry to container, with the trade terms we quote.",
                },
                {
                  href: "/silk-fabric-price-guide",
                  t: "Silk fabric price guide",
                  d: "Six drivers, six ways a quotation misleads, and twelve points to compare.",
                },
                {
                  href: "/samples",
                  t: "Free samples",
                  d: "Mini fabric samples with no material charge worldwide, you cover the courier.",
                },
              ].map((g) => (
                <Link
                  key={g.href}
                  href={g.href}
                  className="group block border border-line bg-ivory-deep p-7 transition-colors hover:border-gold"
                >
                  <h3 className="font-display text-xl font-medium text-jade-deep group-hover:text-jade">
                    {g.t}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                    {g.d}
                  </p>
                  <span className="mt-4 inline-block text-sm font-medium text-gold">
                    Open guide →
                  </span>
                </Link>
              ))}
            </div>
            <p className="mt-8 text-sm leading-relaxed text-ink-soft">
              Sourcing and pricing pages:{" "}
              <Link href="/wholesale-mulberry-silk-fabric/" className="underline">
                mulberry silk fabric wholesale from Yizhou
              </Link>
              ,{" "}
              <Link href="/wholesale-silk-fabric-by-type/" className="underline">
                wholesale silk fabric by type and momme
              </Link>
              ,{" "}
              <Link href="/mulberry-silk-fabric-price/" className="underline">
                mulberry silk fabric price per meter
              </Link>
              , and{" "}
              <Link href="/silk-fabric-manufacturers/" className="underline">
                four checks for a silk fabric manufacturer
              </Link>
              .
            </p>
          </div>
        </section>

        {/* FAQ 索引 */}
        <section className="bg-ivory-deep">
          <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <div className="mb-8">
            <h2 className="font-display text-3xl font-medium text-jade-deep md:text-4xl">
              Sourcing silk from Yizhou, answered.
            </h2>
            <p className="mt-3 max-w-2xl text-base text-ink-soft">
              The questions our B2B buyers ask most, sourcing, MOQ, export
              terms and certification.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {faqs.map((f) => (
              <Link
                key={f.q}
                href="/faq"
                className="group border border-line bg-ivory p-6 transition-colors hover:border-gold"
              >
                <h3 className="text-base font-semibold text-jade-deep group-hover:text-jade">
                  {f.q}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {f.a}
                </p>
              </Link>
            ))}
          </div>
          <Link
            href="/faq"
            className="mt-6 inline-block text-sm font-medium text-gold transition-transform hover:translate-x-1"
          >
            View all FAQs →
          </Link>
          <Link
            href="/silk-mill-audit"
            className="mt-6 ml-6 inline-block text-sm font-medium text-gold transition-transform hover:translate-x-1"
          >
            Mill audit checklist →
          </Link>
          </div>
        </section>

        {/* CTA：深绿底 + 内嵌金边画框 */}
        <section className="bg-jade-deep text-ivory" data-cta-location="home-end">
          <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
            <div className="border border-gold/50 px-8 py-12 md:px-14">
              <h2 className="font-display text-3xl font-medium md:text-4xl">
                Judge the hand before you commit, the sample is free.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-ivory/75">
                Mini fabric samples carry no material charge once availability
                is confirmed, you cover the courier only. Full-size samples are
                chargeable. Need a custom weave or color? Tell us your MOQ,
                deadline and destination.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/samples"
                  className="rounded-full bg-gold-bright px-7 py-3.5 text-sm font-semibold text-jade-deep transition-colors hover:bg-ivory"
                >
                  Get Free Samples
                </Link>
                <Link
                  href="/contact"
                  className="rounded-full border border-ivory/40 px-7 py-3.5 text-sm font-medium text-ivory transition-colors hover:border-gold-bright hover:text-gold-bright"
                >
                  Contact B2B Team
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
