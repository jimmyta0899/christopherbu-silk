import { InquiryCta } from "@/components/InquiryCta";
import type { Metadata } from "next";
import { pageOpenGraph } from "@/lib/seo-metadata";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CoutureGallery } from "./CoutureGallery";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title:
    "Couture Design: The Art of Silk",
  description:
    "Christopher Bu couture: gowns showing how mulberry silk carries embroidery, drape and structure, from Yizhou, China's largest raw silk producing county.",
  alternates: { canonical: "/couture" },
  openGraph: pageOpenGraph("/couture"),
};

export default function CouturePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Christopher Bu Couture Design Inspiration",
    description:
      "Couture design inspiration from the Christopher Bu house, illustrating how premium mulberry silk is used in high-fashion garments.",
    isPartOf: { "@type": "WebSite", name: siteConfig.name },
  };

  return (
    <>
      <Header />
      <main id="main-content" className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* 面包屑 */}
        <nav className="text-sm text-ink-muted">
          <Link href="/" className="hover:text-jade">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-ink-soft">Couture</span>
        </nav>

        {/* 标题 */}
        <div className="mt-8">
          <h1 className="font-display text-4xl font-medium text-jade-deep md:text-5xl">
            Couture Design Inspiration
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-ink-soft">
            The Christopher Bu house is known for gowns that blend oriental embroidery with couture structure. These studies show how the drape, lustre and hand of premium mulberry silk — sourced from Yizhou, China&apos;s largest raw silk producing county — carry the art of the atelier.
          </p>
        </div>

        {/* 看秀画廊 */}
        <h2 className="mt-14 font-display text-2xl font-medium text-jade-deep md:text-3xl">
          Selected gowns from the house archive
        </h2>
        <CoutureGallery />

        {/* 引导语：回到产品/面料 */}
        <section className="mt-14 border-t border-line pt-10">
          <p className="text-sm leading-relaxed text-ink-muted">
            Explore the raw material behind these silhouettes — premium mulberry raw silk, greige fabric and dupioni, sourced from mills across the Yizhou silk district and offered for the global couture and fashion industry. Yizhou&apos;s district government states that the region&apos;s high-grade raw silk supplies the raw material chains of luxury houses including Louis Vuitton and Hermès. That is an official regional statement, not a named supply relationship: being an origin is not the same as being a named supplier.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              href="/products"
              className="border border-jade px-6 py-2.5 text-sm font-medium text-jade transition-colors hover:bg-jade hover:text-ivory"
            >
              View silk products
            </Link>
            <Link
              href="/rtw"
              className="border border-line px-6 py-2.5 text-sm font-medium text-ink-soft transition-colors hover:border-jade hover:text-jade"
            >
              Ready-to-wear archive
            </Link>
          </div>
        </section>
      <InquiryCta />
      </main>
      <Footer />
    </>
  );
}
