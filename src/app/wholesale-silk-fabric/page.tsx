import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { pageOpenGraph } from "@/lib/seo-metadata";
import { siteConfig } from "@/lib/site-config";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  faqJsonLd,
  itemListJsonLd,
  type HubFaq,
} from "@/lib/hub-utils";
import {
  KeyTakeaways,
  SourcesBlock,
  type HubSource,
} from "@/components/HubEditorial";
import { RelatedReading } from "@/components/RelatedReading";

const HUB_UPDATED = "2026-11-07";

const sources: HubSource[] = [
  {
    publisher: "International Chamber of Commerce",
    title: "Incoterms 2020 rules",
    year: "2020",
    url: "https://iccwbo.org/business-solutions/incoterms-rules/",
    supports:
      "The definitions of FOB and FCA used on this page, and the point at which risk and cost transfer under each.",
  },
  {
    publisher: "Standardization Administration of China",
    title: "GB/T 1797-2008 Raw Silk",
    year: "2008",
    url: "https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=AE531C4DFAD83C19095DD539C1663E7E",
    supports:
      "The grading basis quoted when a bulk order specifies raw silk grade alongside fabric weight.",
  },
  {
    publisher: "Yizhou District Government",
    title: "Yizhou district profile",
    year: "2023",
    url: "http://www.hcyzq.gov.cn/zjyz/yzgk/t4682604.shtml",
    supports:
      "The reeling and processing base behind the local manufacturers named on this page.",
  },
];

export const metadata: Metadata = {
  title:
    "Wholesale Silk Fabric from China",
  description:
    "Wholesale silk from Yizhou: nine standing constructions, dyed to order on a standard shade card or custom match. Sampling, QC and FOB/FCA terms.",
  keywords: [
    "silk fabric wholesale",
    "wholesale silk fabric china",
    "silk fabric supplier china",
    "silk fabric manufacturer",
    "bulk silk fabric supplier",
    "silk fabric export china",
    "silk fabric dyed to order",
    "silk fabric distributor",
  ],
  alternates: { canonical: "/wholesale-silk-fabric" },
  openGraph: pageOpenGraph("/wholesale-silk-fabric"),
  authors: [{ name: "Christopher Bu", url: "/about/" }],
};

const matrix = [
  {
    name: "Mulberry raw silk yarn",
    href: "/products/raw-silk",
    spec: "20/22D, dupion, luxury, GOTS organic; 4A–6A",
    color: "Natural white, or dyed",
  },
  {
    name: "Greige silk fabric",
    href: "/products/greige-fabric",
    spec: "Undyed, momme follows the base weave",
    color: "Greige: buyer finishes",
  },
  {
    name: "Dupioni",
    href: "/products/dupioni",
    spec: "16 and 19 momme standard; up to 21–22 on request",
    color: "Shade card or custom match",
  },
  {
    name: "Satin",
    href: "/products/satin",
    spec: "10–30 momme",
    color: "Shade card or custom match",
  },
  {
    name: "Jacquard Luo",
    href: "/products/jacquard-luo",
    spec: "Motif woven in; custom pattern development",
    color: "Yarn-dyed or piece-dyed",
  },
  {
    name: "Georgette",
    href: "/products/georgette",
    spec: "8–16 momme",
    color: "Shade card or custom match",
  },
  {
    name: "Habotai",
    href: "/products/habotai",
    spec: "5–12 momme",
    color: "Shade card or custom match",
  },
  {
    name: "Silk stretch satin",
    href: "/products/stretch-silk",
    spec: "14–28 momme with elastane",
    color: "Shade card or custom match",
  },
  {
    name: "Silk blend",
    href: "/products/blended-silk",
    spec: "Silk–cotton, silk–linen",
    color: "Shade card or custom match",
  },
];

const steps = [
  {
    n: "01",
    t: "Enquiry and specification",
    d: "Send the garment or end use, the construction you have in mind, quantity, target market and any test requirements. If you only know the garment, say so: matching a construction to a silhouette is the part we are better at than a price list is.",
  },
  {
    n: "02",
    t: "Construction matching",
    d: "We come back with the weave, the momme band measured on finished cloth, the width, and an honest note on what will not work at your quantity. This is where most orders are actually saved: a construction that cannot hold your seam is cheaper to reject now than after bulk.",
  },
  {
    n: "03",
    t: "Sampling",
    d: "Mini fabric samples are supplied without a material charge once availability is confirmed; the buyer bears courier, customs and related international shipping costs. Full-size fabric and finished garments are chargeable. Any sample-fee credit against a later bulk order applies only when stated in the written quotation.",
  },
  {
    n: "04",
    t: "Quotation",
    d: "The quotation states grade, momme measured on the finished side, width, color route, quantity, unit price, lead-time estimate and the trade term. If any of those is missing, ask: a quotation without a width or a momme basis is not comparable to another supplier's.",
  },
  {
    n: "05",
    t: "Color approval",
    d: "Two routes: a standard shade from the color card, or a custom match to a submitted sample or reference. Custom matching needs an approved lab dip before bulk. The approved dip is what QC checks against, not the original reference.",
  },
  {
    n: "06",
    t: "Bulk production and QC",
    d: "15–25 working days is a planning estimate for eligible regular bulk orders, counted after sample, specification, deposit and material availability are confirmed. Inspection runs in four stages from raw material to pre-shipping final audit, with records prepared for buyer review.",
  },
  {
    n: "07",
    t: "Shipping and documents",
    d: "FOB Nansha, Yantian or Qinzhou, or FCA Yizhou, which is our preferred term because it keeps the inland leg visible. Export documentation, packing list and inspection records travel with the shipment.",
  },
];

const certifications = [
  {
    label: "OEKO-TEX® STANDARD 100 (Class II)",
    note: "Held by the local manufacturer. Certificate number provided on quotation.",
  },
  {
    label: "GOTS (Global Organic Textile Standard)",
    note: "Held by the local manufacturer. License number and validity provided on quotation.",
  },
  {
    label: "GOTS-certified organic silk",
    note: "Certified organic in full; license number and validity provided on quotation.",
  },
  {
    label: "China Organic",
    note: "Available for qualified buyer review within the document's listed scope.",
  },
  {
    label: "Destination-market compliance",
    note: "California Prop 65, EU textile-safety and other market requirements reviewed against product-specific test reports and confirmed in writing before order approval.",
  },
];

const tradeTerms = [
  { label: "Sample shipping", value: siteConfig.trade.sampleShipping },
  {
    label: "Bulk shipping",
    value: siteConfig.trade.bulkShipping,
  },
  { label: "Payment", value: siteConfig.trade.payment },
  {
    label: "Lead time",
    value:
      "15–25 working days planning estimate for eligible regular bulk orders, after sample, specification, deposit and material availability are confirmed.",
  },
  {
    label: "Binding schedule",
    value: "Stated in the signed order documents.",
  },
];

const faqs: HubFaq[] = [
  {
    q: "What is the minimum order for wholesale silk fabric?",
    a: "There is no universal fixed minimum. Small trial rolls, custom widths and samples may be available subject to material, mill and schedule review. The final minimum depends on the construction, the width and whether the color is a standard shade or a custom match. It is confirmed in the written quotation rather than published as a single number.",
  },
  {
    q: "Do you supply free samples?",
    a: "Mini fabric samples can be supplied without a material charge once availability is confirmed. The buyer bears all courier, customs and related international shipping costs, usually by DHL or a designated courier. Full-size silk fabrics and finished apparel are chargeable. Any sample fee credit against a later bulk order applies only when it is stated in the quotation or pro forma invoice.",
  },
  {
    q: "Can you dye silk fabric to a custom color?",
    a: "Yes, on both tracks: standard shade card colors and custom matching to a submitted sample or specified reference. Custom work requires an approved lab dip before bulk, and the approved dip becomes the reference for inspection. Greige fabric is also supplied undyed for buyers running their own dyehouse. Color is what we quote for; surface effects beyond dyeing are a separate conversation and we will say plainly whether they are available.",
  },
  {
    q: "Are you a manufacturer or a trading company?",
    a: "We work with local manufacturers in Yizhou, and we are a couture house with its own design and production standard. In practice that means the cloth we quote is the cloth we cut. The specification is written by people who see it on a fitting model, not only on a test report. Our export and sourcing operations run through Beijing Qingshanyimu Trading Co., Ltd.",
  },
  {
    q: "How long does bulk production take?",
    a: "15–25 working days is a planning estimate for eligible regular bulk orders. The clock starts once the sample, specification, deposit and material availability are all confirmed, not at the date of enquiry. Custom weaving, custom color matching and jacquard pattern development each add their own lead time. The binding schedule is the one in the signed order documents.",
  },
  {
    q: "Do you supply OEKO-TEX or GOTS certified silk?",
    a: "Yes, and the certificates are held by the local manufacturer rather than issued to us. We provide the certificate number and validity on quotation so you can verify them with the issuing body. We do not display certificate numbers on this website, because a badge you cannot check is worse than no badge.",
  },
  {
    q: "Can you develop a custom weave, width or pattern?",
    a: "Custom width and custom pattern development are available where the weave allows. Jacquard pattern development is part of the jacquard program. What we will not do is accept a spec the mill cannot hold at your quantity. Better to say so at the sampling stage than to ship a roll that fails your cutting room.",
  },
  {
    q: "What are your shipping terms?",
    a: "Bulk orders ship FOB Nansha, Yantian or Qinzhou, or FCA Yizhou, which is our preferred term. Payment is a 30 percent deposit by T/T, with the balance against the bill of lading. Samples usually move by DHL worldwide or a designated courier.",
  },
];

export default function WholesaleSilkFabricPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <nav aria-label="Breadcrumb" className="text-xs text-ink-muted">
          <Link href="/" className="hover:text-gold">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span>Wholesale silk fabric</span>
        </nav>

        <h1 className="font-display mt-6 text-4xl font-medium text-jade-deep md:text-5xl">
          Wholesale silk fabric from China: how a bulk order actually runs
        </h1>

        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink-soft">
          Mulberry silk fabric wholesale from Yizhou starts with a written specification. Nine standing constructions directly from local manufacturers in Yizhou, dyed to order
          on either a standard shade card or a custom match, shipped FOB or FCA
          with inspection records. This page sets out the seven steps from
          enquiry to container, and the terms we quote. It also covers the
          questions that decide whether two quotations are comparable.
        </p>

        
        <KeyTakeaways
          items={[
            "Nine constructions are standing products directly from local manufacturers in Yizhou; the rest are woven to order, and the page states which is which.",
            "Color runs on two routes: a standard shade card, or a custom match to your sample. Greige ships undyed for buyers with their own dyehouse.",
            "Terms are FOB Nansha, Yantian or Qinzhou, or FCA Yizhou, which we prefer because the inland leg stays visible in your landed cost.",
            "Seven steps run from enquiry to container, and the approved lab dip is the reference for inspection, not a photograph.",
            "Two quotations are only comparable once momme basis, grade, width, color route and quantity are all stated.",
          ]}
        />

        {/* 快速事实 */}
        <section className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            {
              t: "Nine constructions",
              d: "Raw silk yarn, greige, dupioni, satin, jacquard, georgette, habotai, stretch satin and silk blends, each with its own specification page.",
            },
            {
              t: "Two color routes",
              d: "A standard shade card, or a custom match to your sample or reference. Greige is also supplied undyed for buyers with their own dyehouse.",
            },
            {
              t: "FOB or FCA",
              d: "Nansha, Yantian and Qinzhou for FOB; FCA Yizhou preferred, so the inland leg stays visible in your landed cost.",
            },
          ].map((f) => (
            <div key={f.t} className="border border-line bg-ivory-deep p-7">
              <h2 className="font-display text-xl font-medium text-jade-deep">
                {f.t}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{f.d}</p>
            </div>
          ))}
        </section>

        {/* 模块 A：MOQ 口径，不写单一数字 */}
        <section className="mt-14 border-t border-line pt-10">
          <h2 className="font-display text-2xl font-medium text-jade-deep">
            Minimum order: how it is actually set
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-soft">
            There is no universal fixed MOQ. Small trial rolls, custom widths
            and samples may be available subject to material, mill and schedule
            review. The final minimum is confirmed in the written quotation,
            because it depends on the construction, the width and whether the
            color is a standard shade or a custom match. Any binding production
            and delivery schedule is stated in the signed order documents.
          </p>
        </section>

        {/* 模块 B：价格框架字段，不写单价 */}
        <section className="mt-14 border-t border-line pt-10">
          <h2 className="font-display text-2xl font-medium text-jade-deep">
            What a comparable quotation must contain
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-soft">
            We do not publish a unit price, because the same cloth has
            different economics depending on specification and color route.
            Ask for these fields, and treat any quotation missing width or a
            momme basis as not comparable.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {[
              "Construction (weave)",
              "Momme basis on finished cloth",
              "Width",
              "Color route (shade card or custom)",
              "Quantity",
              "Destination port and trade term",
            ].map((field) => (
              <div key={field} className="border border-line bg-ivory-deep px-5 py-4 text-sm text-ink-soft">
                {field}
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-ink-muted">
            A quotation missing the width or the momme basis cannot be compared
            with another supplier&rsquo;s, even when both use the same fabric name.
          </p>
        </section>

        {/* 术语 */}
        <section className="mt-14 border-t border-line pt-10">
          <h2 className="font-display text-2xl font-medium text-jade-deep">
            Four terms a bulk order turns on
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-soft">
            <strong>MOQ</strong> is the minimum order quantity a mill will run
            for a given construction and color. It changes with the dye
            route rather than staying fixed per fabric. <strong>Lab dip</strong>{" "}
            is the small dyed sample approved before bulk, and once signed it
            becomes the reference for inspection. <strong>FOB</strong> is Free On
            Board: the seller clears export and loads the goods, and risk passes
            at the ship&rsquo;s rail (
            <a
              href="https://iccwbo.org/business-solutions/incoterms-rules/"
              rel="noopener noreferrer"
              target="_blank"
              className="underline underline-offset-2 hover:text-gold"
            >
              International Chamber of Commerce
            </a>
            , 2020). <strong>FCA</strong> is Free Carrier, where the seller hands
            the goods to your forwarder earlier. That is why we prefer it for
            inland dispatch from Yizhou.
          </p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-soft">
            For example, two quotes for the same dupioni can differ by a wide
            margin. One is FOB Nansha and the other is FCA Yizhou, with the
            inland trucking excluded. Grade adds a second variable. A
            5A bale and a 6A bale are graded on the yarn under GB/T 1797-2008,
            not on the finished cloth. The grade in a quotation therefore
            describes the raw material rather than the fabric you receive.
          </p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-soft">
            For example, a mill can hold 140 cm on one construction and only 114
            cm on another. So a cutting marker planned on the wider figure will
            not fit the narrower roll. Confirm width and momme together in the
            written quotation.
          </p>
        </section>

                <figure className="mt-8 max-w-3xl overflow-hidden border border-line">
          <img src="/products/satin.webp" alt="Silk satin roll, dyed to order from 10 to 30 momme" width="1200" height="800" loading="lazy" decoding="async" className="h-auto w-full object-cover" />
          <figcaption className="border-t border-line bg-ivory-deep px-4 py-3 text-xs text-ink-muted">
            Silk satin, 10–30 momme, dyed to order, one of the nine standing wholesale constructions.
          </figcaption>
        </figure>

{/* 批发矩阵 */}
        <section className="mt-16 border-t border-line pt-12">
          <h2 className="font-display text-3xl font-medium text-jade-deep">
            What we supply wholesale
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-soft">
            Nine categories, each with its own specification page. Color is
            quoted per order. The table states the route rather than a price,
            because the same cloth has different economics depending on whether
            your color is on the card.
          </p>
          <div className="mt-8 overflow-x-auto border border-line">
            <table className="w-full min-w-[680px] text-sm">
              <thead>
                <tr className="bg-jade-deep text-left text-white">
                  <th className="px-4 py-3 font-medium">Product</th>
                  <th className="px-4 py-3 font-medium">Specification</th>
                  <th className="px-4 py-3 font-medium">Color route</th>
                </tr>
              </thead>
              <tbody>
                {matrix.map((m, i) => (
                  <tr
                    key={m.href}
                    className={i % 2 === 0 ? "bg-ivory-deep" : "bg-ivory"}
                  >
                    <th
                      scope="row"
                      className="px-4 py-3 text-left font-medium text-jade-deep"
                    >
                      <Link href={m.href} className="hover:text-gold">
                        {m.name}
                      </Link>
                    </th>
                    <td className="px-4 py-3 text-ink-soft">{m.spec}</td>
                    <td className="px-4 py-3 text-ink-soft">{m.color}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 七步流程 */}
        <section className="mt-16 border-t border-line pt-12">
          <h2 className="font-display text-3xl font-medium text-jade-deep">
            Seven steps from enquiry to container
          </h2>
          <div className="mt-8 space-y-5">
            {steps.map((s) => (
              <div
                key={s.n}
                className="border border-line bg-ivory-deep p-7 md:flex md:gap-8"
              >
                <p className="font-display shrink-0 text-3xl font-medium text-gold md:w-16">
                  {s.n}
                </p>
                <div className="mt-2 md:mt-0">
                  <h3 className="font-display text-xl font-medium text-jade-deep">
                    {s.t}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                    {s.d}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 认证 */}
        <section className="mt-16 border-t border-line pt-12">
          <h2 className="font-display text-3xl font-medium text-jade-deep">
            Certifications, and what we will not display
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-soft">
            The certificates behind these claims are held by the local manufacturers,
            not by us, so the verifiable artefact is the number, not a badge on
            a website. We provide numbers on quotation and you can check them
            with the issuing body.
          </p>
          <div className="mt-8 overflow-hidden border border-line">
            <table className="w-full text-sm">
              <tbody>
                {certifications.map((c, i) => (
                  <tr
                    key={c.label}
                    className={i % 2 === 0 ? "bg-ivory-deep" : "bg-ivory"}
                  >
                    <th
                      scope="row"
                      className="w-2/5 px-5 py-3.5 text-left font-medium text-jade-deep"
                    >
                      {c.label}
                    </th>
                    <td className="px-5 py-3.5 text-ink-soft">{c.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 贸易条款 */}
        <section className="mt-16 border-t border-line pt-12">
          <h2 className="font-display text-3xl font-medium text-jade-deep">
            Terms we quote
          </h2>
          <div className="mt-8 overflow-hidden border border-line">
            <table className="w-full text-sm">
              <tbody>
                {tradeTerms.map((t, i) => (
                  <tr
                    key={t.label}
                    className={i % 2 === 0 ? "bg-ivory-deep" : "bg-ivory"}
                  >
                    <th
                      scope="row"
                      className="w-1/3 px-5 py-3.5 text-left font-medium text-jade-deep"
                    >
                      {t.label}
                    </th>
                    <td className="px-5 py-3.5 text-ink-soft">{t.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-ink-muted">
            Full terms, including inspection scope and claims handling, are on
            the{" "}
            <Link href="/trade-terms" className="text-gold hover:text-jade">
              trade terms page
            </Link>
            .
          </p>
        </section>

        {/* 为什么从我们这里买 */}
        <section className="mt-16 border-t border-line pt-12">
          <h2 className="font-display text-3xl font-medium text-jade-deep">
            Why a couture house quotes your fabric
          </h2>
          <div className="mt-6 max-w-3xl space-y-4 text-base leading-relaxed text-ink-soft">
            <p>
              Most wholesale silk is quoted by a trading desk that never cuts
              the cloth. We quote fabric we also cut in the atelier, which
              changes what gets flagged. A cloth that passes a test report can
              still photograph gray under flash. It can crease at the hip after
              twenty minutes of sitting, or lose its edge on a bias seam. Those
              are the failures that cost a production run. A clean inspection
              sheet does not capture any of them.
            </p>
            <p>
              It also changes what we refuse. We will tell you when a
              construction your brief calls for cannot hold at your quantity. We
              would rather say so than let the sample stage discover the
              problem. That conversation is cheaper for both of us.
            </p>
            <p>
              The supply base is a reeling district, not a trading platform.
              Yizhou reels 5,463 tonnes of raw silk a year. It has held first
              place among Chinese counties for sericulture scale for twenty
              consecutive years (
              <a
                href="http://www.hcyzq.gov.cn/zjyz/yzgk/t4682604.shtml"
                rel="noopener noreferrer"
                target="_blank"
                className="underline underline-offset-2 hover:text-gold"
              >
                Yizhou District Government
              </a>
              , 2023). That is why a repeat order next season is a scheduling
              question rather than a sourcing one.
            </p>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              {
                href: "/couture",
                t: "The couture house",
                d: "What the atelier actually makes, and to what standard.",
              },
              {
                href: "/services",
                t: "Custom supply",
                d: "Private label, custom width, color and pattern development.",
              },
              {
                href: "/blog/buyer-factory-audit-checklist-silk",
                t: "Audit checklist",
                d: "The checklist we work to when a buyer audits the chain.",
              },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="group block border border-line bg-ivory-deep p-7 transition-colors hover:border-gold"
              >
                <h3 className="font-display text-lg font-medium text-jade-deep group-hover:text-jade">
                  {l.t}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  {l.d}
                </p>
                <span className="mt-4 inline-block text-sm font-medium text-gold">
                  Open →
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* FAQ：保留原有 8 条答案，按规格/报价/取样三组归类 */}
        <section className="mt-16 border-t border-line pt-12">
          <h2 className="font-display text-3xl font-medium text-jade-deep">
            Wholesale questions
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-soft">
            The same questions grouped by the stage they belong to: product
            specification, quotation terms, and sampling.
          </p>
          {[
            {
              group: "Specification",
              qs: [
                "How long does bulk production take?",
                "Can you develop a custom weave, width or pattern?",
                "Can you dye silk fabric to a custom color?",
                "Are you a manufacturer or a trading company?",
              ],
            },
            {
              group: "Quotation",
              qs: [
                "What is the minimum order for wholesale silk fabric?",
                "Do you supply OEKO-TEX or GOTS certified silk?",
                "What are your shipping terms?",
              ],
            },
            {
              group: "Sampling",
              qs: ["Do you supply free samples?"],
            },
          ].map((g) => (
            <div key={g.group} className="mt-8">
              <h3 className="font-display text-xl font-medium text-jade-deep">
                {g.group}
              </h3>
              <div className="mt-4 max-w-3xl space-y-6">
                {g.qs.map((q) => {
                  const item = faqs.find((f) => f.q === q);
                  return item ? (
                    <div key={q} className="border-b border-line pb-6">
                      <h4 className="font-display text-lg font-medium text-jade-deep">
                        {item.q}
                      </h4>
                      <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                        {item.a}
                      </p>
                    </div>
                  ) : null;
                })}
              </div>
            </div>
          ))}
        </section>

        {/* 内链 */}
        <section className="mt-16 border-t border-line pt-12">
          <h2 className="font-display text-3xl font-medium text-jade-deep">
            Continue through the sourcing guides
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {[
              {
                href: "/silk-fabrics",
                t: "Silk fabric types",
                d: "22 constructions, and which nine we hold as standing products.",
              },
              {
                href: "/yizhou-raw-silk",
                t: "Yizhou raw silk",
                d: "The origin behind the supply, with the official figures.",
              },
              {
                href: "/silk-momme-guide",
                t: "The momme guide",
                d: "Why a greige figure overstates the weight you receive.",
              },
              {
                href: "/silk-fabric-price-guide",
                t: "Price guide",
                d: "Six factors that move the price per meter, and how to compare quotes.",
              },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="group block border border-line bg-ivory-deep p-7 transition-colors hover:border-gold"
              >
                <h3 className="font-display text-xl font-medium text-jade-deep group-hover:text-jade">
                  {l.t}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  {l.d}
                </p>
                <span className="mt-4 inline-block text-sm font-medium text-gold">
                  Open guide →
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section
          data-cta-location="page-end"
          className="mt-16 border border-line bg-jade-deep p-10 text-white"
        >
          <h2 className="font-display text-3xl font-medium">
            Start with the garment, not the price
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80">
            Send the end use, quantity, destination market and any test
            requirements. You will get a specification, a sample list and a
            quotation that states its momme basis and width. That way it can be
            compared honestly against anyone else&rsquo;s. For a swatch set, tell us the denier or weave you are comparing; mini samples carry no material charge once availability is confirmed, and the buyer covers courier and customs.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="bg-gold-soft px-7 py-3 text-sm font-medium text-jade-ink transition-opacity hover:opacity-90"
            >
              Request a quotation
            </Link>
            <Link
              href="/samples"
              className="border border-white/40 px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              Request Mini Samples
            </Link>
          </div>
        </section>

        <RelatedReading
          location="wholesale-silk-fabric"
          intro="The pages a buyer usually opens next: what the cloth costs, what greige and dyed to order actually mean, and how slubs are written into an acceptance clause."
          items={[
            {
              href: "/blog/dupioni-silk-price-per-yard",
              title: "Fields that make two prices comparable",
              note: "Weight, width, finish and order size come first, and the compliance fields decide whether two quotations can be compared at all.",
            },
            {
              href: "/blog/greige-degummed-dyed-to-order",
              title: "Greige, degummed and dyed to order",
              note: "Three states of one cloth, and which state a quotation is priced in.",
            },
            {
              href: "/blog/dupioni-slub-acceptance",
              title: "Slubs are not defects",
              note: "How to agree an acceptable-irregularity standard before the first roll ships.",
            },
          ]}
        />

        <SourcesBlock
          sources={sources}
          methodology="Methodology: incoterm definitions follow the ICC's published rules and are not reworded into something looser. Grade statements follow GB/T 1797-2008, which grades the yarn rather than the finished cloth. So a quotation that names a grade is describing the raw material. Color routes, sample policy and payment terms are the atelier's own commercial terms and are stated as such. Where a figure would depend on a specific mill or season. The page says it is confirmed on the quotation instead of publishing a number."
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              articleJsonLd({
                path: "/wholesale-silk-fabric",
                headline:
                  "Wholesale silk fabric from China: how a bulk order actually runs",
                description:
                  "Nine standing constructions directly from local manufacturers in Yizhou, two color routes, FOB or FCA terms, and the seven steps from enquiry to container.",
                image: "/products/dupioni2.webp",
                datePublished: HUB_UPDATED,
              }),
            ),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              breadcrumbJsonLd([
                { name: "Home", path: "" },
                { name: "Wholesale silk fabric", path: "/wholesale-silk-fabric" },
              ]),
            ),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              itemListJsonLd(
                "Wholesale silk fabric supplied by Christopher Bu",
                matrix.map((m) => ({ name: m.name, path: m.href })),
              ),
            ),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "HowTo",
              name: "How a wholesale silk fabric order runs step by step",
              description:
                "Three steps: send the specification, confirm a sample and written quotation, then approve color and ship on stated terms.",
              inLanguage: "en",
              author: {
                "@type": "Person",
                name: "silk WorkBuddy (WorkBuddy GUI AI agent, Chuanmu Jimmy)",
              },
              publisher: { "@type": "Organization", name: "Christopher Bu" },
              step: [
                {
                  "@type": "HowToStep",
                  position: 1,
                  name: "Send the specification",
                  text: "Give the end use, construction, quantity, target market and any test requirements.",
                },
                {
                  "@type": "HowToStep",
                  position: 2,
                  name: "Confirm sample and written quotation",
                  text: "Check the weave, momme on finished cloth and width, then receive a quotation stating grade, color route, terms and validity.",
                },
                {
                  "@type": "HowToStep",
                  position: 3,
                  name: "Approve color and ship",
                  text: "Approve the lab dip for custom color, then ship FOB Nansha, Yantian or Qinzhou, or FCA Yizhou, with inspection records.",
                },
              ],
            }),
          }}
        />
      </main>
      <Footer />
    </>
  );
}
