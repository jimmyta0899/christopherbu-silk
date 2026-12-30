import type { Metadata } from "next";
import { pageOpenGraph } from "@/lib/seo-metadata";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { pressItems } from "@/lib/press";

export const metadata: Metadata = {
  title: "About Us: Yizhou Silk & Couture",
  description:
    "Christopher Bu × Yizhou Silk links couture red-carpet heritage with Yizhou, China's largest raw silk producing county, supplying raw silk, greige, dupioni. B2B.",
  alternates: { canonical: "/about" },
  openGraph: pageOpenGraph("/about"),
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <h1 className="font-display text-4xl font-medium text-jade-deep md:text-5xl">
          About Christopher Bu × Yizhou Silk
        </h1>

        <div className="mt-12 max-w-3xl space-y-6 text-base leading-relaxed text-ink-soft">
          <p>
            Christopher Bu is the couture house behind some of the most
            memorable red-carpet silk gowns of the past decade — including the
            &ldquo;Forbidden City&rdquo;-inspired series whose jacquard and silk
            craftsmanship was worn at the Academy Awards and celebrated by
            international media.
          </p>
          <p>
            The house&apos;s founder was born in Yizhou, Guangxi — China&apos;s
            largest raw silk producing county, where mulberry
            sericulture has thrived for centuries and raw silk is graded from 4A
            to 6A, with 5A and 6A the highest tiers.
          </p>
          <p>
            Christopher Bu × Yizhou Silk brings these two threads together:
            couture-grade design judgment, applied to the sourcing of raw silk,
            greige fabric and dupioni from mills across the Yizhou silk district
            — for textile mills, brands and designers worldwide.
          </p>
          <p>
            Alongside in-stock supply, we run custom development and
            private-label programs. Read more about{" "}
            <Link href="/services" className="text-jade underline underline-offset-4 hover:text-jade-deep">
              the services we offer to brands and mills
            </Link>
            .
          </p>
          <p>
            Yizhou&apos;s district government states that the region&apos;s high-grade
            raw silk supplies the raw material chains of luxury houses including
            Louis Vuitton and Hermès. That is an official regional statement,
            not a named supply relationship: being an origin is not the same as
            being a named supplier.
          </p>
        </div>

        {/* 品牌背书 */}
        <section className="mt-16 border-t border-line pt-12">
          <h2 className="font-display text-3xl font-medium text-jade-deep">
            Recognized on the world stage
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {pressItems.map((item) => (
              <Link
                key={item.slug}
                href={`/blog/${item.slug}`}
                className="group block border border-line bg-ivory-deep p-8 transition-colors hover:border-gold"
              >
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="rounded-full border border-gold/40 px-3 py-1 font-medium text-gold">
                    {item.type}
                  </span>
                  <span className="text-ink-muted">{item.publishDate}</span>
                </div>
                <h3 className="font-display mt-4 text-xl font-medium text-jade-deep group-hover:text-jade">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  {item.summary}
                </p>
                <span className="mt-5 inline-block text-sm font-medium text-gold transition-transform group-hover:translate-x-1">
                  Read article →
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* How we work — 9 步合作流程 */}
        <section className="mt-16 border-t border-line pt-12">
          <h2 className="font-display text-3xl font-medium text-jade-deep">
            How we work
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft">
            Nine steps keep specifications, commercial terms, sampling, bulk
            production and delivery aligned.
          </p>
          <ol className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              { t: "Inquiry", d: "Share the product, quantity, target market and custom specifications." },
              { t: "Customized solutions", d: "We recommend the material, construction, branding and packaging route for written confirmation." },
              { t: "Price quotation", d: "Formal quotation with reference MOQ, lead time and service charges." },
              { t: "Sample proofing", d: "Physical sample produced for buyer confirmation." },
              { t: "Sales contract", d: "Approved specifications, tolerances and commercial terms locked in signed documents." },
              { t: "Production", d: "Bulk production against the confirmed material, approved sample and workmanship standard." },
              { t: "Inspection", d: "Comprehensive inspection of quality and all details." },
              { t: "Payment", d: "Deposit and balance settled under the verified pro forma invoice or contract." },
              { t: "Delivery", d: "Packed and dispatched under the confirmed route, Incoterm and schedule." },
            ].map((step, i) => (
              <li key={step.t} className="border border-line bg-ivory-deep p-6">
                <p className="text-xs font-medium text-gold">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="font-display mt-2 text-lg font-medium text-jade-deep">
                  {step.t}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {step.d}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section id="editorial-process" className="mt-16 border-t border-line pt-12">
          <h2 className="font-display text-3xl font-medium text-jade-deep">
            Editorial process and corrections
          </h2>
          <div className="mt-6 max-w-3xl space-y-4 text-sm leading-relaxed text-ink-soft">
            <p>
              Editorial process: guides and product pages on this site are
              reviewed by the
              Christopher Bu editorial team before publication. Figures that
              come from a standard, a study or an official source are cited
              on the page where they are used.
            </p>
            <p>
              Corrections policy: corrections and sourcing queries go to
              the{" "}
              <Link href="/contact" className="underline underline-offset-2 hover:text-gold">
                B2B team
              </Link>
              . When a correction changes a published figure or
              specification, the page is updated and its Updated date is
              revised.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
