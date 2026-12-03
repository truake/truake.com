import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { isBrandOriginHubEnabled } from "../lib";
import { ORIGIN_COLORS, ReportCorrectionForm, StatusBadge } from "../components";

export const dynamic = "force-dynamic";

const CANONICAL_URL = "https://truake.com/diffr/brand-origin/methodology";
const PAGE_TITLE = "Brand Origin Methodology, Evidence Standards & Corrections | Diffr";
const PAGE_DESC =
  "Read Diffr's verification standards, primary source hierarchy, status definitions, conflict rules, and public correction workflow for brand origin data.";

export function generateMetadata(): Metadata {
  const enabled = isBrandOriginHubEnabled();
  if (!enabled) return { title: "Not Found | Diffr" };
  return {
    title: PAGE_TITLE,
    description: PAGE_DESC,
    alternates: { canonical: CANONICAL_URL },
    robots: { index: enabled, follow: true },
    openGraph: {
      title: PAGE_TITLE,
      description: PAGE_DESC,
      url: CANONICAL_URL,
      type: "article",
    },
  };
}

export default function BrandOriginMethodologyPage() {
  if (!isBrandOriginHubEnabled()) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Diffr", item: "https://truake.com/diffr" },
          {
            "@type": "ListItem",
            position: 2,
            name: "Brand Origin Transparency",
            item: "https://truake.com/diffr/brand-origin",
          },
          { "@type": "ListItem", position: 3, name: "Methodology", item: CANONICAL_URL },
        ],
      },
      {
        "@type": "WebPage",
        "@id": CANONICAL_URL,
        url: CANONICAL_URL,
        name: PAGE_TITLE,
        description: PAGE_DESC,
      },
    ],
  };

  return (
    <main
      style={{
        background: ORIGIN_COLORS.bg,
        color: ORIGIN_COLORS.text,
        minHeight: "100vh",
        paddingTop: 96,
        paddingBottom: 96,
      }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div style={{ maxWidth: 920, margin: "0 auto", padding: "0 24px" }}>
        <nav aria-label="Breadcrumb" style={{ fontSize: 13, color: ORIGIN_COLORS.t60, marginBottom: 20 }}>
          <Link href="/diffr" style={{ color: ORIGIN_COLORS.t60, textDecoration: "none" }}>
            Diffr
          </Link>
          <span style={{ margin: "0 8px" }}>/</span>
          <Link href="/diffr/brand-origin" style={{ color: ORIGIN_COLORS.t60, textDecoration: "none" }}>
            Brand Origin
          </Link>
          <span style={{ margin: "0 8px" }}>/</span>
          <span style={{ color: ORIGIN_COLORS.text, fontWeight: 600 }}>Methodology</span>
        </nav>

        <h1
          style={{
            fontFamily: "var(--font-display), serif",
            fontSize: "clamp(30px, 4.5vw, 44px)",
            lineHeight: 1.15,
            margin: "0 0 16px",
          }}
        >
          Brand Origin Verification Methodology
        </h1>
        <p style={{ fontSize: 17, lineHeight: 1.65, color: ORIGIN_COLORS.t80, marginBottom: 36 }}>
          Diffr’s Brand Origin layer separates historical founding origin, corporate ownership, trademark
          registrations, and product-level manufacturing. Every assertion links to a specific source record
          with explicit status and confidence metadata.
        </p>

        {/* Section 1: Evidence Hierarchy */}
        <section
          style={{
            background: ORIGIN_COLORS.card,
            border: `1px solid ${ORIGIN_COLORS.border}`,
            borderRadius: 16,
            padding: 24,
            marginBottom: 28,
          }}
        >
          <h2 style={{ fontFamily: "var(--font-display), serif", fontSize: 24, margin: "0 0 14px" }}>
            1. Evidence hierarchy & source weighting
          </h2>
          <ol style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 12, fontSize: 15, lineHeight: 1.6, color: ORIGIN_COLORS.t80 }}>
            <li>
              <strong>Tier 1 — Binding Legal & Primary Registries:</strong> Final court judgments, formal regulatory
              decisions, official corporate incorporation registries, national/international intellectual property
              databases (USPTO, JPO, EUIPO, UKIPO, CNIPA, WIPO), and contemporaneous archival records.
            </li>
            <li>
              <strong>Tier 2 — Audited Disclosures & Independent Journalism:</strong> Securities filings (SEC, HKEX,
              annual reports), audited M&A disclosures, and corroborated investigative reporting from established
              independent newsrooms citing primary documents.
            </li>
            <li>
              <strong>Tier 3 — Brand Self-Statements (Claim Evidence Only):</strong> Official brand websites, packaging
              copy, and press releases. These prove <em>that a brand makes a given claim</em>, not that historical
              heritage assertions are independently verified.
            </li>
            <li>
              <strong>Tier 4 — Unverified Leads (Never Cited as Public Proof):</strong> Social media posts, anonymous
              forum threads, and uncorroborated creator commentary may trigger internal review but are never exposed
              as factual proof.
            </li>
          </ol>
        </section>

        {/* Section 2: Status Definitions */}
        <section
          style={{
            background: "#FFFFFF",
            border: `1px solid ${ORIGIN_COLORS.border}`,
            borderRadius: 16,
            padding: 24,
            marginBottom: 28,
          }}
        >
          <h2 style={{ fontFamily: "var(--font-display), serif", fontSize: 24, margin: "0 0 14px" }}>
            2. Verification statuses & field-level independence
          </h2>
          <p style={{ fontSize: 14, color: ORIGIN_COLORS.t60, marginTop: 0, marginBottom: 16 }}>
            Statuses apply both to the overall dossier and independently per field. Marking <code>VERIFIED</code> means
            the specific stated assertion is supported by primary evidence—not that every historical detail of the brand is complete.
          </p>
          <div style={{ display: "grid", gap: 12 }}>
            {(
              [
                [
                  "UNREVIEWED",
                  "Imported from legacy catalog records or awaiting editorial audit. Legacy country fields are stored solely as unverified historical claims.",
                ],
                [
                  "IN_REVIEW",
                  "Currently undergoing primary registry, trademark, and corporate ownership verification by Diffr researchers.",
                ],
                [
                  "VERIFIED",
                  "Specific origin, ownership, or registry assertions are corroborated by Tier 1 or Tier 2 primary sources with linked citations.",
                ],
                [
                  "INSUFFICIENT_EVIDENCE",
                  "Reviewed by editors, but publicly accessible registries do not yet conclusively establish the field.",
                ],
                [
                  "DISPUTED",
                  "Material conflict exists—such as marketing origin claims contradicted by corporate/trademark filings or formal regulatory proceedings. All competing assertions are preserved side by side.",
                ],
              ] as const
            ).map(([st, desc]) => (
              <div
                key={st}
                style={{
                  display: "grid",
                  gridTemplateColumns: "minmax(210px, auto) 1fr",
                  gap: 12,
                  alignItems: "start",
                  paddingBottom: 12,
                  borderBottom: `1px solid ${ORIGIN_COLORS.border}`,
                }}
              >
                <div>
                  <StatusBadge status={st} />
                </div>
                <div style={{ fontSize: 14, lineHeight: 1.55, color: ORIGIN_COLORS.t80 }}>{desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: Non-conflation & Adjudication Rules */}
        <section
          style={{
            background: ORIGIN_COLORS.card,
            border: `1px solid ${ORIGIN_COLORS.border}`,
            borderRadius: 16,
            padding: 24,
            marginBottom: 28,
          }}
        >
          <h2 style={{ fontFamily: "var(--font-display), serif", fontSize: 24, margin: "0 0 14px" }}>
            3. Strict non-conflation & evidentiary rules
          </h2>
          <ul style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 10, fontSize: 15, lineHeight: 1.6, color: ORIGIN_COLORS.t80 }}>
            <li>
              <strong>Trademark applicant ≠ founder:</strong> Local distributors, IP holding companies, or later
              assignees frequently appear as trademark applicants without having founded the brand.
            </li>
            <li>
              <strong>Cross-border acquisition ≠ origin change:</strong> Acquisition of a Swedish, Italian, French, or
              British brand by an overseas conglomerate changes <code>ultimate_control_country</code>, never{" "}
              <code>origin_country_code</code>.
            </li>
            <li>
              <strong>Absence of domestic retail ≠ proof of non-origin:</strong> Export-focused or B2B brands may have
              minimal domestic retail presence in their founding jurisdiction; absence of domestic listings alone is
              not treated as proof against origin.
            </li>
            <li>
              <strong>Regulatory penalties are scoped accurately:</strong> An administrative fine for advertising or
              labeling is cited for the exact finding stated in the official decision—never extrapolated beyond the
              ruling’s text.
            </li>
            <li>
              <strong>Geographic codes & display policy:</strong> Jurisdictions use ISO 3166-1 alpha-2 codes strictly
              to identify legal registries and geographic locations; unknown values remain <code>NULL</code>.
            </li>
          </ul>
        </section>

        {/* Section 4: Cadence & Corrections */}
        <section
          style={{
            background: "#FFFFFF",
            border: `1px solid ${ORIGIN_COLORS.border}`,
            borderRadius: 16,
            padding: 24,
            marginBottom: 36,
          }}
        >
          <h2 style={{ fontFamily: "var(--font-display), serif", fontSize: 24, margin: "0 0 12px" }}>
            4. Update cadence & public correction workflow
          </h2>
          <p style={{ fontSize: 15, lineHeight: 1.65, color: ORIGIN_COLORS.t80, margin: "0 0 12px" }}>
            Reviewed brand dossiers carry a <code>reviewed_at</code> timestamp and scheduled{" "}
            <code>next_review_at</code> window, with immediate re-audit triggered by M&A filings, regulatory decisions,
            or verified reader submissions. When a factual correction changes a published field, Diffr logs the previous
            value, new value, rationale, and supporting source to the{" "}
            <Link href="/diffr/brand-origin/watch" style={{ color: ORIGIN_COLORS.blue }}>
              Brand Origin Watch
            </Link>{" "}
            changelog.
          </p>
        </section>

        <ReportCorrectionForm />
      </div>
    </main>
  );
}
