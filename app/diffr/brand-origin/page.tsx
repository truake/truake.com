import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  formatCountryCode,
  isBrandOriginHubEnabled,
  isBrandOriginProfilesEnabled,
  isBrandOriginWatchEnabled,
  searchBrandsForOriginHub,
  getWatchPageData,
} from "./lib";
import {
  BrandOriginHubAttribution,
  ORIGIN_COLORS,
  ReportCorrectionForm,
  ShareHubOnXButton,
  StatusBadge,
  TrackedAppStoreHubCta,
} from "./components";

export const dynamic = "force-dynamic";

const CANONICAL_URL = "https://truake.com/diffr/brand-origin";
const HUB_TITLE = "Brand Origin Transparency & Brand Origin Database | Diffr";
const HUB_DESCRIPTION =
  "Brand Origin Checker & Consumer Transparency Hub: separate where a brand was founded from corporate ownership, trademarks, and SKU manufacturing with primary sources.";
const HUB_KEYWORDS = [
  "Brand Origin Database",
  "Brand Origin Transparency",
  "Brand Origin Checker",
  "Brand Ownership",
  "Brand Heritage Verification",
  "Country of Origin",
  "Made in vs Founded in",
  "Consumer Transparency",
];

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}): Promise<Metadata> {
  if (!isBrandOriginHubEnabled()) return { title: "Not Found | Diffr" };
  const { q } = await searchParams;
  const hasQueryParam = Boolean(q && q.trim());
  const allowIndex = isBrandOriginHubEnabled() && !hasQueryParam;

  return {
    title: HUB_TITLE,
    description: HUB_DESCRIPTION,
    keywords: HUB_KEYWORDS,
    alternates: { canonical: CANONICAL_URL },
    robots: { index: allowIndex, follow: true },
    openGraph: {
      title: HUB_TITLE,
      description: HUB_DESCRIPTION,
      url: CANONICAL_URL,
      siteName: "Diffr by Truake",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: HUB_TITLE,
      description: HUB_DESCRIPTION,
    },
  };
}

export default async function BrandOriginHubPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; utm_source?: string; utm_medium?: string; utm_campaign?: string }>;
}) {
  if (!isBrandOriginHubEnabled()) notFound();

  const { q, utm_source, utm_medium, utm_campaign } = await searchParams;
  const query = (q ?? "").trim();
  const profilesLive = isBrandOriginProfilesEnabled();
  const watchLive = isBrandOriginWatchEnabled();
  const [searchResults, watchSnapshot] = await Promise.all([
    profilesLive && query ? searchBrandsForOriginHub(query, 16) : Promise.resolve([]),
    watchLive && profilesLive ? getWatchPageData() : Promise.resolve({ audits: [], publicChanges: [], cases: [] }),
  ]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Diffr", item: "https://truake.com/diffr" },
          { "@type": "ListItem", position: 2, name: "Brand Origin Transparency", item: CANONICAL_URL },
        ],
      },
      {
        "@type": "WebPage",
        "@id": CANONICAL_URL,
        url: CANONICAL_URL,
        name: HUB_TITLE,
        description: HUB_DESCRIPTION,
        isPartOf: { "@type": "WebSite", name: "Diffr", url: "https://truake.com/diffr" },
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
      <BrandOriginHubAttribution />

      <div style={{ maxWidth: 1080, margin: "0 auto", padding: "0 24px" }}>
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" style={{ fontSize: 13, color: ORIGIN_COLORS.t60, marginBottom: 20 }}>
          <Link href="/diffr" style={{ color: ORIGIN_COLORS.t60, textDecoration: "none" }}>
            Diffr
          </Link>
          <span style={{ margin: "0 8px" }}>/</span>
          <span style={{ color: ORIGIN_COLORS.text, fontWeight: 600 }}>Brand Origin Transparency</span>
        </nav>

        {/* Hero */}
        <header style={{ maxWidth: 820, marginBottom: 40 }}>
          <div
            style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: 12,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: ORIGIN_COLORS.blue,
              marginBottom: 10,
            }}
          >
            One Brand Rule · Buy the brand, not the listing
          </div>
          <h1
            style={{
              fontFamily: "var(--font-display), serif",
              fontSize: "clamp(32px, 5vw, 50px)",
              lineHeight: 1.12,
              margin: "0 0 16px",
              fontWeight: 700,
            }}
          >
            Brand Origin Transparency
          </h1>
          <p style={{ fontSize: 18, lineHeight: 1.6, color: ORIGIN_COLORS.t80, margin: "0 0 24px" }}>
            Where a brand was founded, who owns it today, where its trademarks are filed, and where an
            individual SKU is manufactured are four distinct factual questions. Diffr separates each layer,
            cites primary sources, and distinguishes verified assertions from unverified claims.
          </p>

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {watchLive && (
              <Link
                href="/diffr/brand-origin/watch"
                style={{
                  background: ORIGIN_COLORS.text,
                  color: "#FFFFFF",
                  padding: "10px 20px",
                  borderRadius: 999,
                  fontSize: 14,
                  fontWeight: 700,
                  textDecoration: "none",
                }}
              >
                View Brand Origin Watch
              </Link>
            )}
            <Link
              href="/diffr/brand-origin/methodology"
              style={{
                background: ORIGIN_COLORS.card,
                color: ORIGIN_COLORS.text,
                border: `1px solid ${ORIGIN_COLORS.border}`,
                padding: "10px 20px",
                borderRadius: 999,
                fontSize: 14,
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Brand Heritage Verification Methodology
            </Link>
            <Link
              href="/diffr/brand-origin/stats"
              style={{
                background: ORIGIN_COLORS.card,
                color: ORIGIN_COLORS.text,
                border: `1px solid ${ORIGIN_COLORS.border}`,
                padding: "10px 20px",
                borderRadius: 999,
                fontSize: 14,
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Verification Coverage Stats
            </Link>
            <TrackedAppStoreHubCta
              utmSource={utm_source || "truake"}
              utmMedium={utm_medium || "brand_origin_hub"}
              utmCampaign={utm_campaign || "phase1_launch"}
            />
            <ShareHubOnXButton />
            {profilesLive && (
              <Link
                href="/diffr/brand-origin/ownership-changes"
                style={{
                  background: ORIGIN_COLORS.card,
                  color: ORIGIN_COLORS.text,
                  border: `1px solid ${ORIGIN_COLORS.border}`,
                  padding: "10px 20px",
                  borderRadius: 999,
                  fontSize: 14,
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                Brand Ownership Database
              </Link>
            )}
          </div>
        </header>

        {/* Brand Origin Checker Search */}
        <section
          aria-labelledby="checker-heading"
          style={{
            background: ORIGIN_COLORS.card,
            border: `1px solid ${ORIGIN_COLORS.border}`,
            borderRadius: 18,
            padding: 24,
            marginBottom: 44,
          }}
        >
          <h2
            id="checker-heading"
            style={{
              fontFamily: "var(--font-display), serif",
              fontSize: 24,
              margin: "0 0 8px",
            }}
          >
            Look up a brand’s origin, founder & ownership record
          </h2>
          <p style={{ margin: "0 0 16px", fontSize: 14, color: ORIGIN_COLORS.t60 }}>
            Search across the Diffr Brand Database to inspect verified origin records, recorded claims, and current verification status.
          </p>
          <form action="/diffr/brand-origin" method="get" style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <input
              type="search"
              name="q"
              defaultValue={query}
              placeholder="e.g. Volvo, Fila, Patagonia, Apple, Hario..."
              aria-label="Search brand name"
              style={{
                flex: "1 1 260px",
                padding: "12px 16px",
                borderRadius: 12,
                border: `1px solid ${ORIGIN_COLORS.border}`,
                background: "#FFFFFF",
                fontSize: 15,
                color: ORIGIN_COLORS.text,
              }}
            />
            <button
              type="submit"
              style={{
                background: ORIGIN_COLORS.blue,
                color: "#FFFFFF",
                border: "none",
                borderRadius: 12,
                padding: "12px 22px",
                fontSize: 15,
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Check Brand
            </button>
          </form>

          {query && (
            <div style={{ marginTop: 20 }}>
              <div style={{ fontSize: 13, color: ORIGIN_COLORS.t60, marginBottom: 10 }}>
                {searchResults.length > 0
                  ? `Showing ${searchResults.length} matching brand record(s) for “${query}”:`
                  : `No active brand matched “${query}”.`}
              </div>
              {searchResults.length > 0 && (
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                    gap: 12,
                  }}
                >
                  {searchResults.map((b) => (
                    <Link
                      key={b.id}
                      href={`/diffr/brands/${b.slug}`}
                      style={{
                        display: "grid",
                        gap: 6,
                        padding: 14,
                        borderRadius: 12,
                        background: "#FFFFFF",
                        border: `1px solid ${ORIGIN_COLORS.border}`,
                        textDecoration: "none",
                        color: ORIGIN_COLORS.text,
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                        <strong style={{ fontSize: 16 }}>{b.name}</strong>
                        <StatusBadge status={b.audit_status} />
                      </div>
                      <div style={{ fontSize: 13, color: ORIGIN_COLORS.t60 }}>
                        Verified founding origin: {formatCountryCode(b.origin_country_code)}
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>

        {/* Four Distinct Dimensions */}
        <section aria-labelledby="dimensions-heading" style={{ marginBottom: 48 }}>
          <h2
            id="dimensions-heading"
            style={{
              fontFamily: "var(--font-display), serif",
              fontSize: 28,
              margin: "0 0 18px",
            }}
          >
            Why “Made in”, “Trademarked in”, and “Founded in” are never the same field
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(235px, 1fr))",
              gap: 16,
            }}
          >
            {[
              {
                eyebrow: "01 · Founding Origin",
                title: "Where was the brand founded?",
                body: "Recorded in brands.origin_country_code (ISO 3166-1 alpha-2) and founding_city. Reflects historical founding location—not later headquarters moves or foreign acquisitions.",
              },
              {
                eyebrow: "02 · Corporate Ownership",
                title: "Who owns and controls the brand today?",
                body: "Tracked over time in brand_ownership, separating operating legal entity, jurisdiction of incorporation, ultimate parent company, and ultimate control country.",
              },
              {
                eyebrow: "03 · Trademark Jurisdiction",
                title: "Where are trademarks registered?",
                body: "Tracked per registry (USPTO, JPO, EUIPO, CNIPA, WIPO). Filing a foreign trademark or holding an overseas shell entity does not establish historical founding origin.",
              },
              {
                eyebrow: "04 · Product Manufacturing",
                title: "Where is a specific SKU made?",
                body: "Tracked at the product_lines / batch level. Global brands routinely manufacture across multiple countries; country of manufacture neither erases heritage nor determines quality.",
              },
            ].map((card) => (
              <article
                key={card.eyebrow}
                style={{
                  background: ORIGIN_COLORS.card,
                  border: `1px solid ${ORIGIN_COLORS.border}`,
                  borderRadius: 16,
                  padding: 20,
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: 11,
                    color: ORIGIN_COLORS.blue,
                    textTransform: "uppercase",
                    marginBottom: 8,
                  }}
                >
                  {card.eyebrow}
                </div>
                <h3 style={{ fontSize: 18, margin: "0 0 8px", fontFamily: "var(--font-display), serif" }}>
                  {card.title}
                </h3>
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: ORIGIN_COLORS.t80 }}>
                  {card.body}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Principles & Limitations */}
        <section
          aria-labelledby="principles-heading"
          style={{
            background: "#FFFFFF",
            border: `1px solid ${ORIGIN_COLORS.border}`,
            borderRadius: 18,
            padding: 28,
            marginBottom: 48,
          }}
        >
          <h2
            id="principles-heading"
            style={{ fontFamily: "var(--font-display), serif", fontSize: 26, margin: "0 0 14px" }}
          >
            Core neutrality principles & scope limitations
          </h2>
          <ul style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 10, fontSize: 15, lineHeight: 1.6, color: ORIGIN_COLORS.t80 }}>
            <li>
              <strong>No nationality-based quality bias:</strong> Country of origin, ownership, or manufacture is documented strictly for factual transparency—never as a proxy for product quality.
            </li>
            <li>
              <strong>Cross-border acquisition preserves founding origin:</strong> When an international group acquires a heritage brand, ownership history updates while actual founding origin remains unchanged.
            </li>
            <li>
              <strong>Brand self-descriptions are recorded as claims:</strong> Official “About Us” narratives prove what a brand states publicly; independent registry, archival, or regulatory evidence is required for <code>VERIFIED</code> status.
            </li>
            <li>
              <strong>Conflicting evidence is preserved side by side:</strong> When public records conflict, Diffr marks the field <code>DISPUTED</code> and cites each source rather than averaging or guessing. Disputed brands are never labeled “fake” absent an applicable formal court or regulatory determination.
            </li>
            <li>
              <strong>Explicit unknowns:</strong> Unverified fields display <em>Unknown / Not yet verified</em> rather than silently inheriting legacy catalog strings.
            </li>
          </ul>
        </section>

        {/* Recent Watch Snapshot */}
        {watchSnapshot.audits.length > 0 && (
          <section aria-labelledby="recent-audits-heading" style={{ marginBottom: 48 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 16 }}>
              <h2
                id="recent-audits-heading"
                style={{ fontFamily: "var(--font-display), serif", fontSize: 26, margin: 0 }}
              >
                Recently reviewed brand dossiers
              </h2>
              <Link href="/diffr/brand-origin/watch" style={{ fontSize: 14, color: ORIGIN_COLORS.blue, fontWeight: 600 }}>
                See all on Origin Watch →
              </Link>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 14 }}>
              {watchSnapshot.audits.slice(0, 6).map((item) => (
                <Link
                  key={item.brand_id}
                  href={`/diffr/brands/${item.brand.slug}`}
                  style={{
                    background: ORIGIN_COLORS.card,
                    border: `1px solid ${ORIGIN_COLORS.border}`,
                    borderRadius: 14,
                    padding: 18,
                    textDecoration: "none",
                    color: ORIGIN_COLORS.text,
                    display: "grid",
                    gap: 8,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                    <strong style={{ fontSize: 17 }}>{item.brand.name}</strong>
                    <StatusBadge status={item.status} />
                  </div>
                  <div style={{ fontSize: 13, color: ORIGIN_COLORS.t60 }}>
                    Origin: {formatCountryCode(item.brand.origin_country_code)}
                  </div>
                  {item.public_summary && (
                    <p style={{ margin: 0, fontSize: 13, color: ORIGIN_COLORS.t80, lineHeight: 1.5 }}>
                      {item.public_summary}
                    </p>
                  )}
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Correction submission */}
        <section aria-label="Submit a correction">
          <ReportCorrectionForm />
        </section>
      </div>
    </main>
  );
}
