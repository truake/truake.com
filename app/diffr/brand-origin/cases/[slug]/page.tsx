import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { marked } from "marked";
import {
  formatSourceTypeLabel,
  getPublishedCaseBySlug,
  isBrandOriginWatchEnabled,
} from "../../lib";
import { ORIGIN_COLORS, ReportCorrectionForm, TrackedSourceLink } from "../../components";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  if (!isBrandOriginWatchEnabled()) return { title: "Not Found | Diffr" };
  const { slug } = await params;
  const data = await getPublishedCaseBySlug(slug);
  if (!data) return { title: "Case Report Not Found | Diffr" };

  const canonical = `https://truake.com/diffr/brand-origin/cases/${data.caseItem.slug}`;
  const title = `${data.caseItem.title} | Diffr Brand Origin Watch`;
  const description = data.caseItem.summary;

  return {
    title,
    description,
    alternates: { canonical },
    robots: { index: isBrandOriginWatchEnabled(), follow: true },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "article",
      publishedTime: data.caseItem.published_at ?? undefined,
      modifiedTime: data.caseItem.updated_at,
    },
  };
}

export default async function BrandOriginCasePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  if (!isBrandOriginWatchEnabled()) notFound();
  const { slug } = await params;
  const data = await getPublishedCaseBySlug(slug);
  if (!data) notFound();

  const { caseItem, citations, relatedBrands } = data;
  const canonical = `https://truake.com/diffr/brand-origin/cases/${caseItem.slug}`;
  const bodyHtml = await marked.parse(caseItem.body_markdown);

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
          {
            "@type": "ListItem",
            position: 3,
            name: "Origin Watch",
            item: "https://truake.com/diffr/brand-origin/watch",
          },
          { "@type": "ListItem", position: 4, name: caseItem.title, item: canonical },
        ],
      },
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: caseItem.title,
        description: caseItem.summary,
      },
      {
        "@type": "Article",
        "@id": `${canonical}#article`,
        headline: caseItem.title,
        description: caseItem.summary,
        mainEntityOfPage: { "@id": `${canonical}#webpage` },
        author: {
          "@type": "Organization",
          name: caseItem.author_name,
          url: "https://truake.com/diffr/brand-origin/methodology",
        },
        publisher: {
          "@type": "Organization",
          name: "Diffr",
          url: "https://truake.com/diffr",
        },
        ...(caseItem.published_at ? { datePublished: caseItem.published_at } : {}),
        dateModified: caseItem.updated_at,
        ...(citations.length > 0
          ? {
              citation: citations.map((c) => ({
                "@type": "CreativeWork",
                name: c.title,
                publisher: c.publisher,
                ...(c.url ? { url: c.url } : {}),
                ...(c.published_at ? { datePublished: c.published_at } : {}),
              })),
            }
          : {}),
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

      <article style={{ maxWidth: 860, margin: "0 auto", padding: "0 24px" }}>
        <nav aria-label="Breadcrumb" style={{ fontSize: 13, color: ORIGIN_COLORS.t60, marginBottom: 20 }}>
          <Link href="/diffr" style={{ color: ORIGIN_COLORS.t60, textDecoration: "none" }}>
            Diffr
          </Link>
          <span style={{ margin: "0 8px" }}>/</span>
          <Link href="/diffr/brand-origin" style={{ color: ORIGIN_COLORS.t60, textDecoration: "none" }}>
            Brand Origin
          </Link>
          <span style={{ margin: "0 8px" }}>/</span>
          <Link href="/diffr/brand-origin/watch" style={{ color: ORIGIN_COLORS.t60, textDecoration: "none" }}>
            Watch
          </Link>
          <span style={{ margin: "0 8px" }}>/</span>
          <span style={{ color: ORIGIN_COLORS.text, fontWeight: 600 }}>{caseItem.title}</span>
        </nav>

        <header style={{ marginBottom: 32 }}>
          <div
            style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: 12,
              color: ORIGIN_COLORS.blue,
              textTransform: "uppercase",
              marginBottom: 8,
            }}
          >
            Brand Origin Case Study · {caseItem.author_name}
          </div>
          <h1
            style={{
              fontFamily: "var(--font-display), serif",
              fontSize: "clamp(28px, 4.5vw, 42px)",
              lineHeight: 1.15,
              margin: "0 0 12px",
            }}
          >
            {caseItem.title}
          </h1>
          {caseItem.subtitle && (
            <p style={{ fontSize: 18, color: ORIGIN_COLORS.t80, margin: "0 0 12px" }}>{caseItem.subtitle}</p>
          )}
          <div style={{ fontSize: 13, fontFamily: "var(--font-mono), monospace", color: ORIGIN_COLORS.t60 }}>
            {caseItem.published_at && <>Published {new Date(caseItem.published_at).toISOString().slice(0, 10)} · </>}
            Last updated {new Date(caseItem.updated_at).toISOString().slice(0, 10)}
          </div>
        </header>

        {relatedBrands.length > 0 && (
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 28 }}>
            {relatedBrands.map((b) => (
              <Link
                key={b.id}
                href={`/diffr/brands/${b.slug}`}
                style={{
                  padding: "6px 14px",
                  borderRadius: 999,
                  background: ORIGIN_COLORS.card,
                  border: `1px solid ${ORIGIN_COLORS.border}`,
                  fontSize: 13,
                  fontWeight: 600,
                  color: ORIGIN_COLORS.text,
                  textDecoration: "none",
                }}
              >
                Brand Dossier: {b.name} →
              </Link>
            ))}
          </div>
        )}

        <div
          style={{
            background: "#FFFFFF",
            border: `1px solid ${ORIGIN_COLORS.border}`,
            borderRadius: 18,
            padding: "28px 32px",
            fontSize: 16,
            lineHeight: 1.72,
            color: ORIGIN_COLORS.t80,
            marginBottom: 36,
          }}
          dangerouslySetInnerHTML={{ __html: bodyHtml }}
        />

        {citations.length > 0 && (
          <section
            style={{
              background: ORIGIN_COLORS.card,
              border: `1px solid ${ORIGIN_COLORS.border}`,
              borderRadius: 16,
              padding: 24,
              marginBottom: 36,
            }}
          >
            <h2 style={{ fontFamily: "var(--font-display), serif", fontSize: 22, margin: "0 0 14px" }}>
              Primary Sources & Citations
            </h2>
            <ol style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 12, fontSize: 14 }}>
              {citations.map((src) => (
                <li key={src.id} style={{ lineHeight: 1.55 }}>
                  <div>
                    <strong>{src.publisher}</strong> —{" "}
                    {src.url ? (
                      <TrackedSourceLink href={src.url} sourceId={src.id}>
                        {src.title}
                      </TrackedSourceLink>
                    ) : (
                      <span>{src.title}</span>
                    )}
                  </div>
                  <div style={{ fontSize: 12, fontFamily: "var(--font-mono), monospace", color: ORIGIN_COLORS.t60 }}>
                    {formatSourceTypeLabel(src.source_type)}
                    {src.published_at ? ` · Published ${src.published_at}` : ""}
                    {` · Accessed ${new Date(src.accessed_at).toISOString().slice(0, 10)}`}
                  </div>
                  {src.excerpt_short && (
                    <blockquote
                      style={{
                        margin: "6px 0 0",
                        paddingLeft: 12,
                        borderLeft: `2px solid ${ORIGIN_COLORS.border}`,
                        color: ORIGIN_COLORS.t80,
                        fontSize: 13,
                      }}
                    >
                      {src.excerpt_short}
                    </blockquote>
                  )}
                </li>
              ))}
            </ol>
          </section>
        )}

        <ReportCorrectionForm brandSlug={caseItem.slug} />
      </article>
    </main>
  );
}
