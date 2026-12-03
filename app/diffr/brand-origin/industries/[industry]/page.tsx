import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  formatCountryCode,
  getPublishedBrandsByIndustry,
  isBrandOriginHardDisabled,
  isBrandOriginPublicEnabled,
} from "../../lib";
import { ORIGIN_COLORS } from "../../components";

function formatIndustryTitle(slug: string): string {
  return slug
    .split("-")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ industry: string }>;
}): Promise<Metadata> {
  if (isBrandOriginHardDisabled()) return { title: "Not Found | Diffr" };
  const { industry } = await params;
  const cleanSlug = industry.trim().toLowerCase();
  const label = formatIndustryTitle(cleanSlug);
  const brands = await getPublishedBrandsByIndustry(cleanSlug);
  const canonical = `https://truake.com/diffr/brand-origin/industries/${encodeURIComponent(cleanSlug)}`;
  const title = `${label} Brand Origin & Ownership Database | Diffr`;
  const description = `Verified founding origins, corporate ownership chains, and manufacturing records for ${label} brands in the Diffr Brand Database.`;

  const allowIndex = isBrandOriginPublicEnabled() && brands.length >= 3;

  return {
    title,
    description,
    alternates: { canonical },
    robots: { index: allowIndex, follow: true },
    openGraph: { title, description, url: canonical, type: "website" },
  };
}

export default async function IndustryOriginAggregationPage({
  params,
}: {
  params: Promise<{ industry: string }>;
}) {
  if (isBrandOriginHardDisabled()) notFound();
  const { industry } = await params;
  const cleanSlug = industry.trim().toLowerCase();
  if (!cleanSlug) notFound();

  const label = formatIndustryTitle(cleanSlug);
  const brands = await getPublishedBrandsByIndustry(cleanSlug);
  const canonical = `https://truake.com/diffr/brand-origin/industries/${encodeURIComponent(cleanSlug)}`;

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
            name: "Brand Origin Database",
            item: "https://truake.com/diffr/brand-origin",
          },
          { "@type": "ListItem", position: 3, name: label, item: canonical },
        ],
      },
      {
        "@type": "WebPage",
        "@id": canonical,
        url: canonical,
        name: `${label} Brand Origin & Ownership Database`,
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
            Brand Origin Database
          </Link>
          <span style={{ margin: "0 8px" }}>/</span>
          <span style={{ color: ORIGIN_COLORS.text, fontWeight: 600 }}>{label}</span>
        </nav>

        <h1 style={{ fontFamily: "var(--font-display), serif", fontSize: "clamp(28px, 4.5vw, 42px)", margin: "0 0 12px" }}>
          {label} — Brand Origin & Ownership Database
        </h1>
        <p style={{ fontSize: 16, lineHeight: 1.6, color: ORIGIN_COLORS.t80, maxWidth: 760, marginBottom: 32 }}>
          Verified brand heritage, ownership chains, and product-level manufacturing transparency for {label} brands.
        </p>

        {brands.length === 0 ? (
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
            No published verified dossiers are currently listed under {label}.
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 14 }}>
            {brands.map((b) => (
              <Link
                key={b.id}
                href={`/diffr/brands/${b.slug}`}
                style={{
                  background: "#FFFFFF",
                  border: `1px solid ${ORIGIN_COLORS.border}`,
                  borderRadius: 14,
                  padding: 18,
                  textDecoration: "none",
                  color: ORIGIN_COLORS.text,
                  display: "grid",
                  gap: 6,
                }}
              >
                <strong style={{ fontSize: 17 }}>{b.name}</strong>
                <span style={{ fontSize: 13, color: ORIGIN_COLORS.t60 }}>
                  Founded: {formatCountryCode(b.origin_country_code)}
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
