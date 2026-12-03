import type { Metadata } from 'next'
import Link from 'next/link'
import { SCENE_SERIES_CATEGORIES } from '../blog/scene-series-config'
import { getAllPosts } from '../blog/posts'
import { OG_BASE_SLUGS } from '../blog/og-base'
import { BLOG_SLUG_TO_START } from '../blog-slug-maps'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Brand Curated · Monthly Top 3 & Product Archive — Diffr',
  description:
    'Monthly Brand Curated report: the Top 3 most-adopted brands across a full natural month of Diffr Scene Blogs, paired with a brand-by-brand product showcase.',
  alternates: { canonical: 'https://truake.com/diffr/curated' },
  openGraph: {
    title: 'Diffr Brand Curated · Monthly Top 3 & Product Archive',
    description:
      'Top 3 most-adopted brands and full brand-by-brand product catalog from our latest completed month of Scene Blogs.',
    url: 'https://truake.com/diffr/curated',
    images: [{ url: '/diffr-og.png', width: 1200, height: 630, alt: 'Diffr Brand Curated' }],
  },
}

interface PresetRow {
  id: number
  name: string
  image_r2_key: string | null
  slot_brand_ids: (number | null)[] | null
  slot_product_line_ids: (number | null)[] | null
}

interface BrandRow {
  id: number
  name: string
  country: string | null
  supabase_logo_url: string | null
  logo_url: string | null
}

interface ProductLineRow {
  id: number
  brand_id: number
  product_line: string
  image_r2_key: string | null
}

interface SceneMeta {
  presetId: number
  slug: string
  title: string
  categoryLabel: string
  coverSrc: string
  date: string
}

async function sbFetch<T>(path: string): Promise<T[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY
  if (!url || !key) return []
  try {
    const res = await fetch(`${url.replace(/\/$/, '')}/rest/v1/${path}`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
      next: { revalidate: 3600 },
    })
    if (!res.ok) return []
    return (await res.json()) as T[]
  } catch {
    return []
  }
}

/**
 * Compute the latest completed natural month (YYYY-MM) that has Scene Blogs.
 * E.g. on 2026-12-03, December is still in progress, so we report 2026-11.
 */
function getCompletedMonthInfo(): { ym: string; label: string; patch: string } {
  const now = new Date()
  const prev = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1, 1))
  const ym = `${prev.getUTCFullYear()}-${String(prev.getUTCMonth() + 1).padStart(2, '0')}`
  const label = prev.toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' })
  const patch = `${prev.getUTCFullYear()}.${String(prev.getUTCMonth() + 1).padStart(2, '0')}`
  return { ym, label, patch }
}

function chunk<T>(arr: T[], size: number): T[][] {
  const out: T[][] = []
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size))
  return out
}

export default async function CuratedDropsPage() {
  const { ym, label: monthLabel, patch } = getCompletedMonthInfo()
  const postsBySlug = new Map(getAllPosts().map((p) => [p.slug, p]))

  // 1. Collect all Scene Blogs published in the completed natural month
  const monthScenes: SceneMeta[] = []
  for (const cat of SCENE_SERIES_CATEGORIES) {
    for (const s of cat.scenes) {
      if (!s.preset) continue
      const post = postsBySlug.get(s.slug)
      if (!post || !post.date.startsWith(ym)) continue
      const coverSrc = OG_BASE_SLUGS.has(s.slug)
        ? `/og-base/${s.slug}.jpg`
        : `/diffr/blog/share/${s.slug}.jpg`
      monthScenes.push({
        presetId: s.preset,
        slug: s.slug,
        title: s.title,
        categoryLabel: cat.id.toUpperCase(),
        coverSrc,
        date: post.date,
      })
    }
  }
  monthScenes.sort((a, b) => b.presetId - a.presetId)

  const sceneByPreset = new Map(monthScenes.map((s) => [s.presetId, s]))
  const presetIds = monthScenes.map((s) => s.presetId)

  // 2. Fetch preset_scenarios for those Scene Blogs
  const presets = presetIds.length
    ? await sbFetch<PresetRow>(
        `preset_scenarios?id=in.(${presetIds.join(',')})&select=id,name,image_r2_key,slot_brand_ids,slot_product_line_ids`,
      )
    : []

  // Aggregate brand -> { count, scenes[], productLineIds[] }
  const brandAgg = new Map<
    number,
    { count: number; sceneIds: number[]; plItems: { presetId: number; plId: number }[] }
  >()
  const allPlIds = new Set<number>()

  // Process newest presets first so rows naturally sort by recency after count
  const sortedPresets = [...presets].sort((a, b) => b.id - a.id)
  for (const p of sortedPresets) {
    const bids = p.slot_brand_ids ?? []
    const pids = p.slot_product_line_ids ?? []
    bids.forEach((bid, idx) => {
      if (!bid) return
      const entry = brandAgg.get(bid) ?? { count: 0, sceneIds: [], plItems: [] }
      entry.count += 1
      if (!entry.sceneIds.includes(p.id)) entry.sceneIds.push(p.id)
      const plId = pids[idx]
      if (plId) {
        entry.plItems.push({ presetId: p.id, plId })
        allPlIds.add(plId)
      }
      brandAgg.set(bid, entry)
    })
  }

  // 3. Batch-fetch brands & product_lines from Supabase
  const allBrandIds = Array.from(brandAgg.keys())
  const brandRows = (
    await Promise.all(
      chunk(allBrandIds, 60).map((ids) =>
        sbFetch<BrandRow>(
          `brands?id=in.(${ids.join(',')})&select=id,name,country,supabase_logo_url,logo_url`,
        ),
      ),
    )
  ).flat()
  const brandMap = new Map(brandRows.map((b) => [b.id, b]))

  const plRows = (
    await Promise.all(
      chunk(Array.from(allPlIds), 60).map((ids) =>
        sbFetch<ProductLineRow>(
          `product_lines?id=in.(${ids.join(',')})&select=id,brand_id,product_line,image_r2_key`,
        ),
      ),
    )
  ).flat()
  const plMap = new Map(plRows.map((pl) => [pl.id, pl]))

  // 4. Rank brands: adoption count desc, then has logo, then latest preset desc
  const rankedBrands = allBrandIds
    .map((bid) => {
      const agg = brandAgg.get(bid)!
      const brand = brandMap.get(bid)
      const logo = brand?.supabase_logo_url || brand?.logo_url || null
      return {
        brandId: bid,
        name: brand?.name ?? `Brand #${bid}`,
        country: brand?.country ?? null,
        logoUrl: logo,
        count: agg.count,
        scenes: agg.sceneIds.map((id) => sceneByPreset.get(id)).filter((x): x is SceneMeta => Boolean(x)),
        products: agg.plItems
          .map(({ presetId, plId }) => {
            const pl = plMap.get(plId)
            const scene = sceneByPreset.get(presetId)
            if (!pl || !scene) return null
            return {
              plId,
              name: pl.product_line,
              imageUrl: pl.image_r2_key ? `https://images.truake.com/${pl.image_r2_key}` : null,
              scene,
            }
          })
          .filter((x): x is NonNullable<typeof x> => Boolean(x)),
      }
    })
    .sort((a, b) => {
      if (b.count !== a.count) return b.count - a.count
      const aHasLogo = a.logoUrl ? 1 : 0
      const bHasLogo = b.logoUrl ? 1 : 0
      if (bHasLogo !== aHasLogo) return bHasLogo - aHasLogo
      return (b.scenes[0]?.presetId ?? 0) - (a.scenes[0]?.presetId ?? 0)
    })

  const top3Brands = rankedBrands.slice(0, 3)

  return (
    <main style={{ maxWidth: 1120, margin: '0 auto', padding: '104px 20px 96px', color: '#2A2620' }}>
      {/* Header */}
      <header style={{ borderBottom: '1px solid rgba(42,38,32,0.14)', paddingBottom: 28, marginBottom: 40 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 12 }}>
          <span
            style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              background: '#1B8BF5',
              color: '#FFFFFF',
              padding: '4px 11px',
              borderRadius: 100,
            }}
          >
            CURATED REPORT · {patch}
          </span>
          <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: 12, color: 'rgba(42,38,32,0.58)' }}>
            {monthScenes.length} Scene Blogs · {rankedBrands.length} Distinct Makers
          </span>
        </div>

        <h1
          style={{
            fontFamily: "var(--font-display), 'IBM Plex Sans', sans-serif",
            fontSize: 'clamp(28px, 4.4vw, 44px)',
            fontWeight: 700,
            lineHeight: 1.12,
            letterSpacing: '-0.025em',
            margin: '0 0 12px',
          }}
        >
          Brand Curated · {monthLabel}
        </h1>
        <p style={{ fontSize: 16, lineHeight: 1.6, color: 'rgba(42,38,32,0.68)', maxWidth: 740, margin: 0 }}>
          Monthly brand audit of every completed calendar month&apos;s Scene Blogs—ranking the Top 3 most-adopted brands alongside a complete brand-by-brand product shelf.
        </p>
      </header>

      {/* 1. Top 3 Most-Adopted Brands Showcase Frames */}
      <section style={{ marginBottom: 60 }}>
        <div style={{ marginBottom: 20 }}>
          <p style={{ fontFamily: "var(--font-mono), monospace", fontSize: 11, fontWeight: 600, letterSpacing: '0.12em', color: '#1B8BF5', margin: '0 0 4px' }}>
            TOP 3 BRANDS OF {monthLabel.toUpperCase()}
          </p>
          <h2 style={{ fontFamily: "var(--font-display), 'IBM Plex Sans', sans-serif", fontSize: 24, fontWeight: 700, letterSpacing: '-0.02em', margin: 0 }}>
            Most Adopted in Scene Slots
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {top3Brands.map((b, idx) => (
            <div
              key={b.brandId}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                background: 'rgba(255,255,255,0.72)',
                border: '1px solid rgba(42,38,32,0.14)',
                borderRadius: 16,
                overflow: 'hidden',
              }}
            >
              {/* Left Window Frame: Brand Logo + Meta */}
              <div
                style={{
                  padding: '24px 26px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 20,
                  borderBottom: '1px solid rgba(42,38,32,0.08)',
                  background: '#FFFFFF',
                }}
              >
                <div
                  style={{
                    width: 88,
                    height: 88,
                    borderRadius: 14,
                    border: '1px solid rgba(42,38,32,0.10)',
                    background: '#FAF7F2',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: 12,
                    flexShrink: 0,
                  }}
                >
                  {b.logoUrl ? (
                    <img
                      src={b.logoUrl}
                      alt={b.name}
                      style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                    />
                  ) : (
                    <span style={{ fontFamily: "var(--font-display), sans-serif", fontSize: 24, fontWeight: 700, color: '#2A2620' }}>
                      {b.name.slice(0, 2).toUpperCase()}
                    </span>
                  )}
                </div>

                <div style={{ minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                    <span
                      style={{
                        fontFamily: "var(--font-mono), monospace",
                        fontSize: 11,
                        fontWeight: 700,
                        color: '#1B8BF5',
                        background: 'rgba(27,139,245,0.10)',
                        padding: '2px 8px',
                        borderRadius: 100,
                      }}
                    >
                      #{idx + 1} · {b.count} SLOTS
                    </span>
                    {b.country && (
                      <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: 11, color: 'rgba(42,38,32,0.52)' }}>
                        {b.country}
                      </span>
                    )}
                  </div>
                  <h3 style={{ fontFamily: "var(--font-display), 'IBM Plex Sans', sans-serif", fontSize: 22, fontWeight: 700, margin: '0 0 6px' }}>
                    {b.name}
                  </h3>
                  <p style={{ fontSize: 13, color: 'rgba(42,38,32,0.62)', margin: 0 }}>
                    Featured across {b.scenes.length} {monthLabel} Scene {b.scenes.length === 1 ? 'Blog' : 'Blogs'}
                  </p>
                </div>
              </div>

              {/* Right Window Frame: Featured Scene Blog Covers */}
              <div
                style={{
                  padding: '18px 20px',
                  display: 'grid',
                  gridTemplateColumns: `repeat(${Math.min(2, Math.max(1, b.scenes.length))}, minmax(0, 1fr))`,
                  gap: 14,
                  alignItems: 'center',
                }}
              >
                {b.scenes.map((scene) => (
                  <a
                    key={scene.presetId}
                    href={`/diffr/blog/${scene.slug}`}
                    style={{
                      display: 'block',
                      textDecoration: 'none',
                      color: '#2A2620',
                      background: '#FAF7F2',
                      border: '1px solid rgba(42,38,32,0.10)',
                      borderRadius: 10,
                      overflow: 'hidden',
                    }}
                  >
                    <div style={{ aspectRatio: '16 / 9', overflow: 'hidden', background: '#EDE8DF' }}>
                      <img
                        src={scene.coverSrc}
                        alt={scene.title}
                        loading="lazy"
                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                      />
                    </div>
                    <div style={{ padding: '10px 12px' }}>
                      <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: 10, color: '#1B8BF5', fontWeight: 600 }}>
                        {scene.categoryLabel} · PRESET {scene.presetId}
                      </span>
                      <div style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.3, marginTop: 3 }}>
                        {scene.title}
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Brand-by-Brand Product Shelf (One Brand Per Row) */}
      <section>
        <div style={{ marginBottom: 20 }}>
          <p style={{ fontFamily: "var(--font-mono), monospace", fontSize: 11, fontWeight: 600, letterSpacing: '0.12em', color: '#F0522C', margin: '0 0 4px' }}>
            BRAND &amp; PRODUCT INDEX · {rankedBrands.length} MAKERS
          </p>
          <h2 style={{ fontFamily: "var(--font-display), 'IBM Plex Sans', sans-serif", fontSize: 24, fontWeight: 700, letterSpacing: '-0.02em', margin: 0 }}>
            Every Curated Brand &amp; Product Pick
          </h2>
        </div>

        <div
          style={{
            borderTop: '1px solid rgba(42,38,32,0.14)',
            background: 'rgba(255,255,255,0.55)',
            borderRadius: '0 0 14px 14px',
          }}
        >
          {rankedBrands.map((b) => (
            <div
              key={b.brandId}
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(210px, 260px) 1fr',
                gap: 20,
                padding: '18px 20px',
                borderBottom: '1px solid rgba(42,38,32,0.10)',
                alignItems: 'center',
              }}
              className="max-sm:!grid-cols-1 max-sm:!gap-3"
            >
              {/* Brand Column */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 10,
                    background: '#FFFFFF',
                    border: '1px solid rgba(42,38,32,0.10)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: 6,
                    flexShrink: 0,
                  }}
                >
                  {b.logoUrl ? (
                    <img
                      src={b.logoUrl}
                      alt={b.name}
                      loading="lazy"
                      style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                    />
                  ) : (
                    <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: 12, fontWeight: 700, color: 'rgba(42,38,32,0.65)' }}>
                      {b.name.slice(0, 2).toUpperCase()}
                    </span>
                  )}
                </div>

                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 15, fontWeight: 700, color: '#2A2620', lineHeight: 1.25 }}>
                    {b.name}
                  </div>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 4 }}>
                    {b.country && (
                      <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: 10.5, color: 'rgba(42,38,32,0.52)' }}>
                        {b.country}
                      </span>
                    )}
                    {b.scenes.map((sc) => (
                      <a
                        key={sc.presetId}
                        href={`/diffr/blog/${sc.slug}`}
                        style={{
                          fontFamily: "var(--font-mono), monospace",
                          fontSize: 10.5,
                          color: '#1B8BF5',
                          textDecoration: 'none',
                        }}
                      >
                        #{sc.presetId}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Product Shelf Column */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                {b.products.map((prod) => {
                  const startSlug = BLOG_SLUG_TO_START[prod.scene.slug]
                  const href = startSlug ? `/diffr/start/${startSlug}` : `/diffr/blog/${prod.scene.slug}`
                  return (
                    <Link
                      key={`${prod.plId}-${prod.scene.presetId}`}
                      href={href}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        background: '#FFFFFF',
                        border: '1px solid rgba(42,38,32,0.10)',
                        borderRadius: 10,
                        padding: '8px 12px 8px 8px',
                        textDecoration: 'none',
                        color: '#2A2620',
                        maxWidth: 340,
                      }}
                    >
                      <div
                        style={{
                          width: 48,
                          height: 48,
                          borderRadius: 8,
                          background: '#FFFFFF',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          overflow: 'hidden',
                          flexShrink: 0,
                        }}
                      >
                        {prod.imageUrl ? (
                          <img
                            src={prod.imageUrl}
                            alt={prod.name}
                            loading="lazy"
                            style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                          />
                        ) : (
                          <span style={{ fontSize: 10, color: 'rgba(42,38,32,0.4)' }}>SKU</span>
                        )}
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.3 }}>
                          {prod.name}
                        </div>
                        <div style={{ fontFamily: "var(--font-mono), monospace", fontSize: 10.5, color: 'rgba(42,38,32,0.52)', marginTop: 2 }}>
                          {prod.scene.categoryLabel} · {prod.scene.title}
                        </div>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
