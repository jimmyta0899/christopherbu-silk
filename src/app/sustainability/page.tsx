import { InquiryCta } from "@/components/InquiryCta";
import type { Metadata } from "next";
import Link from "next/link";
import { pageOpenGraph } from "@/lib/seo-metadata";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Sustainability & Traceability",
  description:
    "Traceable mulberry raw silk and greige fabric from Yizhou; OEKO-TEX 100 and GOTS certificate documents held by local manufacturers, provided on request.",
  keywords: [
    "sustainable silk fabric B2B",
    "traceable mulberry silk supplier",
    "GOTS certified silk fabric",
    "OEKO-TEX 100 silk fabric",
  ],
  alternates: { canonical: "/sustainability" },
  openGraph: pageOpenGraph("/sustainability"),
};

export default function SustainabilityPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <h1 className="font-display text-4xl font-medium text-jade-deep md:text-5xl">
          Traceable silk, from origin to shipment.
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-ink-soft">
          Mulberry silk is a natural protein fiber. Whether a finished silk product biodegrades depends on its fiber content, dyes, finishes and disposal conditions. We prioritize traceable sourcing and documents that buyers can verify.
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <div className="border border-line p-8">
            <h2 className="font-display text-2xl font-medium text-jade-deep">
              {siteConfig.certifications.oekoTex.label}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              OEKO-TEX STANDARD 100 tests for harmful substances against the
              limits and articles stated on the certificate; the certificate scope
              is provided with the quotation.
            </p>
            <p className="mt-3 text-sm text-ink-muted">
              {siteConfig.certifications.oekoTex.note}
            </p>
          </div>
          <div className="border border-line p-8">
            <h2 className="font-display text-2xl font-medium text-jade-deep">
              {siteConfig.certifications.gots.label}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              The leading standard for organic textiles, covering environmental
              and social criteria from fiber to finished cloth.
            </p>
            <p className="mt-3 text-sm text-ink-muted">
              {siteConfig.certifications.gots.note}
            </p>
          </div>
          <div className="border border-line p-8 md:col-span-2">
            <h2 className="font-display text-2xl font-medium text-jade-deep">
              {siteConfig.certifications.gotsOrganic.label}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Organic status is supplied under our local manufacturer&apos;s GOTS
              certificate. The certified scope lists the covered process steps —
              boiling, pre-treatment, spinning and weaving — for organic raw
              silk, greige yarns and greige fabrics. The certificate number,
              holder, validity and product scope are provided with the quotation
              for independent verification before ordering.
            </p>
            <p className="mt-3 text-sm text-ink-muted">
              {siteConfig.certifications.gotsOrganic.note}
            </p>
          </div>
          <div className="border border-line p-8">
            <h2 className="font-display text-2xl font-medium text-jade-deep">
              {siteConfig.certifications.chinaOrganic.label}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              China Organic certification and quality-system files are available
              alongside GOTS and OEKO-TEX, for buyers with domestic or
              destination-market organic requirements.
            </p>
            <p className="mt-3 text-sm text-ink-muted">
              {siteConfig.certifications.chinaOrganic.note}
            </p>
          </div>
          <div className="border border-line p-8">
            <h2 className="font-display text-2xl font-medium text-jade-deep">
              {siteConfig.certifications.destinationMarket.label}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              California Prop 65, EU textile-safety and other destination-market
              requirements are reviewed against product-specific test reports
              before order approval.
            </p>
            <p className="mt-3 text-sm text-ink-muted">
              {siteConfig.certifications.destinationMarket.note}
            </p>
          </div>
        </div>

        <p className="mt-10 text-sm leading-relaxed text-ink-soft">
          A certificate says little until it is read against a scope. The{" "}
          <Link href="/certificates/" className="underline">
            certificates page
          </Link>{" "}
          sets out which document covers which material, the{" "}
          <Link href="/products/raw-silk/" className="underline">
            raw silk sheet
          </Link>{" "}
          lists what can be supplied as GOTS-certified organic, and the{" "}
          <Link href="/trade-terms/" className="underline">
            trade terms
          </Link>{" "}
          explain how certificate numbers and validity dates are released with a
          quotation.
        </p>
        <p className="mt-4 text-sm leading-relaxed text-ink-soft">
          The same document-first approach applies to{" "}
          <Link href="/wholesale-silk-yarn/" className="underline">
            wholesale silk yarn from Yizhou in 20/22D and 13/19D, grades 4A to 6A
          </Link>
          , with availability and certificate scope confirmed in the written quotation.
        </p>

        <section className="mt-14 border-t border-line pt-10">
          <h2 className="font-display text-2xl font-medium text-jade-deep">
            Frequently asked questions
          </h2>
          <div className="mt-5 space-y-4">
            {[
              {
                q: "Is mulberry silk sustainable?",
                a: "Mulberry silk is a natural protein fiber; biodegradation depends on fiber content, dyes, finishes and disposal conditions. As a plant-based material, mulberry cultivation also plays a role in soil and carbon cycling, the extent of which depends on local practice.",
              },
              {
                q: "Can you provide OEKO-TEX or GOTS certification?",
                a: "Certification is held by our local manufacturers. The certificate number is provided with your quotation, so you can verify it independently before ordering.",
              },
              {
                q: "Do you supply GOTS-certified organic silk?",
                a: "Organic silk is supplied under a GOTS certificate held by our local manufacturer, covering the process and products listed on that certificate for organic raw silk, greige yarns and greige fabrics. The certificate number, holder, validity and scope are provided with your quotation so a buyer can verify them independently before ordering.",
              },
              {
                q: "Is the silk traceable to origin?",
                a: "We source from mills across the Yizhou silk district and can provide origin documentation and records aligned to your order, subject to destination-market requirements.",
              },
            ].map((f) => (
              <div key={f.q} className="border border-line p-6">
                <h3 className="text-base font-semibold text-jade-deep">{f.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {f.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      <InquiryCta />
      </main>
      <Footer />
    </>
  );
}
