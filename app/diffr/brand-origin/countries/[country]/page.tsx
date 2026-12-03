import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  formatCountryCode,
  formatCountryNameOnly,
  getPublishedBrandsByCountry,
  isBrandOriginHardDisabled,
  isBrandOriginPublicEnabled,
} from "../../lib";
import { ORIGIN_COLORS } from "../../components";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ country: string }>;
}): Promise<Metadata> {
  if (isBrandOriginHardDisabled()) return { title: "Not Found | Diffr" };
  const { country } = await params;
  const iso2 = country.trim().toUpperCase();
  const countryName = formatCountryNameOnly(iso2);
  if (!countryName || !/^[A-Z]{2}$/.test(iso2)) return { title: "Not Found | Diffr" };

  const brands = await getPublishedBrandsByCountry(iso2);
  const canonical = `https://truake.com/diffr/brand-origin/countries/${iso2.toLowerCase()}`;
  const title = `Brands Founded in ${countryName} — Verified Brand Origin Database | Diffr`;
  const description = `Explore verified brands historically founded in ${countryName} (${iso2}), separating founding origin from later cross-border ownership and SKU manufacturing.`;

  // SEO Quality Gate: require >= 3 verified published brands before indexing aggregation page
  const allowIndex = isBrandOriginPublicEnabled() && brands.length >= 3;

  return {
    title,
    description,
    alternates: { canonical },
    robots: { index: allowIndex, follow: true },
    openGraph: { title, description, url: canonical, type: "website" },
  };
}

export default async function CountryOriginAggregationPage({
  params,
}: {
  params: Promise<{ country: string }>;
}) {
  if (isBrandOriginHardDisabled()) notFound();
  const { country } = await params;
  const iso2 = country.trim().toUpperCase();
  const countryName = formatCountryNameOnly(iso2);
  if (!countryName || !/^[A-Z]{2}$/.test(iso2)) notFound();

  const brands = await getPublishedBrandsByCountry(iso2);
  const canonical = `https://truake.com/diffr/brand-origin/countries/${iso2.toLowerCase()}`;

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
          { "@type": "ListItem", position: 3, name: `${countryName} (${iso2})`, item: canonical },
        ],
      },
      {
        "@type": "WebPage",
        "@id": canonical,
        url: canonical,
        name: `Brands Founded in ${countryName}`,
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
          <span style={{ color: ORIGIN_COLORS.text, fontWeight: 600 }}>{countryName}</span>
        </nav>

        <h1 style={{ fontFamily: "var(--font-display), serif", fontSize: "clamp(28px, 4.5vw, 42px)", margin: "0 0 12px" }}>
          Brands Founded in {countryName} ({iso2})
        </h1>
        <p style={{ fontSize: 16, lineHeight: 1.6, color: ORIGIN_COLORS.t80, maxWidth: 760, marginBottom: 32 }}>
          Verified dossiers in the Diffr Brand Origin Database whose historical founding origin is{" "}
          {formatCountryCode(iso2)}. Later cross-border acquisitions or overseas manufacturing are documented
          independently on each brand dossier.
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
            No published verified brand dossiers are currently indexed under founding jurisdiction {iso2}.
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
                  {[b.founding_city, formatCountryCode(b.origin_country_code)].filter(Boolean).join(", ")}
                  {b.founded_year ? ` · Est. ${b.founded_year}` : ""}
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
