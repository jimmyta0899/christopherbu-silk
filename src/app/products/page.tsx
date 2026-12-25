import type { Metadata } from "next";
import { pageOpenGraph } from "@/lib/seo-metadata";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { products } from "@/lib/products";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Silk Products: Raw Silk, Satin, Dupioni",
  description:
    "B2B range from Yizhou: mulberry raw silk (20/22D, dupion, luxury, GOTS), greige, dupioni, satin, jacquard luo, georgette, habotai, stretch & blended.",
  alternates: { canonical: "/products" },
  openGraph: pageOpenGraph("/products"),
};

export default function ProductsPage() {
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Silk products from Yizhou, China",
    numberOfItems: products.length,
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.name,
      url: `${siteConfig.url}/products/${p.slug}/`,
    })),
  };

  return (
    <>
      <Header />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <main id="main-content" className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <h1 className="font-display text-4xl font-medium text-jade-deep md:text-5xl">
          Silk supply from Yizhou, for the global textile industry.
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-ink-soft">
          Nine core silk categories, sourced from mills across the Yizhou silk district and curated under the design eye of the Christopher Bu couture house.
        </p>

        <div className="mt-14 grid gap-10 md:grid-cols-2">
          {products.map((p) => (
            <Link
              key={p.slug}
              href={`/products/${p.slug}`}
              className="group border border-line p-8 transition-colors hover:border-jade"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gold">
                  {p.featured ? "Core supply" : "On request"}
                </p>
              </div>
              <h2 className="font-display mt-4 text-2xl font-medium text-jade-deep group-hover:text-jade">
                {p.name}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                {p.introAnswer}
              </p>
              <span className="mt-5 inline-block text-sm font-medium text-gold transition-transform group-hover:translate-x-1">
                View details →
              </span>
            </Link>
          ))}
        </div>
        <p className="mt-10 text-sm leading-relaxed text-ink-soft">
          Buying direct from Yizhou:{" "}
          <Link href="/mulberry-silk-yarn/" className="text-jade underline underline-offset-4 hover:text-jade-deep">
            buy mulberry silk yarn in 20/22D and 13/19D, 4A to 6A grades
          </Link>{" "}
          or{" "}
          <Link href="/buy-mulberry-silk-fabric/" className="text-jade underline underline-offset-4 hover:text-jade-deep">
            buy mulberry silk fabric by weave, momme and width
          </Link>
          . Both pages state the specification to confirm on a sample before a written quotation.
        </p>
      </main>
      <Footer />
    </>
  );
}
