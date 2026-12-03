import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  formatCountryCode,
  getWatchPageData,
  isBrandOriginWatchEnabled,
} from "../lib";
import {
  ConfidencePill,
  ORIGIN_COLORS,
  StatusBadge,
  TrackedSourceLink,
} from "../components";

export const dynamic = "force-dynamic";

const CANONICAL_URL = "https://truake.com/diffr/brand-origin/watch";
const PAGE_TITLE = "Brand Origin Watch — Verified Audits, Disputes & Corrections | Diffr";
const PAGE_DESC =
  "Track verified brand origin audits, documented ownership changes, disputed origin claims, and public corrections in the Diffr Brand Database.";

export function generateMetadata(): Metadata {
  const enabled = isBrandOriginWatchEnabled();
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
      type: "website",
    },
  };
}

export default async function BrandOriginWatchPage() {
  if (!isBrandOriginWatchEnabled()) notFound();

  const { audits, publicChanges, cases } = await getWatchPageData();

  const disputed = audits.filter((a) => a.status === "DISPUTED");
  const verified = audits.filter((a) => a.status === "VERIFIED");
  const insufficientOrReview = audits.filter(
    (a) => a.status === "INSUFFICIENT_EVIDENCE" || a.status === "IN_REVIEW"
  );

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
          { "@type": "ListItem", position: 3, name: "Origin Watch", item: CANONICAL_URL },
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

      <div style={{ maxWidth: 1080, margin: "0 auto", padding: "0 24px" }}>
        <nav aria-label="Breadcrumb" style={{ fontSize: 13, color: ORIGIN_COLORS.t60, marginBottom: 20 }}>
          <Link href="/diffr" style={{ color: ORIGIN_COLORS.t60, textDecoration: "none" }}>
            Diffr
          </Link>
          <span style={{ margin: "0 8px" }}>/</span>
          <Link href="/diffr/brand-origin" style={{ color: ORIGIN_COLORS.t60, textDecoration: "none" }}>
            Brand Origin
          </Link>
          <span style={{ margin: "0 8px" }}>/</span>
          <span style={{ color: ORIGIN_COLORS.text, fontWeight: 600 }}>Origin Watch</span>
        </nav>

        <header style={{ maxWidth: 820, marginBottom: 36 }}>
          <h1
            style={{
              fontFamily: "var(--font-display), serif",
              fontSize: "clamp(30px, 4.5vw, 46px)",
              lineHeight: 1.14,
              margin: "0 0 14px",
            }}
          >
            Brand Origin Watch
          </h1>
          <p style={{ fontSize: 17, lineHeight: 1.6, color: ORIGIN_COLORS.t80, margin: 0 }}>
            Public ledger of human-reviewed brand origin dossiers, documented cross-border acquisitions,
            conflicting origin evidence, and traceable field corrections. Unreviewed allegations are never
            published here prior to primary source verification.
          </p>
        </header>

        {/* Published Investigative Cases (only shown when published primary-evidence cases exist) */}
        {cases.length > 0 && (
          <section style={{ marginBottom: 44 }}>
            <h2 style={{ fontFamily: "var(--font-display), serif", fontSize: 26, margin: "0 0 16px" }}>
              Investigative Case Reports
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 16 }}>
              {cases.map((c) => (
                <Link
                  key={c.id}
                  href={`/diffr/brand-origin/cases/${c.slug}`}
                  style={{
                    background: "#FFFFFF",
                    border: `1px solid ${ORIGIN_COLORS.border}`,
                    borderRadius: 16,
                    padding: 20,
                    textDecoration: "none",
                    color: ORIGIN_COLORS.text,
                    display: "grid",
                    gap: 8,
                  }}
                >
                  <div style={{ fontSize: 12, fontFamily: "var(--font-mono), monospace", color: ORIGIN_COLORS.blue }}>
                    CASE REPORT · {c.published_at ? new Date(c.published_at).toISOString().slice(0, 10) : "PUBLISHED"}
                  </div>
                  <h3 style={{ margin: 0, fontSize: 20, fontFamily: "var(--font-display), serif" }}>{c.title}</h3>
                  <p style={{ margin: 0, fontSize: 14, color: ORIGIN_COLORS.t80, lineHeight: 1.55 }}>{c.summary}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Three Categorized Audit Buckets: Disputed / Verified / Insufficient Evidence */}
        {(
          [
            {
              title: "Disputed / Conflicting Origin Evidence",
              subtitle:
                "Dossiers where marketing positioning, legacy records, and official corporate or trademark registries diverge. Competing assertions are preserved with primary links.",
              items: disputed,
              emptyText: "No disputed dossiers are currently published on the public watch list.",
            },
            {
              title: "Verified Brand Origin & Ownership Dossiers",
              subtitle:
                "Brands whose founding jurisdiction, historical founders, or corporate ownership chain have been verified against Tier 1 / Tier 2 primary records.",
              items: verified,
              emptyText: "Initial batch of human-verified dossiers is currently in pre-release review.",
            },
            {
              title: "Insufficient Public Evidence / In Review",
              subtitle:
                "Brands actively audited where public corporate or archival registries remain inconclusive and fields are explicitly marked unknown.",
              items: insufficientOrReview,
              emptyText: "No inconclusive dossiers are currently highlighted.",
            },
          ] as const
        ).map((group) => (
          <section key={group.title} style={{ marginBottom: 42 }}>
            <h2 style={{ fontFamily: "var(--font-display), serif", fontSize: 24, margin: "0 0 6px" }}>
              {group.title}
            </h2>
            <p style={{ margin: "0 0 16px", fontSize: 14, color: ORIGIN_COLORS.t60 }}>{group.subtitle}</p>
            {group.items.length === 0 ? (
              <div
                style={{
                  background: ORIGIN_COLORS.card,
                  border: `1px solid ${ORIGIN_COLORS.border}`,
                  borderRadius: 14,
                  padding: "18px 20px",
                  fontSize: 14,
                  color: ORIGIN_COLORS.t60,
                }}
              >
                {group.emptyText}
              </div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(310px, 1fr))", gap: 14 }}>
                {group.items.map((a) => (
                  <Link
                    key={a.brand_id}
                    href={`/diffr/brands/${a.brand.slug}`}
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
                      <strong style={{ fontSize: 17 }}>{a.brand.name}</strong>
                      <StatusBadge status={a.status} />
                    </div>
                    <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", fontSize: 13, color: ORIGIN_COLORS.t60 }}>
                      <span>Founded: {formatCountryCode(a.brand.origin_country_code)}</span>
                      <ConfidencePill confidence={a.confidence} />
                    </div>
                    {a.public_summary && (
                      <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55, color: ORIGIN_COLORS.t80 }}>
                        {a.public_summary}
                      </p>
                    )}
                    {a.reviewed_at && (
                      <div style={{ fontSize: 12, fontFamily: "var(--font-mono), monospace", color: ORIGIN_COLORS.t45 }}>
                        Reviewed {new Date(a.reviewed_at).toISOString().slice(0, 10)}
                      </div>
                    )}
                  </Link>
                ))}
              </div>
            )}
          </section>
        ))}

        {/* Public Corrections & Audit Trail */}
        <section aria-labelledby="changelog-heading">
          <h2 id="changelog-heading" style={{ fontFamily: "var(--font-display), serif", fontSize: 26, margin: "0 0 8px" }}>
            Public Corrections & Change Log
          </h2>
          <p style={{ margin: "0 0 16px", fontSize: 14, color: ORIGIN_COLORS.t60 }}>
            Every public correction to a brand’s origin, ownership, or manufacturing record is logged with prior value,
            updated value, and supporting citation.
          </p>
          {publicChanges.length === 0 ? (
            <div
              style={{
                background: "#FFFFFF",
                border: `1px solid ${ORIGIN_COLORS.border}`,
                borderRadius: 14,
                padding: 20,
                fontSize: 14,
                color: ORIGIN_COLORS.t60,
              }}
            >
              No public field corrections have been recorded yet. Submit a correction on any brand page or via our{" "}
              <Link href="/diffr/brand-origin/methodology" style={{ color: ORIGIN_COLORS.blue }}>
                Methodology & Correction Form
              </Link>
              .
            </div>
          ) : (
            <div style={{ display: "grid", gap: 12 }}>
              {publicChanges.map((chg) => (
                <div
                  key={chg.id}
                  style={{
                    background: "#FFFFFF",
                    border: `1px solid ${ORIGIN_COLORS.border}`,
                    borderRadius: 14,
                    padding: 18,
                    display: "grid",
                    gap: 6,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
                    <div>
                      {chg.brand ? (
                        <Link
                          href={`/diffr/brands/${chg.brand.slug}`}
                          style={{ fontWeight: 700, color: ORIGIN_COLORS.text, textDecoration: "underline" }}
                        >
                          {chg.brand.name}
                        </Link>
                      ) : (
                        <strong>Brand #{chg.brand_id}</strong>
                      )}{" "}
                      <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: 12, color: ORIGIN_COLORS.t60 }}>
                        · field: {chg.field_key}
                      </span>
                    </div>
                    <time
                      dateTime={chg.changed_at}
                      style={{ fontFamily: "var(--font-mono), monospace", fontSize: 12, color: ORIGIN_COLORS.t60 }}
                    >
                      {new Date(chg.changed_at).toISOString().slice(0, 10)}
                    </time>
                  </div>
                  <div style={{ fontSize: 13, fontFamily: "var(--font-mono), monospace", color: ORIGIN_COLORS.t80 }}>
                    {JSON.stringify(chg.old_value)} → {JSON.stringify(chg.new_value)}
                  </div>
                  <p style={{ margin: 0, fontSize: 14, color: ORIGIN_COLORS.t80 }}>
                    {chg.public_note || chg.reason}
                  </p>
                  {chg.evidence?.url && (
                    <div style={{ fontSize: 13 }}>
                      Source:{" "}
                      <TrackedSourceLink
                        href={chg.evidence.url}
                        brandSlug={chg.brand?.slug}
                        sourceId={chg.evidence.id}
                      >
                        {chg.evidence.publisher} — {chg.evidence.title}
                      </TrackedSourceLink>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
