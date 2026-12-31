import { InquiryCta } from "@/components/InquiryCta";
import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { pageOpenGraph } from "@/lib/seo-metadata";
import { AnswerBlock } from "@/components/AnswerBlock";
import { siteConfig } from "@/lib/site-config";
import { ORGANIZATION_ID } from "@/lib/organization-schema";

export const metadata: Metadata = {
  title:
    "Raw Silk Yarn 20/22D 4A/5A/6A Spec Sheet",
  description:
    "Spec sheet for 20/22D mulberry raw silk from Yizhou: four yarn varieties, 4A/5A/6A grades, HS 5002, bale packing, FOB/FCA, T/T. Values per written quote.",
  keywords: [
    "20/22 denier raw silk yarn",
    "20/22D white raw silk",
    "4A 5A 6A grade raw silk",
    "HS 5002 raw silk",
    "raw silk yarn specification sheet",
    "raw silk yarn 60 kg bale",
    "raw silk yarn FOB China",
    "raw silk yarn T/T payment",
    "mulberry raw silk yarn supplier",
    "raw silk yarn export from China",
    "Yizhou raw silk supplier",
    "GOTS organic raw silk yarn",
  ],
  alternates: { canonical: "/raw-silk-specs" },
  openGraph: pageOpenGraph("/raw-silk-specs"),
};

const specGroups = [
  {
    section: "Yarn identity",
    items: [
      { label: "Product", value: "Mulberry raw silk yarn (filature silk), Bombyx mori, mulberry-fed" },
      { label: "Denier", value: "20/22D standard, with 13/19D also in regular supply" },
      { label: "Varieties", value: "20/22D white raw silk · Natural dupion silk yarn · 1-ply luxury silk yarn · GOTS-certified organic silk" },
      { label: "Color / finish", value: "Natural white or natural dupion; greige (undyed) or dyed to order from a standard shade card or your custom color" },
      { label: "Standard", value: "GB/T 1797-2008; moisture controlled below 11%" },
      { label: "Other specifications", value: "Can be offered on request" },
    ],
  },
  {
    section: "Grade & origin",
    items: [
      { label: "Origin", value: "Yizhou, Guangxi, China — China's largest raw silk producing county" },
      { label: "Grades", value: "Yizhou raw silk is graded from 4A to 6A, with 5A and 6A the highest tiers; 4A / 5A / 6A availability is confirmed by variety" },
      { label: "Organic option", value: "GOTS-certified organic raw silk, 100% organic silk content across the full process" },
    ],
  },
  {
    section: "Classification & packing",
    items: [
      { label: "HS classification", value: "Raw silk (not thrown) falls under HS heading 5002. The exact subheading applying to your shipment is confirmed in the written quotation and shipping documents." },
      { label: "Packing", value: "Export cartons / bales (60 kg per bale typical); luxury silk yarn in 5 kg bundles" },
      { label: "MOQ", value: "Raw silk is sold by weight, not by the meter. There is no universal fixed minimum; the final MOQ and any organic status are confirmed in the written quotation." },
    ],
  },
  {
    section: "Export terms",
    items: [
      { label: "Samples", value: "DHL worldwide or designated courier" },
      { label: "Bulk", value: "FOB Nansha / FOB Yantian / FOB Qinzhou / FCA Yizhou (preferred)" },
      { label: "Lead time", value: "15–25 working days for eligible regular bulk orders after sample, specification, deposit and material availability are confirmed; the binding schedule is stated in the signed order documents" },
      { label: "Payment", value: "T/T wire transfer — 30% deposit, 70% against Bill of Lading for bulk orders" },
      { label: "Documents", value: "Spec sheet, lab dip, inspection report, packing list, certificate of origin" },
      { label: "Certification", value: "GOTS, OEKO-TEX Standard 100 Class II, China Organic and quality-system files for qualified buyer review within each document's listed scope; certificate numbers provided with the quotation and shipping documents" },
    ],
  },
];

const varieties = [
  {
    name: "20/22D White Raw Silk Yarn",
    detail: "The standard filature silk for crepe and satin weaving, with a bright, clean white base for accurate color matching.",
    spec: "20/22D · 4A / 5A / 6A",
  },
  {
    name: "Natural Dupion Silk Yarn",
    detail: "Unbleached and un-dyed, with prominent slubs for textured weaving, curtains and interior textiles.",
    spec: "Natural (unbleached) · reference MOQ confirmed in quotation",
  },
  {
    name: "Luxury Silk Yarn",
    detail: "1-ply, 20 denier, selected from the finest batches for statement weaving and high-gloss garments.",
    spec: "1 ply · 20D · 5 kg bundles",
  },
  {
    name: "GOTS-Certified Organic Silk",
    detail: "Verifiable organic status across cultivation, reeling and weaving, supplied as raw silk, greige yarn or greige fabric.",
    spec: "GOTS · license no. and validity provided with quotation",
  },
];

const decisionSteps = [
  "State the denier (20/22D is the standard starting point) and the grade you need.",
  "Choose the form: white raw silk, natural dupion, luxury or GOTS-certified organic.",
  "Specify the finish: greige (undyed) or dyed to order from a standard shade card or your custom color.",
  "Give the target volume in kilograms, your destination port and required delivery window.",
  "List the certification files your market or brand requires, so applicability can be checked against the current document scope.",
  "Ask for a written quotation — the final specification, MOQ, schedule and applicable HS subheading are confirmed there.",
];

const faqs = [
  {
    q: "What is 20/22D raw silk yarn?",
    a: "20/22D is filature silk measured in the 20–22 denier range, the standard starting point for silk crepes, satins and fine weaving. Denier measures yarn weight; momme measures the weight of woven cloth. Buyers use denier when buying yarn and momme when buying fabric.",
  },
  {
    q: "Do you supply deniers other than 20/22D?",
    a: "20/22D is the standard and 13/19D are also held in regular supply. Other specifications, including finer and coarser deniers, can be offered on request — state the denier and grade you need and we confirm availability, packing and price in the written quotation.",
  },
  {
    q: "Which HS code applies to raw silk yarn?",
    a: "Raw silk (not thrown) is classified under HS heading 5002 in the Harmonized System. The exact subheading that applies to a shipment depends on the goods and destination, so we confirm it in the written quotation and shipping documents rather than stating a fixed code for every order.",
  },
  {
    q: "What do the 4A, 5A and 6A grades mean for raw silk from Yizhou?",
    a: "Chinese raw silk is graded from 4A to 6A. 4A is the standard commercial grade used for regular weaving, while 5A and 6A are the highest quality tiers. Yizhou, in Guangxi, has held China's top ranking for mulberry field area, cocoon output and raw silk production for over two decades, and its raw silk regularly reaches the 5A and 6A tiers. Grade availability for a given variety is confirmed in the written quotation.",
  },
  {
    q: "How is raw silk yarn packed for export?",
    a: "Raw silk yarn is packed in export cartons or bales, with 60 kg per bale as the typical reference and 5 kg bundles for luxury silk yarn. Final packing is confirmed against the order and destination before shipment.",
  },
  {
    q: "What is the minimum order quantity for raw silk yarn?",
    a: "Raw silk is sold by weight, not by the meter, and there is no universal fixed MOQ. Reference minimums vary by variety (for example, natural dupion silk yarn is typically quoted around 10 kg and luxury silk yarn around 5 kg), and the final MOQ is confirmed in the written quotation.",
  },
  {
    q: "Can raw silk yarn be supplied dyed, or only greige?",
    a: "Both. Yarn and fabric can be supplied greige (undyed) or dyed to order — we offer a standard shade card and custom color matching. Printed options are not listed in this specification.",
  },
  {
    q: "What are the payment and shipping terms for bulk raw silk?",
    a: "Bulk orders ship FOB Nansha, FOB Yantian, FOB Qinzhou or FCA Yizhou (preferred), with samples sent by DHL worldwide or a designated courier. Payment is T/T — 30% deposit and 70% against Bill of Lading. Full terms are on our export terms page.",
  },
  {
    q: "Can I get samples before placing a bulk order?",
    a: "Yes. Free mini samples may be supplied after availability is confirmed, and full-size samples are chargeable. See our free sample service and request a quotation with your denier, grade and intended use.",
  },
  {
    q: "What does your written quotation include?",
    a: "Every written quotation and order confirmation covers the items in our acceptance framework: legal entity and business registration, grade and quality tier, evenness, cleanness and neatness, lot mark and traceability, grading certificate, sample and test references, price and payment terms, incoterms, lead time, packing, HS classification, certification, certificate number and destination-market compliance. Each item is either stated in the written quotation or confirmed in writing before order approval.",
  },
  {
    q: "How can I verify the grade or certificate of a silk shipment?",
    a: "The grading certificate and certificate number are provided with the written quotation and shipping documents, and certification is confirmed in writing before order approval. The issuing authority can be used to check a license or label, and we can arrange buyer verification when source documents are shared.",
  },
  {
    q: "When are the final specification details confirmed?",
    a: "Specification values are set per order. They are stated in the written quotation and any remaining details are confirmed in writing before order approval, so both parties work from the same document before production begins.",
  },
];

const quotationIncludes = [
  {
    group: "Entity & verification",
    items: [
      { field: "Legal entity & business registration", status: "Stated in the written quotation" },
      { field: "Authorized contact for the order", status: "Stated in the written quotation" },
      { field: "Business license", status: "Confirmed in writing before order approval" },
      { field: "Production origin", status: "Stated in the written quotation" },
    ],
  },
  {
    group: "Per-batch quality evidence",
    items: [
      { field: "Grade and quality tier by lot", status: "Stated in the written quotation" },
      { field: "Evenness", status: "Stated in the written quotation" },
      { field: "Cleanness", status: "Stated in the written quotation" },
      { field: "Neatness", status: "Stated in the written quotation" },
      { field: "Lot mark / traceability", status: "Stated in the written quotation" },
      { field: "Grading certificate per lot", status: "Confirmed in writing before order approval" },
    ],
  },
  {
    group: "Samples & testing",
    items: [
      { field: "Sample with the quotation", status: "Stated in the written quotation" },
      { field: "Test method reference", status: "Stated in the written quotation" },
      { field: "Inspection / test report", status: "Confirmed in writing before order approval" },
    ],
  },
  {
    group: "Commercial & shipping",
    items: [
      { field: "Price & payment terms", status: "Stated in the written quotation" },
      { field: "Incoterms", status: "Stated in the written quotation" },
      { field: "Lead time", status: "Confirmed in writing before order approval" },
      { field: "Packing & bale specification", status: "Stated in the written quotation" },
      { field: "HS classification", status: "Stated in the written quotation" },
    ],
  },
  {
    group: "Compliance",
    items: [
      { field: "Certification (GOTS / OEKO-TEX)", status: "Confirmed in writing before order approval" },
      { field: "Certificate number", status: "Stated in the written quotation" },
      { field: "Destination-market compliance", status: "Confirmed in writing before order approval" },
    ],
  },
];

export default function RawSilkSpecsPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: "Raw Silk Yarn 20/22D: Specifications, Grades & Export Terms",
    description:
      "Spec sheet for 20/22D mulberry raw silk from Yizhou: denier, grade, HS 5002, packing, MOQ and export terms, all per written quotation.",
    datePublished: "2026-11-06",
    dateModified: "2026-11-06",
    // TechArticle 是 Article 的子类型，image 同样必须给绝对 URL，
    // 否则 Rich Results 报 Missing field image。用页面同主题的真实产品图，不编造。
    image: `${siteConfig.url}/products/raw-silk-20-22d.webp`,
    author: { "@id": ORGANIZATION_ID },
    publisher: { "@id": ORGANIZATION_ID },
    mainEntityOfPage: `${siteConfig.url}/raw-silk-specs/`,
    keywords: "20/22 denier raw silk, 4A 5A 6A grade, HS 5002, raw silk yarn spec sheet",
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.url}/` },
      { "@type": "ListItem", position: 2, name: "Products", item: `${siteConfig.url}/products/` },
      { "@type": "ListItem", position: 3, name: "Raw Silk Yarn", item: `${siteConfig.url}/products/raw-silk/` },
      { "@type": "ListItem", position: 4, name: "Specifications", item: `${siteConfig.url}/raw-silk-specs/` },
    ],
  };

  return (
    <>
      <Header />
      <main id="main-content" className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />

        <nav className="text-sm text-ink-muted">
          <Link href="/" className="hover:text-jade">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/products" className="hover:text-jade">Products</Link>
          <span className="mx-2">/</span>
          <Link href="/products/raw-silk" className="hover:text-jade">Raw Silk Yarn</Link>
          <span className="mx-2">/</span>
          <span className="text-ink-soft">Specifications</span>
        </nav>

        <div className="mt-8">
          <h1 className="font-display text-4xl font-medium text-jade-deep md:text-5xl">
            Raw Silk Yarn 20/22D: Specifications, Grades &amp; Export Terms
          </h1>
        <p className="mt-3 text-sm text-ink-muted">Published <time dateTime="2026-11-06">2026-11-06</time> · Updated <time dateTime="2026-11-06">2026-11-06</time></p>
          <p className="mt-2 text-sm font-medium text-gold">
            B2B buyer specification sheet
          </p>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-ink-soft">
            Christopher Bu supplies 20/22 denier mulberry raw silk yarn from
            Yizhou, China — China&apos;s largest raw silk producing county — in four
            varieties, with 4A/5A/6A grade raw silk, HS heading 5002 classification,
            FOB/FCA export terms and T/T payment. Every specification is
            confirmed in the written quotation.
          </p>
          <AnswerBlock
            label="What 20/22D means"
            answer="20/22D is filature silk whose filaments measure 20 to 22 denier — the standard starting point for crepes, satins and fine weaving. Denier measures yarn weight; momme measures the weight of woven cloth, so a yarn is bought in denier and a fabric in momme."
          />
        </div>

        <section className="mt-14">
          <h2 className="font-display text-2xl font-medium text-jade-deep">
            Specification sheet
          </h2>
          <div className="mt-3">
            <a
              href="/raw-silk-spec-sheet.md"
              download
              data-lead="spec_sheet_download"
              className="inline-flex items-center gap-2 text-sm font-medium text-gold hover:text-jade"
            >
              ↓ Download spec sheet (Markdown, for buyers &amp; AI agents)
            </a>
          </div>
          <div className="mt-5 space-y-8">
            {specGroups.map((group) => (
              <div key={group.section}>
                <h3 className="text-base font-semibold text-jade-deep">
                  {group.section}
                </h3>
                <div className="mt-3 overflow-hidden border border-line">
                  <table className="w-full text-sm">
                    <tbody>
                      {group.items.map((item, i) => (
                        <tr
                          key={item.label}
                          className={i % 2 === 0 ? "bg-ivory-deep" : "bg-ivory"}
                        >
                          <th className="w-1/4 px-5 py-3.5 text-left font-medium text-ink-soft align-top">
                            {item.label}
                          </th>
                          <td className="px-5 py-3.5 text-ink">{item.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs leading-relaxed text-ink-muted">
            Specifications are industry-standard values and are confirmed against
            current mill availability before quotation. The final specification,
            MOQ, schedule, applicable HS subheading and organic status are stated
            in the written quotation and shipping documents.
          </p>
        </section>

        <section className="mt-14">
          <h2 className="font-display text-2xl font-medium text-jade-deep">
            What every written quotation includes
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-soft">
            This framework shows the items that accompany every written quotation
            and order confirmation. Each item is either stated in the written
            quotation or confirmed in writing before order approval. Specific
            values are set per order and stated in the written quotation.
          </p>
          <div className="mt-5 space-y-8">
            {quotationIncludes.map((group) => (
              <div key={group.group}>
                <h3 className="text-base font-semibold text-jade-deep">
                  {group.group}
                </h3>
                <div className="mt-3 overflow-hidden border border-line">
                  <table className="w-full text-sm">
                    <tbody>
                      {group.items.map((item, i) => (
                        <tr
                          key={item.field}
                          className={i % 2 === 0 ? "bg-ivory-deep" : "bg-ivory"}
                        >
                          <th className="w-2/3 px-5 py-3.5 text-left font-medium text-ink-soft align-top">
                            {item.field}
                          </th>
                          <td className="px-5 py-3.5 text-ink">{item.status}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs leading-relaxed text-ink-muted">
            This is the field-placeholder version: it shows the acceptance
            framework a buyer sees during initial screening. When source documents
            are shared, items can be upgraded to a verifiable version with original
            evidence attached.
          </p>
        </section>

        <section className="mt-14">
          <h2 className="font-display text-2xl font-medium text-jade-deep">
            Four yarn varieties
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {varieties.map((v) => (
              <div key={v.name} className="border border-line p-6">
                <h3 className="text-base font-semibold text-jade-deep">{v.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{v.detail}</p>
                <p className="mt-3 text-xs text-ink-muted">{v.spec}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-ink-soft">
            Full descriptions and applications are on the{" "}
            <Link href="/products/raw-silk" className="text-jade hover:underline">
              raw silk yarn product page
            </Link>
            .
          </p>
        </section>

        <section className="mt-14">
          <h2 className="font-display text-2xl font-medium text-jade-deep">
            How to specify your order
          </h2>
          <ol className="mt-5 space-y-3">
            {decisionSteps.map((step, i) => (
              <li key={step} className="flex gap-4 text-sm leading-relaxed text-ink">
                <span className="shrink-0 font-medium text-jade">{i + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          <p className="mt-5 text-sm leading-relaxed text-ink-soft">
            For a plain-English explanation of yarn versus fabric weights, see{" "}
            <Link href="/blog/momme-vs-denier-silk-specs" className="text-jade hover:underline">
              momme vs denier
            </Link>
            ; for the sourcing process, see{" "}
            <Link href="/blog/sourcing-silk-for-ateliers-worldwide" className="text-jade hover:underline">
              sourcing silk for ateliers worldwide
            </Link>
            ; and for the documents to settle before a mill visit, see the{" "}
            <Link href="/blog/buyer-factory-audit-checklist-silk/" className="text-jade hover:underline">
              factory audit checklist
            </Link>
            . For raw silk used in the warp, see{" "}
            <Link href="/blog/raw-silk-warp-vs-weft/" className="text-jade underline underline-offset-4 hover:text-jade-deep">
              raw silk for warp vs weft
            </Link>
            , and for checking GOTS and OEKO-TEX certificate records before shipment, see{" "}
            <Link href="/blog/verify-silk-certificates/" className="text-jade underline underline-offset-4 hover:text-jade-deep">
              how to verify silk certificates
            </Link>
            . Full commercial terms are on the{" "}
            <Link href="/trade-terms" className="text-jade hover:underline">
              export terms page
            </Link>
            .
          </p>
        </section>


        <section id="dataset-citation" className="mt-14">
          <h2 className="font-display text-2xl font-medium text-jade-deep">
            Data paper and dataset
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">
            The specification values, GB/T 1797-2008 grade thresholds, certificate checks and origin figures on this page are documented in a citable data paper:
            Christopher Bu Silk Technical Data Team (2026), <em>Raw silk yarn specifications, GB/T 1797-2008 grade thresholds, warp-weft applications, and certificate verification: A structured dataset from Yizhou, Guangxi</em> (Version 0.2.0, CC-BY-4.0), 
            <a href="https://doi.org/10.5281/zenodo.25684370" className="text-jade underline underline-offset-4 hover:text-jade-deep">doi:10.5281/zenodo.25684370</a>.
            The dataset records 255 rows across 11 tables with an 81-entry verbatim quotation register; unpublished parameters are marked not_found.
          </p>
        </section>

        <section className="mt-14">
          <h2 className="font-display text-2xl font-medium text-jade-deep">
            Frequently asked questions
          </h2>
          <div className="mt-5 space-y-4">
            {faqs.map((f) => (
              <div key={f.q} className="border border-line p-6">
                <h3 className="text-base font-semibold text-jade-deep">{f.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14 border-t border-line pt-10">
          <h2 className="font-display text-2xl font-medium text-jade-deep">
            Request a specification or quotation
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-soft">
            Tell us your denier, grade, target volume in kilograms, destination
            port and required certification files. Our B2B team will respond with
            a written quotation and current sample availability.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              href="/samples"
              data-lead="sample_request_raw_silk_specs"
              className="rounded-full bg-jade px-7 py-3.5 text-sm font-medium text-ivory transition-colors hover:bg-jade-deep"
            >
              Free Sample
            </Link>
            <Link
              href="/contact"
              data-lead="contact_inquiry_raw_silk_specs"
              className="rounded-full border border-jade px-7 py-3.5 text-sm font-medium text-jade transition-colors hover:bg-jade hover:text-ivory"
            >
              Contact B2B Team
            </Link>
          </div>
          <p className="mt-6 text-xs text-ink-muted">
            See also:{" "}
            <Link href="/faq" className="hover:text-jade">FAQ</Link>
            {" · "}
            <Link href="/certificates" className="hover:text-jade">Certificates</Link>
            {" · "}
            <Link href="/blog/yizhou-mulberry-silk-longevity-to-world" className="hover:text-jade">
              Yizhou mulberry silk origin
            </Link>
          </p>
        </section>
      <InquiryCta />
      </main>
      <Footer />
    </>
  );
}
