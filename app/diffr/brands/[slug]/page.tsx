import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import Link from "next/link";
import {
  formatCountryCode,
  formatCountryNameOnly,
  formatEvidenceCategoryLabel,
  formatSourceTypeLabel,
  getBrandOriginDossier,
  isBrandOriginHardDisabled,
  isBrandOriginPublicEnabled,
  isSubstantiveBrandOriginPage,
  type OriginAuditStatus,
  type PublicBrandAssertion,
  type PublicEvidenceSource,
} from "../../brand-origin/lib";
import {
  BrandOriginTelemetry,
  ConfidencePill,
  ORIGIN_COLORS,
  ReportCorrectionForm,
  StatusBadge,
  TrackedAppStoreOriginCta,
  TrackedSourceLink,
} from "../../brand-origin/components";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  if (isBrandOriginHardDisabled()) return { title: "Not Found | Diffr" };
  const { slug } = await params;
  const dossier = await getBrandOriginDossier(slug);
  if (!dossier) return { title: "Brand Not Found | Diffr" };

  const { brand } = dossier;
  const canonical = `https://truake.com/diffr/brands/${brand.slug}`;
  const originCountry = brand.is_origin_published ? formatCountryNameOnly(brand.origin_country_code) : null;
  const title = originCountry
    ? `Where Is ${brand.name} Made & Owned? (${originCountry} HQ vs. Factories)`
    : `Where Is ${brand.name} Made & Owned? Origin, Parent & Factories | Diffr`;
  const description = originCountry
    ? `${brand.name}${brand.founded_year ? ` (est. ${brand.founded_year})` : ""} started in ${originCountry}—but who owns it today and where are its factories? Verify its corporate parent, HQ vs. manufacturing split & primary sources.`
    : `Is ${brand.name} still independent? Check verified founding country, current corporate parent, HQ vs. manufacturing split & primary-source evidence.`;

  const allowIndex = isBrandOriginPublicEnabled() && isSubstantiveBrandOriginPage(dossier);

  return {
    title,
    description,
    alternates: { canonical },
    robots: {
      index: allowIndex,
      follow: true,
      googleBot: {
        index: allowIndex,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "website",
      ...(brand.supabase_logo_url ? { images: [{ url: brand.supabase_logo_url }] } : {}),
    },
  };
}

function EvidenceDrawer({
  brandSlug,
  sources,
  assertions,
}: {
  brandSlug: string;
  sources: PublicEvidenceSource[];
  assertions: PublicBrandAssertion[];
}) {
  if (sources.length === 0 && assertions.length === 0) {
    return (
      <span style={{ fontSize: 12, fontFamily: "var(--font-mono), monospace", color: ORIGIN_COLORS.t45 }}>
        No verified primary source attached yet
      </span>
    );
  }

  return (
    <details style={{ marginTop: 6 }}>
      <summary
        style={{
          cursor: "pointer",
          fontSize: 12,
          fontFamily: "var(--font-mono), monospace",
          color: ORIGIN_COLORS.blue,
          fontWeight: 600,
          userSelect: "none",
        }}
      >
        Inspect evidence ({sources.length} source{sources.length === 1 ? "" : "s"}
        {assertions.length > 0 ? ` · ${assertions.length} assertion${assertions.length === 1 ? "" : "s"}` : ""})
      </summary>
      <div
        style={{
          marginTop: 8,
          padding: 12,
          borderRadius: 10,
          background: ORIGIN_COLORS.bg,
          border: `1px solid ${ORIGIN_COLORS.border}`,
          display: "grid",
          gap: 10,
          fontSize: 13,
        }}
      >
        {assertions.map((a) => (
          <div
            key={`a-${a.id}`}
            style={{
              paddingBottom: 8,
              borderBottom: `1px dashed ${ORIGIN_COLORS.border}`,
              display: "grid",
              gap: 4,
            }}
          >
            <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
              <span
                style={{
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: 11,
                  textTransform: "uppercase",
                  fontWeight: 700,
                  color:
                    a.relation === "contradicts"
                      ? ORIGIN_COLORS.disputeText
                      : a.relation === "supports"
                        ? ORIGIN_COLORS.greenText
                        : ORIGIN_COLORS.t60,
                }}
              >
                [{a.relation}]
              </span>
              <StatusBadge status={a.status} />
              <ConfidencePill confidence={a.confidence} />
              {(a.effective_from || a.effective_to) && (
                <span style={{ fontSize: 11, fontFamily: "var(--font-mono), monospace", color: ORIGIN_COLORS.t60 }}>
                  effective: {a.effective_from ?? "inception"} → {a.effective_to ?? "present"}
                </span>
              )}
            </div>
            <div style={{ fontFamily: "var(--font-mono), monospace", fontSize: 12, color: ORIGIN_COLORS.text }}>
              Asserted value: {JSON.stringify(a.asserted_value)}
            </div>
          </div>
        ))}

        {sources.map((s) => (
          <div key={`s-${s.id}`} style={{ display: "grid", gap: 3 }}>
            <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
              <span
                style={{
                  fontSize: 10.5,
                  fontFamily: "var(--font-mono), monospace",
                  padding: "2px 7px",
                  borderRadius: 4,
                  background:
                    s.evidence_category === "official_registry_or_filing"
                      ? ORIGIN_COLORS.greenBg
                      : s.evidence_category === "brand_self_statement"
                        ? ORIGIN_COLORS.amberBg
                        : "#E5F0FD",
                  color:
                    s.evidence_category === "official_registry_or_filing"
                      ? ORIGIN_COLORS.greenText
                      : s.evidence_category === "brand_self_statement"
                        ? ORIGIN_COLORS.amberText
                        : "#0E4F96",
                }}
              >
                {formatEvidenceCategoryLabel(s.evidence_category)}
              </span>
              {s.independently_corroborated && (
                <span style={{ fontSize: 11, fontFamily: "var(--font-mono), monospace", color: ORIGIN_COLORS.greenText }}>
                  ✓ Independently corroborated
                </span>
              )}
            </div>
            <div>
              <strong>{s.publisher}:</strong>{" "}
              {s.url ? (
                <TrackedSourceLink href={s.url} brandSlug={brandSlug} sourceId={s.id}>
                  {s.title}
                </TrackedSourceLink>
              ) : (
                <span>{s.title}</span>
              )}
            </div>
            <div style={{ fontSize: 11.5, fontFamily: "var(--font-mono), monospace", color: ORIGIN_COLORS.t60 }}>
              {formatSourceTypeLabel(s.source_type)}
              {s.published_at ? ` · Published ${s.published_at}` : ""}
              {` · Accessed ${new Date(s.accessed_at).toISOString().slice(0, 10)}`}
            </div>
            {s.excerpt_short && (
              <div style={{ fontSize: 12.5, color: ORIGIN_COLORS.t80 }}>
                Summary: {s.excerpt_short}
              </div>
            )}
            {s.raw_quote_exact && (
              <blockquote
                style={{
                  margin: "2px 0 0",
                  paddingLeft: 10,
                  borderLeft: `2px solid ${ORIGIN_COLORS.border}`,
                  fontSize: 12,
                  color: ORIGIN_COLORS.t60,
                  fontStyle: "italic",
                }}
              >
                Primary excerpt: “{s.raw_quote_exact}”
              </blockquote>
            )}
          </div>
        ))}
      </div>
    </details>
  );
}

export default async function BrandOriginDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  if (isBrandOriginHardDisabled()) notFound();

  const { slug } = await params;
  const dossier = await getBrandOriginDossier(slug);
  if (!dossier) notFound();

  const {
    brand,
    relatedEntities,
    audit,
    founders,
    ownership,
    trademarks,
    manufacturing,
    markets,
    claims,
    assertions,
    changes,
    evidenceMap,
    relatedScenes,
  } = dossier;

  if (slug !== brand.slug) {
    permanentRedirect(`/diffr/brands/${brand.slug}`);
  }

  const canonical = `https://truake.com/diffr/brands/${brand.slug}`;
  const overallStatus: OriginAuditStatus = audit?.status ?? "UNREVIEWED";
  const fieldStatuses = audit?.field_statuses ?? {};

  const assertionsFor = (keys: string[]) =>
    assertions.filter((a) => keys.includes(a.field_key));

  const sourcesFromIds = (ids: (number | null | undefined)[]) => {
    const uniq = new Set<number>();
    const out: PublicEvidenceSource[] = [];
    for (const id of ids) {
      if (id && !uniq.has(id)) {
        uniq.add(id);
        const src = evidenceMap.get(id);
        if (src && src.source_type !== "legacy_import") out.push(src);
      }
    }
    return out;
  };

  const foundedLocationDisplay = brand.origin_country_code
    ? [brand.founding_city, formatCountryCode(brand.origin_country_code)].filter(Boolean).join(", ")
    : "Unknown / Not yet verified";

  const originCountryName = formatCountryNameOnly(brand.origin_country_code);

  const yearFieldVerified =
    brand.is_origin_published &&
    (fieldStatuses.founded_year === "VERIFIED" ||
      fieldStatuses.founded_date === "VERIFIED" ||
      overallStatus === "VERIFIED");

  const foundedYearDisplay = brand.founded_date
    ? brand.founded_date
    : yearFieldVerified && brand.founded_year
      ? String(brand.founded_year)
      : "Unknown / Not yet verified";

  const foundersDisplay =
    founders.length > 0
      ? founders
          .map(
            (f) =>
              `${f.person_or_entity_name}${f.role ? ` (${f.role})` : ""}${
                f.country_code ? ` [${f.country_code}]` : ""
              }`
          )
          .join("; ")
      : "Unknown / Not yet verified";

  const currentOwners = ownership.filter((o) => o.is_current);
  const currentOwnerDisplay =
    currentOwners.length > 0
      ? currentOwners
          .map(
            (o) =>
              `${o.legal_entity_name}${
                o.registration_country ? ` (${formatCountryCode(o.registration_country)})` : ""
              }`
          )
          .join("; ")
      : "Unknown / Not yet verified";

  const ultimateControlVerified =
    currentOwners.some((o) => Boolean(o.ultimate_control_country || o.ultimate_parent_name)) &&
    (fieldStatuses.ultimate_control_country === "VERIFIED" || overallStatus === "VERIFIED");

  const primaryControlIso = currentOwners.find((o) => o.ultimate_control_country)?.ultimate_control_country ?? null;
  const primaryControlCountryName = formatCountryNameOnly(primaryControlIso);

  const ultimateControlDisplay = ultimateControlVerified
    ? currentOwners
        .map((o) => {
          const parent = o.ultimate_parent_name || o.legal_entity_name;
          const ctrl = o.ultimate_control_country
            ? formatCountryCode(o.ultimate_control_country)
            : "Jurisdiction unverified";
          return `${parent} — ${ctrl}`;
        })
        .join("; ")
    : "Unknown / Not yet verified";

  const trademarkJurisdictions = [...new Set(trademarks.map((t) => t.jurisdiction))];
  const trademarkSummary =
    trademarkJurisdictions.length > 0
      ? `${trademarkJurisdictions.join(", ")} (${trademarks.length} filing${
          trademarks.length === 1 ? "" : "s"
        } recorded — registration ≠ founding origin)`
      : "No verified trademark filings linked yet";

  const mfgCountries = [...new Set(manufacturing.map((m) => formatCountryCode(m.country_code)))];
  const mfgSummary =
    mfgCountries.length > 0
      ? `${mfgCountries.join("; ")} (SKU/batch-specific across ${manufacturing.length} recorded product line${
          manufacturing.length === 1 ? "" : "s"
        })`
      : "Unknown / Not yet verified (evaluated per SKU, not fixed at brand level)";

  const primaryMarkets = markets.filter((m) => m.market_role === "primary");
  const marketsSummary =
    primaryMarkets.length > 0
      ? primaryMarkets.map((m) => formatCountryCode(m.country_code)).join(", ")
      : markets.length > 0
        ? markets.map((m) => `${formatCountryCode(m.country_code)} (${m.market_role})`).join(", ")
        : "Unknown / Not yet verified";

  // Dynamic country-intent question ("Is [Brand] a [Country] brand?")
  const comparisonCountryName =
    primaryControlCountryName && primaryControlCountryName !== originCountryName
      ? primaryControlCountryName
      : originCountryName;

  const verifiedSameAs: string[] = [];
  if (overallStatus === "VERIFIED" && brand.is_origin_published) {
    if (brand.website_url?.startsWith("http")) verifiedSameAs.push(brand.website_url);
    if (brand.ig_handle) verifiedSameAs.push(`https://www.instagram.com/${brand.ig_handle.replace(/^@/, "")}`);
    if (brand.x_handle) verifiedSameAs.push(`https://x.com/${brand.x_handle.replace(/^@/, "")}`);
    if (brand.youtube_handle) {
      verifiedSameAs.push(
        brand.youtube_handle.startsWith("http")
          ? brand.youtube_handle
          : `https://www.youtube.com/@${brand.youtube_handle.replace(/^@/, "")}`
      );
    }
    if (brand.linkedin_handle) {
      verifiedSameAs.push(
        brand.linkedin_handle.startsWith("http")
          ? brand.linkedin_handle
          : `https://www.linkedin.com/company/${brand.linkedin_handle.replace(/^@/, "")}`
      );
    }
  }

  const graph: Record<string, unknown>[] = [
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
        { "@type": "ListItem", position: 3, name: brand.name, item: canonical },
      ],
    },
    {
      "@type": "WebPage",
      "@id": `${canonical}#webpage`,
      url: canonical,
      name: `${brand.name} — Brand Origin & History`,
      description: `Evidence-backed dossier on ${brand.name}'s founding origin, founders, corporate ownership, trademarks, and SKU manufacturing.`,
      ...(audit?.reviewed_at ? { dateModified: audit.reviewed_at } : {}),
    },
    {
      "@type": "Brand",
      "@id": `${canonical}#brand`,
      name: brand.name,
      url: canonical,
      ...(brand.supabase_logo_url ? { logo: brand.supabase_logo_url } : {}),
      ...(verifiedSameAs.length > 0 ? { sameAs: verifiedSameAs } : {}),
    },
  ];

  if (overallStatus === "VERIFIED" && brand.is_origin_published && currentOwners[0]) {
    const primaryEntity = currentOwners[0];
    graph.push({
      "@type": "Organization",
      "@id": `${canonical}#organization`,
      name: primaryEntity.legal_entity_name,
      legalName: primaryEntity.legal_entity_name,
      brand: { "@id": `${canonical}#brand` },
      ...(brand.founded_date
        ? { foundingDate: brand.founded_date }
        : yearFieldVerified && brand.founded_year
          ? { foundingDate: String(brand.founded_year) }
          : {}),
      ...(brand.origin_country_code
        ? {
            foundingLocation: {
              "@type": "Place",
              address: {
                "@type": "PostalAddress",
                ...(brand.founding_city ? { addressLocality: brand.founding_city } : {}),
                addressCountry: brand.origin_country_code,
              },
            },
          }
        : {}),
      ...(founders.length > 0
        ? {
            founder: founders.map((f) => ({
              "@type": "Person",
              name: f.person_or_entity_name,
            })),
          }
        : {}),
    });
  }

  if (overallStatus === "VERIFIED" && brand.is_origin_published && originCountryName) {
    const faqItems: { "@type": "Question"; name: string; acceptedAnswer: { "@type": "Answer"; text: string } }[] = [
      {
        "@type": "Question",
        name: `What country is ${brand.name} from?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `${brand.name} originated in ${foundedLocationDisplay || originCountryName}${
            foundedYearDisplay ? ` (founded ${foundedYearDisplay})` : ""
          }.`,
        },
      },
      {
        "@type": "Question",
        name: `Who owns ${brand.name} today?`,
        acceptedAnswer: {
          "@type": "Answer",
          text:
            currentOwners.length > 0
              ? `${brand.name} is owned by ${currentOwners
                  .map((o) =>
                    o.ultimate_parent_name && o.ultimate_parent_name !== o.legal_entity_name
                      ? `${o.legal_entity_name} (ultimate parent: ${o.ultimate_parent_name})`
                      : o.legal_entity_name
                  )
                  .join("; ")}.`
              : `See Diffr's verified ownership and evidence dossier for ${brand.name}.`,
        },
      },
    ];
    if (comparisonCountryName) {
      faqItems.push({
        "@type": "Question",
        name: `Is ${brand.name} a ${comparisonCountryName} brand?`,
        acceptedAnswer: {
          "@type": "Answer",
          text:
            primaryControlCountryName && primaryControlCountryName !== originCountryName
              ? `${brand.name} was founded in ${originCountryName}, while its current ultimate corporate control is linked to ${primaryControlCountryName}.`
              : `Yes—${brand.name}'s verified founding origin is ${originCountryName}.`,
        },
      });
    }
    graph.push({
      "@type": "FAQPage",
      "@id": `${canonical}#faq`,
      mainEntity: faqItems,
    });
  }

  const jsonLd = { "@context": "https://schema.org", "@graph": graph };

  const originAssertions = assertionsFor(["origin_country_code", "founding_city"]);
  const yearAssertions = assertionsFor(["founded_year", "founded_date"]);
  const founderAssertions = assertionsFor(["founders"]);
  const ownerAssertions = assertionsFor(["current_owner", "ownership"]);
  const controlAssertions = assertionsFor(["ultimate_control_country", "ultimate_parent_name"]);
  const tmAssertions = assertionsFor(["trademarks"]);
  const mfgAssertions = assertionsFor(["manufacturing"]);
  const marketAssertions = assertionsFor(["primary_markets"]);

  const factsRows = [
    {
      label: "Founded in (Origin)",
      value: brand.origin_country_code ? (
        <span>
          {brand.founding_city ? `${brand.founding_city}, ` : ""}
          <Link
            href={`/diffr/brand-origin/countries/${brand.origin_country_code.toLowerCase()}`}
            style={{ color: ORIGIN_COLORS.blue, textDecoration: "underline" }}
          >
            {formatCountryCode(brand.origin_country_code)}
          </Link>
        </span>
      ) : (
        foundedLocationDisplay
      ),
      sources: sourcesFromIds(originAssertions.map((a) => a.evidence_id)),
      assertions: originAssertions,
    },
    {
      label: "Founded year",
      value: foundedYearDisplay,
      sources: sourcesFromIds(yearAssertions.map((a) => a.evidence_id)),
      assertions: yearAssertions,
    },
    {
      label: "Founder(s)",
      value: foundersDisplay,
      sources: sourcesFromIds([
        ...founders.map((f) => f.source_id),
        ...founderAssertions.map((a) => a.evidence_id),
      ]),
      assertions: founderAssertions,
    },
    {
      label: "Current owner",
      value: currentOwnerDisplay,
      sources: sourcesFromIds([
        ...currentOwners.map((o) => o.source_id),
        ...ownerAssertions.map((a) => a.evidence_id),
      ]),
      assertions: ownerAssertions,
    },
    {
      label: "Ultimate control",
      value: ultimateControlDisplay,
      sources: sourcesFromIds([
        ...currentOwners.map((o) => o.source_id),
        ...controlAssertions.map((a) => a.evidence_id),
      ]),
      assertions: controlAssertions,
    },
    {
      label: "Trademark jurisdictions",
      value: trademarkSummary,
      sources: sourcesFromIds([
        ...trademarks.map((t) => t.source_id),
        ...tmAssertions.map((a) => a.evidence_id),
      ]),
      assertions: tmAssertions,
    },
    {
      label: "Manufacturing origins (product-specific)",
      value: mfgSummary,
      sources: sourcesFromIds([
        ...manufacturing.map((m) => m.source_id),
        ...mfgAssertions.map((a) => a.evidence_id),
      ]),
      assertions: mfgAssertions,
    },
    {
      label: "Primary markets",
      value: marketsSummary,
      sources: sourcesFromIds([
        ...markets.map((m) => m.source_id),
        ...marketAssertions.map((a) => a.evidence_id),
      ]),
      assertions: marketAssertions,
    },
  ];

  const brandClaimsSelf = claims.filter((c) => !c.is_legacy_backfill);
  const legacyClaims = claims.filter((c) => c.is_legacy_backfill);
  const industrySlug = brand.diffr_primary_category
    ? brand.diffr_primary_category.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
    : null;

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
      <BrandOriginTelemetry brandId={brand.id} brandSlug={brand.slug} status={overallStatus} />

      <div style={{ maxWidth: 1160, margin: "0 auto", padding: "0 24px" }}>
        <nav aria-label="Breadcrumb" style={{ fontSize: 13, color: ORIGIN_COLORS.t60, marginBottom: 18 }}>
          <Link href="/diffr" style={{ color: ORIGIN_COLORS.t60, textDecoration: "none" }}>
            Diffr
          </Link>
          <span style={{ margin: "0 8px" }}>/</span>
          <Link href="/diffr/brand-origin" style={{ color: ORIGIN_COLORS.t60, textDecoration: "none" }}>
            Brand Origin Database
          </Link>
          <span style={{ margin: "0 8px" }}>/</span>
          <span style={{ color: ORIGIN_COLORS.text, fontWeight: 600 }}>{brand.name}</span>
        </nav>

        {/* Hero Spotlight + At-a-Glance Verdict Strip */}
        <section
          style={{
            background: "#FFFFFF",
            border: `1px solid ${ORIGIN_COLORS.border}`,
            borderRadius: 22,
            padding: "26px",
            marginBottom: 28,
            boxShadow: "0 2px 12px rgba(42,38,32,0.03)",
          }}
        >
          <div className={brand.supabase_logo_url ? "grid grid-cols-1 lg:grid-cols-[256px_minmax(0,1fr)] gap-7 items-center" : ""}>
            {brand.supabase_logo_url && (
              <div
                className="w-full max-w-[256px] aspect-square mx-auto lg:mx-0"
                style={{
                  borderRadius: 20,
                  background: ORIGIN_COLORS.card,
                  border: `1px solid ${ORIGIN_COLORS.border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: 20,
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={brand.supabase_logo_url}
                  alt={`${brand.name} logo`}
                  width={216}
                  height={216}
                  style={{ width: "100%", height: "100%", objectFit: "contain" }}
                />
              </div>
            )}

            <div style={{ display: "grid", gap: 18, minWidth: 0 }}>
              <header>
                <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", marginBottom: 10 }}>
                  <StatusBadge status={overallStatus} />
                  <ConfidencePill confidence={audit?.confidence ?? "unknown"} />
                  {brand.diffr_primary_category && industrySlug && (
                    <Link
                      href={`/diffr/brand-origin/industries/${industrySlug}`}
                      style={{ fontSize: 12, fontFamily: "var(--font-mono), monospace", color: ORIGIN_COLORS.blue }}
                    >
                      · {brand.diffr_primary_category}
                    </Link>
                  )}
                </div>
                <h1
                  style={{
                    fontFamily: "var(--font-display), serif",
                    fontSize: "clamp(28px, 4vw, 42px)",
                    lineHeight: 1.12,
                    margin: 0,
                  }}
                >
                  {brand.name} — Brand Origin & History
                </h1>
                {brand.canonical_entity_name && (
                  <div style={{ fontSize: 13.5, color: ORIGIN_COLORS.t60, marginTop: 6 }}>
                    Canonical legal entity: <strong>{brand.canonical_entity_name}</strong>
                  </div>
                )}
              </header>

              {/* At-a-Glance Verdict Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div
                  style={{
                    background: ORIGIN_COLORS.card,
                    border: `1px solid ${ORIGIN_COLORS.border}`,
                    borderRadius: 12,
                    padding: "12px 14px",
                  }}
                >
                  <div style={{ fontSize: 11, fontFamily: "var(--font-mono), monospace", textTransform: "uppercase", color: ORIGIN_COLORS.t60, marginBottom: 4 }}>
                    Founding Origin
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: ORIGIN_COLORS.text }}>
                    {foundedLocationDisplay}
                  </div>
                  {yearFieldVerified && brand.founded_year && (
                    <div style={{ fontSize: 12, color: ORIGIN_COLORS.t60, marginTop: 2 }}>
                      Est. {brand.founded_year}
                    </div>
                  )}
                </div>

                <div
                  style={{
                    background: ORIGIN_COLORS.card,
                    border: `1px solid ${ORIGIN_COLORS.border}`,
                    borderRadius: 12,
                    padding: "12px 14px",
                  }}
                >
                  <div style={{ fontSize: 11, fontFamily: "var(--font-mono), monospace", textTransform: "uppercase", color: ORIGIN_COLORS.t60, marginBottom: 4 }}>
                    Ultimate Control
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: ORIGIN_COLORS.text }}>
                    {ultimateControlDisplay}
                  </div>
                  {currentOwnerDisplay && currentOwnerDisplay !== ultimateControlDisplay && (
                    <div style={{ fontSize: 12, color: ORIGIN_COLORS.t60, marginTop: 2 }}>
                      Owner: {currentOwnerDisplay}
                    </div>
                  )}
                </div>

                <div
                  style={{
                    background: ORIGIN_COLORS.card,
                    border: `1px solid ${ORIGIN_COLORS.border}`,
                    borderRadius: 12,
                    padding: "12px 14px",
                  }}
                >
                  <div style={{ fontSize: 11, fontFamily: "var(--font-mono), monospace", textTransform: "uppercase", color: ORIGIN_COLORS.t60, marginBottom: 4 }}>
                    Editorial Audit
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: ORIGIN_COLORS.text }}>
                    {overallStatus}
                  </div>
                  <div style={{ fontSize: 12, fontFamily: "var(--font-mono), monospace", color: ORIGIN_COLORS.t60, marginTop: 2 }}>
                    {audit?.reviewed_at ? `Reviewed ${new Date(audit.reviewed_at).toISOString().slice(0, 10)}` : "Pending review"}
                  </div>
                </div>
              </div>

              {audit?.public_summary && (
                <div
                  style={{
                    background: ORIGIN_COLORS.bg,
                    borderLeft: `4px solid ${ORIGIN_COLORS.blue}`,
                    borderRadius: 10,
                    padding: "14px 18px",
                    fontSize: 15,
                    lineHeight: 1.6,
                    color: ORIGIN_COLORS.t80,
                  }}
                >
                  {audit.public_summary}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Entity Disambiguation Notice (e.g. Volvo Cars vs Volvo Group) */}
        {brand.disambiguation_note && (
          <div
            style={{
              background: ORIGIN_COLORS.amberBg,
              border: "1px solid rgba(124,77,6,0.25)",
              borderRadius: 12,
              padding: "14px 18px",
              marginBottom: 24,
              fontSize: 14,
              lineHeight: 1.55,
              color: ORIGIN_COLORS.amberText,
            }}
          >
            <strong>Entity Disambiguation:</strong> {brand.disambiguation_note}
            {relatedEntities.filter((e) => e.is_origin_published).length > 0 && (
              <span style={{ marginLeft: 8 }}>
                See distinct dossier:{" "}
                {relatedEntities
                  .filter((e) => e.is_origin_published)
                  .map((e) => (
                    <Link
                      key={e.id}
                      href={`/diffr/brands/${e.slug}`}
                      style={{ color: ORIGIN_COLORS.amberText, fontWeight: 700, textDecoration: "underline" }}
                    >
                      {e.canonical_entity_name || e.name}
                    </Link>
                  ))}
              </span>
            )}
          </div>
        )}

        {/* Two-Column Focused Layout: Main Narrative (Left) + Sticky Facts & Links Sidebar (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.65fr)_minmax(320px,1fr)] gap-7 items-start">
          {/* LEFT COLUMN: Primary Narrative, Ownership, Manufacturing & Scenes */}
          <div style={{ display: "grid", gap: 28, minWidth: 0 }}>
            {/* Primary Verdict: Origin & Country Comparison */}
            <section
              style={{
                background: "#FFFFFF",
                border: `1px solid ${ORIGIN_COLORS.border}`,
                borderRadius: 18,
                padding: 24,
                display: "grid",
                gap: 20,
              }}
            >
              <div>
                <h2 style={{ fontFamily: "var(--font-display), serif", fontSize: 24, margin: "0 0 10px" }}>
                  Where is {brand.name} from?
                </h2>
                {brand.origin_country_code ? (
                  <p style={{ margin: 0, fontSize: 15, lineHeight: 1.65, color: ORIGIN_COLORS.t80 }}>
                    <strong>{brand.name}</strong> was founded in <strong>{foundedLocationDisplay}</strong>
                    {brand.founded_date
                      ? ` on ${brand.founded_date}`
                      : yearFieldVerified && brand.founded_year
                        ? ` in ${brand.founded_year}`
                        : ""}
                    . In the Diffr Brand Origin Database, founding origin reflects where the marque was historically
                    established—independent of later corporate acquisitions, stock-exchange listings, trademark filings, or
                    SKU manufacturing locations.
                  </p>
                ) : (
                  <p style={{ margin: 0, fontSize: 15, lineHeight: 1.65, color: ORIGIN_COLORS.t80 }}>
                    Diffr has not yet verified primary incorporation or archival records establishing where {brand.name} was
                    originally founded. Until primary evidence is reviewed, founding origin remains{" "}
                    <strong>Unknown / Not yet verified</strong>.
                  </p>
                )}
              </div>

              {comparisonCountryName && (
                <div style={{ paddingTop: 18, borderTop: `1px solid ${ORIGIN_COLORS.border}` }}>
                  <h2 style={{ fontFamily: "var(--font-display), serif", fontSize: 21, margin: "0 0 8px" }}>
                    Is {brand.name} a {comparisonCountryName} brand?
                  </h2>
                  {originCountryName && primaryControlCountryName && originCountryName !== primaryControlCountryName ? (
                    <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.65, color: ORIGIN_COLORS.t80 }}>
                      It depends on whether you mean <strong>founding heritage</strong> or{" "}
                      <strong>current corporate control</strong>: {brand.name} was historically founded in{" "}
                      <strong>{foundedLocationDisplay}</strong>, whereas current ultimate corporate control traces to{" "}
                      <strong>{ultimateControlDisplay}</strong>. Under Diffr’s methodology, cross-border acquisition updates
                      ownership history without altering historical founding origin.
                    </p>
                  ) : (
                    <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.65, color: ORIGIN_COLORS.t80 }}>
                      Based on verified founding records, {brand.name} originated in{" "}
                      <strong>{foundedLocationDisplay}</strong>. Individual product lines may be manufactured across multiple
                      countries, and trademarks may be registered internationally without changing founding origin.
                    </p>
                  )}
                </div>
              )}
            </section>

            {/* Promoted: Related Diffr Scenes featuring this brand */}
            {relatedScenes.length > 0 && (
              <section
                style={{
                  background: "#FFFFFF",
                  border: `1px solid ${ORIGIN_COLORS.border}`,
                  borderRadius: 18,
                  padding: 24,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8, marginBottom: 14 }}>
                  <h2 style={{ fontFamily: "var(--font-display), serif", fontSize: 22, margin: 0 }}>
                    Featured in Diffr Scenes
                  </h2>
                  <span style={{ fontSize: 12, fontFamily: "var(--font-mono), monospace", color: ORIGIN_COLORS.t60 }}>
                    {relatedScenes.length} curated scene{relatedScenes.length === 1 ? "" : "s"}
                  </span>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 12 }}>
                  {relatedScenes.map((sc) => (
                    <Link
                      key={sc.presetId}
                      href={`/diffr/start/${sc.slug}`}
                      style={{
                        background: ORIGIN_COLORS.card,
                        border: `1px solid ${ORIGIN_COLORS.border}`,
                        borderRadius: 12,
                        padding: 15,
                        textDecoration: "none",
                        color: ORIGIN_COLORS.text,
                        display: "grid",
                        gap: 4,
                      }}
                    >
                      <strong style={{ fontSize: 15 }}>{sc.name}</strong>
                      {sc.description && (
                        <span style={{ fontSize: 13, color: ORIGIN_COLORS.t60, lineHeight: 1.45 }}>
                          {sc.description.slice(0, 100)}
                          {sc.description.length > 100 ? "…" : ""}
                        </span>
                      )}
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* Founders & Corporate Ownership Timeline */}
            <section
              style={{
                background: "#FFFFFF",
                border: `1px solid ${ORIGIN_COLORS.border}`,
                borderRadius: 18,
                padding: 24,
                display: "grid",
                gap: 18,
              }}
            >
              <div>
                <h2 style={{ fontFamily: "var(--font-display), serif", fontSize: 22, margin: "0 0 8px" }}>
                  Who founded {brand.name}?
                </h2>
                {founders.length > 0 ? (
                  <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: ORIGIN_COLORS.t80 }}>
                    Verified primary sources credit <strong>{foundersDisplay}</strong> with founding {brand.name}
                    {yearFieldVerified && brand.founded_year ? ` (${brand.founded_year})` : ""}. Later trademark
                    applicants or regional distributors are recorded separately and are not treated as historical founders.
                  </p>
                ) : (
                  <p style={{ margin: 0, fontSize: 14, color: ORIGIN_COLORS.t60 }}>
                    Founder records are currently marked <strong>Unknown / Not yet verified</strong> pending primary incorporation or archival corroboration.
                  </p>
                )}
              </div>

              <div style={{ paddingTop: 16, borderTop: `1px solid ${ORIGIN_COLORS.border}` }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: 8, marginBottom: 10 }}>
                  <h2 style={{ fontFamily: "var(--font-display), serif", fontSize: 22, margin: 0 }}>
                    Who owns {brand.name}? Corporate ownership & timeline
                  </h2>
                  <Link href="/diffr/brand-origin/ownership-changes" style={{ fontSize: 13, color: ORIGIN_COLORS.blue, fontWeight: 600 }}>
                    Ownership Database →
                  </Link>
                </div>
                {ownership.length === 0 ? (
                  <p style={{ margin: 0, fontSize: 14, color: ORIGIN_COLORS.t60 }}>
                    No verified legal-entity ownership timeline has been attached to {brand.name} yet.
                  </p>
                ) : (
                  <div style={{ display: "grid", gap: 10 }}>
                    {ownership.map((o) => {
                      const src = o.source_id ? evidenceMap.get(o.source_id) : null;
                      return (
                        <div
                          key={o.id}
                          style={{
                            background: ORIGIN_COLORS.card,
                            border: `1px solid ${ORIGIN_COLORS.border}`,
                            borderRadius: 12,
                            padding: 16,
                            display: "grid",
                            gap: 6,
                          }}
                        >
                          <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
                            <strong>
                              {o.legal_entity_name}
                              {o.registration_country ? ` (${formatCountryCode(o.registration_country)})` : ""}
                            </strong>
                            <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: 12, color: ORIGIN_COLORS.t60 }}>
                              {o.valid_from ?? "Historical"} → {o.is_current ? "Present" : o.valid_to ?? "Historical"}
                            </span>
                          </div>
                          {(o.ultimate_parent_name || o.ultimate_control_country) && (
                            <div style={{ fontSize: 13.5, color: ORIGIN_COLORS.t80 }}>
                              Ultimate parent / control:{" "}
                              <strong>{o.ultimate_parent_name ?? "Disclosed parent"}</strong>
                              {o.ultimate_control_country
                                ? ` · ${formatCountryCode(o.ultimate_control_country)}`
                                : ""}
                              {o.ownership_share != null ? ` (${o.ownership_share}% share)` : ""}
                            </div>
                          )}
                          {o.acquisition_event_summary && (
                            <div style={{ fontSize: 13, color: ORIGIN_COLORS.t60 }}>{o.acquisition_event_summary}</div>
                          )}
                          {src?.url && (
                            <div style={{ fontSize: 12.5 }}>
                              Source:{" "}
                              <TrackedSourceLink href={src.url} brandSlug={brand.slug} sourceId={src.id}>
                                {src.publisher} — {src.title}
                              </TrackedSourceLink>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </section>

            {/* Manufacturing & Trademarks: Full cards when populated, compact collapsible when sparse */}
            {(manufacturing.length > 0 || trademarks.length > 0) ? (
              <div style={{ display: "grid", gap: 24 }}>
                {manufacturing.length > 0 && (
                  <section
                    style={{
                      background: "#FFFFFF",
                      border: `1px solid ${ORIGIN_COLORS.border}`,
                      borderRadius: 18,
                      padding: 24,
                    }}
                  >
                    <h2 style={{ fontFamily: "var(--font-display), serif", fontSize: 22, margin: "0 0 8px" }}>
                      Where are {brand.name} products made?
                    </h2>
                    <p style={{ margin: "0 0 14px", fontSize: 13.5, color: ORIGIN_COLORS.t60 }}>
                      Manufacturing origin is recorded at the individual product line or batch level rather than assumed across an entire catalog.
                    </p>
                    <div style={{ display: "grid", gap: 10 }}>
                      {manufacturing.map((m) => {
                        const src = m.source_id ? evidenceMap.get(m.source_id) : null;
                        return (
                          <div
                            key={m.id}
                            style={{
                              background: ORIGIN_COLORS.card,
                              border: `1px solid ${ORIGIN_COLORS.border}`,
                              borderRadius: 12,
                              padding: "12px 16px",
                              display: "flex",
                              justifyContent: "space-between",
                              flexWrap: "wrap",
                              gap: 10,
                              fontSize: 14,
                            }}
                          >
                            <div>
                              <strong>{m.product_line_name || m.sku_or_batch_label || `Product Line #${m.product_line_id}`}</strong>
                              {m.sku_or_batch_label && m.product_line_name ? ` (${m.sku_or_batch_label})` : ""} —{" "}
                              <span>Manufactured in {formatCountryCode(m.country_code)}</span>
                              {m.factory_name ? ` · ${m.factory_name}` : ""}
                            </div>
                            <div style={{ fontSize: 12.5, color: ORIGIN_COLORS.t60 }}>
                              {src?.url ? (
                                <TrackedSourceLink href={src.url} brandSlug={brand.slug} sourceId={src.id}>
                                  {src.publisher}
                                </TrackedSourceLink>
                              ) : (
                                src?.publisher || ""
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </section>
                )}

                {trademarks.length > 0 && (
                  <section
                    style={{
                      background: "#FFFFFF",
                      border: `1px solid ${ORIGIN_COLORS.border}`,
                      borderRadius: 18,
                      padding: 24,
                    }}
                  >
                    <h2 style={{ fontFamily: "var(--font-display), serif", fontSize: 22, margin: "0 0 8px" }}>
                      Trademark registrations vs. brand origin
                    </h2>
                    <p style={{ margin: "0 0 14px", fontSize: 13.5, color: ORIGIN_COLORS.t60 }}>
                      Trademarks are territorial rights and do not by themselves prove where a brand was founded.
                    </p>
                    <div style={{ overflowX: "auto", borderRadius: 12, border: `1px solid ${ORIGIN_COLORS.border}` }}>
                      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, textAlign: "left" }}>
                        <thead>
                          <tr style={{ borderBottom: `1px solid ${ORIGIN_COLORS.border}`, background: ORIGIN_COLORS.card }}>
                            <th style={{ padding: "10px 12px" }}>Jurisdiction</th>
                            <th style={{ padding: "10px 12px" }}>Reg. No.</th>
                            <th style={{ padding: "10px 12px" }}>Applicant / Holder</th>
                            <th style={{ padding: "10px 12px" }}>Date</th>
                            <th style={{ padding: "10px 12px" }}>Status</th>
                            <th style={{ padding: "10px 12px" }}>Source</th>
                          </tr>
                        </thead>
                        <tbody>
                          {trademarks.map((tm) => {
                            const src = tm.source_id ? evidenceMap.get(tm.source_id) : null;
                            return (
                              <tr key={tm.id} style={{ borderBottom: `1px solid ${ORIGIN_COLORS.border}` }}>
                                <td style={{ padding: "10px 12px", fontWeight: 600 }}>{tm.jurisdiction}</td>
                                <td style={{ padding: "10px 12px", fontFamily: "var(--font-mono), monospace" }}>
                                  {tm.registration_no}
                                </td>
                                <td style={{ padding: "10px 12px" }}>
                                  {[tm.applicant_name, tm.holder_name && tm.holder_name !== tm.applicant_name ? `→ ${tm.holder_name}` : null]
                                    .filter(Boolean)
                                    .join(" ") || "—"}
                                </td>
                                <td style={{ padding: "10px 12px", fontFamily: "var(--font-mono), monospace" }}>
                                  {tm.filing_date || tm.registration_date || "—"}
                                </td>
                                <td style={{ padding: "10px 12px" }}>{tm.status || "—"}</td>
                                <td style={{ padding: "10px 12px" }}>
                                  {src?.url ? (
                                    <TrackedSourceLink href={src.url} brandSlug={brand.slug} sourceId={src.id}>
                                      {src.publisher}
                                    </TrackedSourceLink>
                                  ) : (
                                    src?.publisher || "—"
                                  )}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </section>
                )}
              </div>
            ) : null}

            {/* De-emphasized collapsed block when manufacturing or trademarks are empty */}
            {(manufacturing.length === 0 || trademarks.length === 0) && (
              <details
                style={{
                  background: ORIGIN_COLORS.card,
                  border: `1px solid ${ORIGIN_COLORS.border}`,
                  borderRadius: 14,
                  padding: "14px 18px",
                  fontSize: 13.5,
                  color: ORIGIN_COLORS.t60,
                }}
              >
                <summary style={{ cursor: "pointer", fontWeight: 600, color: ORIGIN_COLORS.t80 }}>
                  Additional records ({manufacturing.length === 0 ? "Manufacturing" : ""}
                  {manufacturing.length === 0 && trademarks.length === 0 ? " & " : ""}
                  {trademarks.length === 0 ? "Trademark filings" : ""} — pending verification)
                </summary>
                <div style={{ marginTop: 10, display: "grid", gap: 8, lineHeight: 1.55 }}>
                  {manufacturing.length === 0 && (
                    <p style={{ margin: 0 }}>
                      <strong>Manufacturing:</strong> No SKU-specific manufacturing disclosures are currently recorded for {brand.name}.
                    </p>
                  )}
                  {trademarks.length === 0 && (
                    <p style={{ margin: 0 }}>
                      <strong>Trademarks:</strong> No specific trademark registration records have been linked for {brand.name} yet.
                    </p>
                  )}
                </div>
              </details>
            )}

            {/* Explicit Separation: Brand Self-Statements vs Legacy Claims vs Public Corrections */}
            {(brandClaimsSelf.length > 0 || legacyClaims.length > 0 || changes.length > 0) && (
              <section
                style={{
                  background: "#FFFFFF",
                  border: `1px solid ${ORIGIN_COLORS.border}`,
                  borderRadius: 18,
                  padding: 24,
                  display: "grid",
                  gap: 14,
                }}
              >
                <h2 style={{ fontFamily: "var(--font-display), serif", fontSize: 22, margin: 0 }}>
                  Self-statements, historical claims & corrections
                </h2>

                {brandClaimsSelf.length > 0 && (
                  <div
                    style={{
                      background: ORIGIN_COLORS.card,
                      border: `1px solid ${ORIGIN_COLORS.border}`,
                      borderRadius: 12,
                      padding: 16,
                    }}
                  >
                    <div style={{ fontSize: 12.5, fontWeight: 700, marginBottom: 8, color: ORIGIN_COLORS.amberText }}>
                      Brand Self-Statements & Marketing Claims (distinct from verified facts)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: 18, display: "grid", gap: 8, fontSize: 13.5, color: ORIGIN_COLORS.t80 }}>
                      {brandClaimsSelf.map((c) => {
                        const src = c.source_id ? evidenceMap.get(c.source_id) : null;
                        return (
                          <li key={c.id}>
                            <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: 11.5, color: ORIGIN_COLORS.t60 }}>
                              [{c.claim_type} · {c.claimed_by}]
                            </span>{" "}
                            {c.claim_text}
                            {c.supersession_reason && (
                              <span style={{ fontSize: 12, color: ORIGIN_COLORS.disputeText }}>
                                {" "}
                                (Note: {c.supersession_reason})
                              </span>
                            )}
                            {src?.url && (
                              <>
                                {" "}
                                (
                                <TrackedSourceLink href={src.url} brandSlug={brand.slug} sourceId={src.id}>
                                  source
                                </TrackedSourceLink>
                                )
                              </>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}

                {legacyClaims.length > 0 && (
                  <details
                    style={{
                      background: ORIGIN_COLORS.card,
                      border: `1px solid ${ORIGIN_COLORS.border}`,
                      borderRadius: 12,
                      padding: "12px 16px",
                    }}
                  >
                    <summary style={{ cursor: "pointer", fontSize: 13, fontWeight: 600, color: ORIGIN_COLORS.t60 }}>
                      Historical Catalog Claims ({legacyClaims.length} pre-audit legacy metadata)
                    </summary>
                    <ul style={{ margin: "10px 0 0", paddingLeft: 18, display: "grid", gap: 6, fontSize: 13, color: ORIGIN_COLORS.t60 }}>
                      {legacyClaims.map((c) => (
                        <li key={c.id}>
                          {c.claim_text}
                          {c.supersession_reason ? ` — Superseded: ${c.supersession_reason}` : ""}
                        </li>
                      ))}
                    </ul>
                  </details>
                )}

                {changes.length > 0 && (
                  <div
                    style={{
                      background: ORIGIN_COLORS.card,
                      border: `1px solid ${ORIGIN_COLORS.border}`,
                      borderRadius: 12,
                      padding: 16,
                    }}
                  >
                    <div style={{ fontSize: 12.5, fontWeight: 700, marginBottom: 8, color: ORIGIN_COLORS.t80 }}>
                      Public Corrections Log
                    </div>
                    <ul style={{ margin: 0, paddingLeft: 18, display: "grid", gap: 8, fontSize: 13 }}>
                      {changes.map((chg) => (
                        <li key={chg.id}>
                          <strong>{new Date(chg.changed_at).toISOString().slice(0, 10)}</strong> ·{" "}
                          <code>{chg.field_key}</code>: {JSON.stringify(chg.old_value)} → {JSON.stringify(chg.new_value)} —{" "}
                          {chg.public_note || chg.reason}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>
            )}

            <section id="report-correction">
              <ReportCorrectionForm
                brandId={brand.id}
                brandSlug={brand.slug}
                brandName={brand.name}
              />
            </section>
          </div>

          {/* RIGHT SIDEBAR: Sticky Brand Origin Facts Dossier + Official Links + App CTA */}
          <aside className="lg:sticky lg:top-24" style={{ display: "grid", gap: 20 }}>
            <section
              aria-labelledby="origin-facts-heading"
              style={{
                background: "#FFFFFF",
                border: `1px solid ${ORIGIN_COLORS.border}`,
                borderRadius: 18,
                padding: 20,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  gap: 8,
                  marginBottom: 12,
                  paddingBottom: 10,
                  borderBottom: `1px solid ${ORIGIN_COLORS.border}`,
                }}
              >
                <h2
                  id="origin-facts-heading"
                  style={{ fontFamily: "var(--font-display), serif", fontSize: 20, margin: 0 }}
                >
                  Brand Origin Facts
                </h2>
                <Link
                  href="/diffr/brand-origin/methodology"
                  style={{ fontSize: 11.5, color: ORIGIN_COLORS.blue, textDecoration: "underline" }}
                >
                  Methodology
                </Link>
              </div>

              <dl style={{ margin: 0, display: "grid", gap: 0 }}>
                {factsRows.map((row) => (
                  <div
                    key={row.label}
                    style={{
                      padding: "11px 0",
                      borderBottom: `1px solid ${ORIGIN_COLORS.border}`,
                    }}
                  >
                    <dt style={{ fontWeight: 700, fontSize: 12, textTransform: "uppercase", letterSpacing: "0.03em", color: ORIGIN_COLORS.t60, marginBottom: 3 }}>
                      {row.label}
                    </dt>
                    <dd style={{ margin: 0, fontSize: 14, color: ORIGIN_COLORS.text }}>
                      <div>{row.value}</div>
                      <EvidenceDrawer
                        brandSlug={brand.slug}
                        sources={row.sources}
                        assertions={row.assertions}
                      />
                    </dd>
                  </div>
                ))}

                <div style={{ paddingTop: 12 }}>
                  <dt style={{ fontWeight: 700, fontSize: 12, textTransform: "uppercase", letterSpacing: "0.03em", color: ORIGIN_COLORS.t60, marginBottom: 4 }}>
                    Last reviewed
                  </dt>
                  <dd style={{ margin: 0, fontSize: 13, fontFamily: "var(--font-mono), monospace", color: ORIGIN_COLORS.t80 }}>
                    {audit?.reviewed_at
                      ? new Date(audit.reviewed_at).toISOString().slice(0, 10)
                      : "Not yet reviewed"}
                    {audit?.next_review_at
                      ? ` · Next: ${new Date(audit.next_review_at).toISOString().slice(0, 10)}`
                      : ""}
                  </dd>
                </div>
              </dl>
            </section>

            {/* Official Links & App CTA */}
            <section
              style={{
                background: "#FFFFFF",
                border: `1px solid ${ORIGIN_COLORS.border}`,
                borderRadius: 18,
                padding: 20,
                display: "grid",
                gap: 14,
              }}
            >
              <h2 style={{ fontFamily: "var(--font-display), serif", fontSize: 19, margin: 0 }}>
                Official links
              </h2>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap", fontSize: 13.5 }}>
                {brand.website_url?.startsWith("http") && (
                  <TrackedSourceLink href={brand.website_url} brandSlug={brand.slug}>
                    Official Website ({new URL(brand.website_url).hostname})
                  </TrackedSourceLink>
                )}
                {brand.ig_handle && (
                  <TrackedSourceLink
                    href={`https://www.instagram.com/${brand.ig_handle.replace(/^@/, "")}`}
                    brandSlug={brand.slug}
                  >
                    Instagram (@{brand.ig_handle.replace(/^@/, "")})
                  </TrackedSourceLink>
                )}
                {brand.x_handle && (
                  <TrackedSourceLink
                    href={`https://x.com/${brand.x_handle.replace(/^@/, "")}`}
                    brandSlug={brand.slug}
                  >
                    X (@{brand.x_handle.replace(/^@/, "")})
                  </TrackedSourceLink>
                )}
                {!brand.website_url?.startsWith("http") && !brand.ig_handle && !brand.x_handle && (
                  <span style={{ fontSize: 13, color: ORIGIN_COLORS.t60 }}>No official links attached yet.</span>
                )}
              </div>

              <div style={{ paddingTop: 10, borderTop: `1px solid ${ORIGIN_COLORS.border}` }}>
                <TrackedAppStoreOriginCta brandSlug={brand.slug} />
              </div>
            </section>
          </aside>
        </div>
      </div>
    </main>
  );
}
