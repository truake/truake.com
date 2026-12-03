import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getPublicOriginStats, isBrandOriginHubEnabled } from "../lib";
import { ORIGIN_COLORS } from "../components";

export const dynamic = "force-dynamic";

const CANONICAL_URL = "https://truake.com/diffr/brand-origin/stats";
const PAGE_TITLE = "Brand Origin Coverage & Verification Statistics | Diffr";
const PAGE_DESC =
  "Live transparency statistics distinguishing Diffr's total brand catalog size from human-verified, primary-source-backed brand origin dossiers.";

export function generateMetadata(): Metadata {
  const enabled = isBrandOriginHubEnabled();
  if (!enabled) return { title: "Not Found | Diffr" };

  return {
    title: PAGE_TITLE,
    description: PAGE_DESC,
    alternates: { canonical: CANONICAL_URL },
    robots: { index: enabled, follow: true },
    openGraph: { title: PAGE_TITLE, description: PAGE_DESC, url: CANONICAL_URL, type: "website" },
  };
}

export default async function BrandOriginStatsPage() {
  if (!isBrandOriginHubEnabled()) notFound();

  const stats = await getPublicOriginStats();
  const originVerified = stats.origin_verified_brands ?? 0;
  const ownershipVerified = stats.ownership_verified_brands ?? 0;
  const researchCandidates = stats.research_candidates ?? 0;
  const totalCatalog = stats.total_catalog_brands ?? 0;
  const publishedProfiles = stats.published_dossier_brands ?? 0;
  const verifiedPct =
    totalCatalog > 0
      ? ((originVerified / totalCatalog) * 100).toFixed(4)
      : "0.0000";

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
          { "@type": "ListItem", position: 3, name: "Verification Statistics", item: CANONICAL_URL },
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

  const cards = [
    {
      label: "Total Catalog Brands",
      value: totalCatalog.toLocaleString("en-US"),
      note: "Entire Diffr product & brand catalog. Catalog presence does NOT imply verified origin.",
    },
    {
      label: "Origin Verified Brands",
      value: originVerified.toLocaleString("en-US"),
      note: "Human-reviewed brands with primary-source founding origin verification (includes staged pre-release).",
    },
    {
      label: "Ownership Verified Brands",
      value: ownershipVerified.toLocaleString("en-US"),
      note: "Brands with registry-backed legal entity & ultimate control verification.",
    },
    {
      label: "Published Profiles",
      value: publishedProfiles.toLocaleString("en-US"),
      note: "Public brand origin profile pages currently live on truake.com (Phase 1 Hub-only keeps profiles at 0).",
    },
    {
      label: "Research Candidates",
      value: researchCandidates.toLocaleString("en-US"),
      note: "Automated candidate investigations staged in the unpublished editorial review queue.",
    },
    {
      label: "Verification Coverage",
      value: `${verifiedPct}%`,
      note: `${originVerified.toLocaleString("en-US")} origin-verified of ${totalCatalog.toLocaleString("en-US")} catalog brands.`,
    },
  ];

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

      <div style={{ maxWidth: 980, margin: "0 auto", padding: "0 24px" }}>
        <nav aria-label="Breadcrumb" style={{ fontSize: 13, color: ORIGIN_COLORS.t60, marginBottom: 20 }}>
          <Link href="/diffr" style={{ color: ORIGIN_COLORS.t60, textDecoration: "none" }}>
            Diffr
          </Link>
          <span style={{ margin: "0 8px" }}>/</span>
          <Link href="/diffr/brand-origin" style={{ color: ORIGIN_COLORS.t60, textDecoration: "none" }}>
            Brand Origin
          </Link>
          <span style={{ margin: "0 8px" }}>/</span>
          <span style={{ color: ORIGIN_COLORS.text, fontWeight: 600 }}>Statistics</span>
        </nav>

        <header style={{ maxWidth: 800, marginBottom: 32 }}>
          <div
            style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: 12,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: ORIGIN_COLORS.blue,
              marginBottom: 8,
            }}
          >
            Live Verification Ledger · Zero Unverified Inflation
          </div>
          <h1
            style={{
              fontFamily: "var(--font-display), serif",
              fontSize: "clamp(28px, 4.5vw, 44px)",
              lineHeight: 1.14,
              margin: "0 0 14px",
            }}
          >
            Brand Origin Coverage & Verification Statistics
          </h1>
          <p style={{ fontSize: 16.5, lineHeight: 1.65, color: ORIGIN_COLORS.t80, margin: 0 }}>
            Diffr indexes <strong>{stats.total_catalog_brands.toLocaleString("en-US")}</strong> brands across its
            shopping and lineup catalog, but <strong>only human-reviewed dossiers corroborated by official corporate,
            trademark, or securities registries are counted as Verified Origin</strong>. Historical catalog metadata
            and brand self-statements are strictly separated from verified conclusions.
          </p>
        </header>

        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 16,
            marginBottom: 36,
          }}
        >
          {cards.map((c) => (
            <div
              key={c.label}
              style={{
                background: "#FFFFFF",
                border: `1px solid ${ORIGIN_COLORS.border}`,
                borderRadius: 16,
                padding: 22,
                display: "grid",
                gap: 6,
              }}
            >
              <div style={{ fontSize: 12.5, fontFamily: "var(--font-mono), monospace", color: ORIGIN_COLORS.t60 }}>
                {c.label}
              </div>
              <div style={{ fontSize: 30, fontWeight: 700, fontFamily: "var(--font-display), serif" }}>
                {c.value}
              </div>
              <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.5, color: ORIGIN_COLORS.t60 }}>{c.note}</p>
            </div>
          ))}
        </section>

        <section
          style={{
            background: ORIGIN_COLORS.card,
            border: `1px solid ${ORIGIN_COLORS.border}`,
            borderRadius: 16,
            padding: 24,
          }}
        >
          <h2 style={{ fontFamily: "var(--font-display), serif", fontSize: 22, margin: "0 0 10px" }}>
            How Diffr counts verification status
          </h2>
          <ul style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 8, fontSize: 14.5, lineHeight: 1.6, color: ORIGIN_COLORS.t80 }}>
            <li>
              <strong>Published Verified Origin:</strong> Requires an active published dossier (<code>is_origin_published = true</code>), non-null ISO 3166-1 alpha-2 founding jurisdiction, and human-approved <code>VERIFIED</code> status backed by Tier 1 / Tier 2 primary sources.
            </li>
            <li>
              <strong>Unverified Catalog Records:</strong> Includes brands imported from legacy retail/catalog feeds or awaiting human review. Unverified brand pages are blocked from search indexing (<code>noindex, follow</code>).
            </li>
            <li>
              Read full evidentiary rules on our{" "}
              <Link href="/diffr/brand-origin/methodology" style={{ color: ORIGIN_COLORS.blue }}>
                Methodology & Verification Standards
              </Link>{" "}
              page.
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}
