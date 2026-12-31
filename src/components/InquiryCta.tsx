/**
 * InquiryCta, in-content RFQ block (2026-12-30, Jimmy: 加回来).
 * JimmySeo heuristic fix exposed 42/66 content pages whose only inquiry
 * entry was the footer. This puts a real quote CTA in the body, linking
 * the RFQ form on /contact/ and the sample form on /samples/.
 * Inline styles only, so transplanted static pages need no new CSS.
 */
export function InquiryCta() {
  return (
    <section
      style={{
        margin: "3.5rem auto",
        maxWidth: "72rem",
        padding: "0 1.5rem",
      }}
    >
      <div
        style={{
          border: "1px solid #d8cfbc",
          background: "#faf6ec",
          padding: "1.75rem",
        }}
      >
        <h2 style={{ fontSize: "1.4rem", margin: "0 0 0.5rem" }}>
          Request a quote for your silk order
        </h2>
        <p style={{ margin: "0 0 1.25rem", lineHeight: 1.6 }}>
          Send the specification, quantity and destination. Christopher Bu
          replies with a written quotation, grade, denier or momme, width,
          price basis and lead time stated line by line. No list price is
          published; every quote is written for the lot.
        </p>
        <p style={{ margin: "0 0 1.25rem", lineHeight: 1.6, fontSize: "0.9rem" }}>
          Sourced from Yizhou, China&apos;s largest raw silk producing county, which produces 5,463 tons of raw silk a year, 13.4% of national output (district government figures).
          OEKO-TEX and GOTS certification available on request. Mini fabric
          samples carry no material charge, you cover the courier only.
        </p>
        <p style={{ margin: 0, display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <a
            href="/contact/"
            style={{
              display: "inline-block",
              background: "#1f4d3a",
              color: "#fff",
              padding: "0.8rem 1.6rem",
              borderRadius: "999px",
              textDecoration: "none",
              fontWeight: 600,
            }}
          >
            Request a quote
          </a>
          <a
            href="/samples/"
            style={{
              display: "inline-block",
              border: "1px solid #1f4d3a",
              color: "#1f4d3a",
              padding: "0.8rem 1.6rem",
              borderRadius: "999px",
              textDecoration: "none",
              fontWeight: 600,
            }}
          >
            Request free samples
          </a>
        </p>
      </div>
    </section>
  );
}
