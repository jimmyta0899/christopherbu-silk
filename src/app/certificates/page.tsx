import { InquiryCta } from "@/components/InquiryCta";
import type { Metadata } from "next";
import { pageOpenGraph } from "@/lib/seo-metadata";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Certifications: GOTS, OEKO-TEX, Organic",
  description:
    "Yizhou local manufacturer certificate documents: GOTS, OEKO-TEX 100 Class II, China Organic and quality systems. Numbers and validity with quotation.",
  keywords: [
    "OEKO-TEX 100 silk fabric",
    "GOTS certified silk fabric B2B",
    "organic silk GOTS certified",
    "China Organic silk certification",
    "silk fabric Prop 65 compliance",
    "silk fabric quality inspection",
    "Yizhou silk certification",
  ],
  alternates: { canonical: "/certificates" },
  openGraph: pageOpenGraph("/certificates"),
};

export default function CertificatesPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="mx-auto max-w-3xl px-6 py-16 md:py-20">
        <h1 className="font-display text-4xl font-medium text-jade-deep md:text-5xl">
          Certifications & compliance
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-ink-soft">
          Silk that can be supplied against the standards your buyers require,
          with certificate documents held by our local manufacturer in Yizhou
          and provided with the quotation for independent verification.
        </p>

        <div className="mt-12 space-y-6">
          <div className="border border-line bg-ivory-deep p-8">
            <h2 className="font-display text-2xl font-medium text-jade-deep">
              OEKO-TEX® STANDARD 100 (Class II)
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              OEKO-TEX STANDARD 100 is a testing and certification system for
              harmful substances. The certificate scope, tested articles and
              limits are provided with the quotation; do not read the label as
              covering untested articles or uses.
            </p>
            <p className="mt-3 text-sm font-medium text-gold">
              Certificate number, holder and validity provided on quotation and shipping documents.
            </p>
          </div>

          <div className="border border-line bg-ivory-deep p-8">
            <h2 className="font-display text-2xl font-medium text-jade-deep">
              GOTS (Global Organic Textile Standard)
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Our local manufacturer&apos;s GOTS certificate scope covers the organic
              status and listed processing of our mulberry silk, including the
              organic forms supplied as raw silk, greige yarns and greige
              fabrics. The certificate number, holder, validity and product scope
              are provided with the quotation so buyers can verify them in the
              GOTS public license database.
            </p>
            <p className="mt-3 text-sm font-medium text-gold">
              Certificate number and license details provided on quotation.
            </p>
          </div>

          <div className="border border-line bg-ivory-deep p-8">
            <h2 className="font-display text-2xl font-medium text-jade-deep">
              China Organic &amp; quality-system files
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              China Organic certification and quality-system files are also
              available for qualified buyer review, alongside GOTS and
              OEKO-TEX Standard 100 Class II. Each file is shared within its
              own listed document scope.
            </p>
            <p className="mt-3 text-sm font-medium text-gold">
              Available for qualified buyer review within each document's
              listed scope.
            </p>
          </div>

          <div className="border border-line bg-ivory-deep p-8">
            <h2 className="font-display text-2xl font-medium text-jade-deep">
              Destination-market compliance
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              California Proposition 65, EU textile-safety and other
              destination-market requirements are reviewed against
              product-specific test reports, and confirmed in writing before
              order approval — so the certification position for your market is
              clear before you commit.
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-line pt-8">
          <h2 className="font-display text-2xl font-medium text-jade-deep">
            Quality inspection
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">
            Every order is inspected for grade, denier/momme, width and hand
            before shipment. We confirm specification against current mill
            availability before quotation — so what you order is what ships.
          </p>
        </div>

        <div className="mt-10 border-t border-line pt-8">
          <h2 className="font-display text-2xl font-medium text-jade-deep">
            Verify with the issuing authority
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">
            Certificate and license numbers are provided on the written
            quotation and shipping documents. You can verify the standard body
            directly:
          </p>
          <ul className="mt-4 space-y-3 text-sm text-ink-soft">
            <li>
              <a
                href="https://www.oeko-tex.com/en/label-check/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-jade hover:underline"
              >
                OEKO-TEX® label check
              </a>{" "}
              — verify a certified company / label.
            </li>
            <li>
              <a
                href="https://global-standards.org/suppliers/certified-suppliers"
                target="_blank"
                rel="noopener noreferrer"
                className="text-jade hover:underline"
              >
                GOTS public license database
              </a>{" "}
              to look up a GOTS license by company or license number.
            </li>
            <li>
              Raw silk grading follows <strong>GB/T 1797-2008</strong> (Chinese
              national standard for raw silk).
            </li>
          </ul>
          <p className="mt-4 text-sm leading-relaxed text-ink-soft">
            Before you travel, work through the{" "}
            <Link
              href="/blog/buyer-factory-audit-checklist-silk/"
              className="text-jade hover:underline"
            >
              mill audit compliance checklist
            </Link>{" "}
            and settle each documentary row in writing first. For the
            step-by-step database checks on a GOTS or OEKO-TEX record, see{" "}
            <Link
              href="/blog/verify-silk-certificates/"
              className="text-jade underline underline-offset-4 hover:text-jade-deep"
            >
              how to verify GOTS and OEKO-TEX certificates
            </Link>
            .
          </p>
        </div>

          <p className="mt-4 text-sm leading-relaxed text-ink-soft">
            The certificate-verification workflow on this page is documented in a citable dataset (Version 0.2.0, CC-BY-4.0): 
            <a href="https://doi.org/10.5281/zenodo.25684370" className="text-jade underline underline-offset-4 hover:text-jade-deep">doi:10.5281/zenodo.25684370</a>.
          </p>

        <div className="mt-12">
          <Link
            href="/contact"
            className="inline-block rounded-full bg-jade px-7 py-3.5 text-sm font-medium text-ivory transition-colors hover:bg-jade-deep"
          >
            Request certificates with quotation
          </Link>
        </div>
      <InquiryCta />
      </main>
      <Footer />
    </>
  );
}
