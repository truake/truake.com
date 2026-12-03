import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  formatCountryCode,
  getPublishedOwnershipTransitions,
  isBrandOriginHardDisabled,
  isBrandOriginPublicEnabled,
} from "../lib";
import { ORIGIN_COLORS, TrackedSourceLink } from "../components";

export const dynamic = "force-dynamic";

const CANONICAL_URL = "https://truake.com/diffr/brand-origin/ownership-changes";
const PAGE_TITLE = "Brand Ownership Database & M&A History | Diffr";
const PAGE_DESC =
  "Track verified corporate ownership structures, cross-border acquisitions, and ultimate control jurisdictions without erasing historical brand founding origins.";

export async function generateMetadata(): Promise<Metadata> {
  if (isBrandOriginHardDisabled()) return { title: "Not Found | Diffr" };
  const rows = await getPublishedOwnershipTransitions();
  const allowIndex = isBrandOriginPublicEnabled() && rows.length >= 3;

  return {
    title: PAGE_TITLE,
    description: PAGE_DESC,
    alternates: { canonical: CANONICAL_URL },
    robots: { index: allowIndex, follow: true },
    openGraph: { title: PAGE_TITLE, description: PAGE_DESC, url: CANONICAL_URL, type: "website" },
  };
}

export default async function OwnershipChangesHistoryPage() {
  if (isBrandOriginHardDisabled()) notFound();
  const transitions = await getPublishedOwnershipTransitions();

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
          { "@type": "ListItem", position: 3, name: "Brand Ownership Database", item: CANONICAL_URL },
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
      <div style={{ maxWidth: 1040, margin: "0 auto", padding: "0 24px" }}>
        <nav aria-label="Breadcrumb" style={{ fontSize: 13, color: ORIGIN_COLORS.t60, marginBottom: 20 }}>
          <Link href="/diffr" style={{ color: ORIGIN_COLORS.t60, textDecoration: "none" }}>
            Diffr
          </Link>
          <span style={{ margin: "0 8px" }}>/</span>
          <Link href="/diffr/brand-origin" style={{ color: ORIGIN_COLORS.t60, textDecoration: "none" }}>
            Brand Origin
          </Link>
          <span style={{ margin: "0 8px" }}>/</span>
          <span style={{ color: ORIGIN_COLORS.text, fontWeight: 600 }}>Brand Ownership Database</span>
        </nav>

        <h1 style={{ fontFamily: "var(--font-display), serif", fontSize: "clamp(28px, 4.5vw, 44px)", margin: "0 0 12px" }}>
          Brand Ownership Database & Acquisition History
        </h1>
        <p style={{ fontSize: 16, lineHeight: 1.6, color: ORIGIN_COLORS.t80, maxWidth: 780, marginBottom: 32 }}>
          Who owns a brand today and where that brand was originally founded are separate historical facts. Diffr
          logs corporate reorganizations, IPOs, and cross-border acquisitions as timestamped ownership periods
          without overwriting founding origin.
        </p>

        {transitions.length === 0 ? (
          <div
            style={{
              background: ORIGIN_COLORS.card,
              border: `1px solid ${ORIGIN_COLORS.border}`,
              borderRadius: 16,
              padding: 22,
              fontSize: 14.5,
              color: ORIGIN_COLORS.t60,
            }}
          >
            Published corporate ownership timelines will appear here once initial brand dossiers are released.
          </div>
        ) : (
          <div style={{ display: "grid", gap: 14 }}>
            {transitions.map((t) => (
              <div
                key={t.id}
                style={{
                  background: "#FFFFFF",
                  border: `1px solid ${ORIGIN_COLORS.border}`,
                  borderRadius: 14,
                  padding: 20,
                  display: "grid",
                  gap: 6,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
                  <div>
                    <Link
                      href={`/diffr/brands/${t.brand.slug}`}
                      style={{ fontWeight: 700, fontSize: 17, color: ORIGIN_COLORS.text }}
                    >
                      {t.brand.name}
                    </Link>{" "}
                    <span style={{ fontSize: 13, color: ORIGIN_COLORS.t60 }}>
                      (Founded: {formatCountryCode(t.brand.origin_country_code)})
                    </span>
                  </div>
                  <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: 12, color: ORIGIN_COLORS.t60 }}>
                    {t.valid_from ?? "Historical"} → {t.is_current ? "Present" : t.valid_to ?? "Ended"}
                  </span>
                </div>
                <div style={{ fontSize: 14.5, color: ORIGIN_COLORS.t80 }}>
                  Operating Entity: <strong>{t.legal_entity_name}</strong>
                  {t.registration_country ? ` (${formatCountryCode(t.registration_country)})` : ""}
                  {t.ultimate_parent_name ? ` · Ultimate Parent: ${t.ultimate_parent_name}` : ""}
                  {t.ultimate_control_country
                    ? ` (${formatCountryCode(t.ultimate_control_country)})`
                    : ""}
                </div>
                {t.acquisition_event_summary && (
                  <p style={{ margin: 0, fontSize: 13.5, color: ORIGIN_COLORS.t60 }}>
                    {t.acquisition_event_summary}
                  </p>
                )}
                {t.evidence?.url && (
                  <div style={{ fontSize: 13 }}>
                    Filing / Source:{" "}
                    <TrackedSourceLink href={t.evidence.url} brandSlug={t.brand.slug} sourceId={t.evidence.id}>
                      {t.evidence.publisher} — {t.evidence.title}
                    </TrackedSourceLink>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
