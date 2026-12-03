import type { Metadata } from 'next'
import Link from 'next/link'
import { BLOG_SLUG_TO_PRESET } from '../blog/[slug]/page'
import { BLOG_SLUG_TO_START } from '../blog-slug-maps'
import { getPostBySlug } from '../blog/posts'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Curated Drops · Monthly Patch Notes — Diffr',
  description:
    'Monthly curated brand spotlights and starter-kit drops synced directly with the Diffr iOS Home screen — one specialist brand per slot.',
  alternates: { canonical: 'https://truake.com/diffr/curated' },
  openGraph: {
    title: 'Diffr Curated Drops · Monthly Patch Notes',
    description:
      'Monthly Brand Spotlight and Diffr Picks synced directly with the Diffr iPhone app Home screen.',
    url: 'https://truake.com/diffr/curated',
    images: [{ url: '/diffr-og.png', width: 1200, height: 630, alt: 'Diffr Curated Drops' }],
  },
}

interface PresetRow {
  id: number
  name: string
  description: string | null
  slot_count: number
  image_r2_key: string | null
}

// Mirrors HomeViewModel.spotlightPool in Diffr iOS (Home/HomeViewModel.swift).
const SPOTLIGHT_POOL = [
  { id: 1, name: 'Nike', country: 'USA', note: 'Athletic & running footwear icon' },
  { id: 6181, name: 'Fornasetti', country: 'Italy', note: 'Surrealist Milanese home objects' },
  { id: 36, name: 'Smeg', country: 'Italy', note: '1950s-inspired kitchen appliances' },
  { id: 162, name: 'Snow Peak', country: 'Japan', note: 'Titanium alpine & camp craft' },
  { id: 5388, name: 'Verdura', country: 'USA', note: 'Sculptural fine jewelry house' },
  { id: 105, name: 'Wüsthof', country: 'Germany', note: 'Solingen forged culinary blades' },
  { id: 5769, name: 'S.T. Dupont', country: 'France', note: 'Lacquer lighters & writing instruments' },
  { id: 3105, name: 'Mellerio', country: 'France', note: 'Historic Rue de la Paix jeweler' },
]

// Reverse lookup from preset_id -> blog slug & start slug
const PRESET_TO_BLOG = Object.fromEntries(
  Object.entries(BLOG_SLUG_TO_PRESET).map(([slug, id]) => [id, slug]),
)

async function fetchLiveAppHomePicks(): Promise<PresetRow[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY
  if (!url || !key) return []

  // Exact same filter used by Diffr iOS APIClient.fetchCuratedScenes(limit: 10, minSlotCount: 5)
  const qs = new URLSearchParams({
    select: 'id,name,description,slot_count,image_r2_key',
    is_active: 'eq.true',
    image_r2_key: 'not.is.null',
    slot_count: 'gte.5',
    id: 'lt.20000',
    order: 'slot_count.desc,id.asc',
    limit: '10',
  })
  try {
    const res = await fetch(`${url.replace(/\/$/, '')}/rest/v1/preset_scenarios?${qs.toString()}`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
      next: { revalidate: 3600 },
    })
    if (!res.ok) return []
    const rows = (await res.json()) as PresetRow[]
    return rows.filter((r) => ![115, 116, 117, 118, 119].includes(r.id))
  } catch {
    return []
  }
}

const FEATURED_DECEMBER_DROPS = [
  { presetId: 221, slug: 'pilot-aviation-edc-brand-guide', tag: 'EDC · 10 Slots' },
  { presetId: 222, slug: 'wimb-seoul-studio-charms-brand-guide', tag: 'WIMB · 10 Slots' },
  { presetId: 223, slug: 'styling-technical-gorpcore-brand-guide', tag: 'OOTD · 9 Slots' },
]

export default async function CuratedDropsPage() {
  const now = new Date()
  const monthIdx = now.getUTCMonth() + 1
  const year = now.getUTCFullYear()
  const patchVersion = `${year}.${String(monthIdx).padStart(2, '0')}`
  const monthName = now.toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' })
  const shortMonth = now.toLocaleDateString('en-US', { month: 'long', timeZone: 'UTC' })

  const start = (monthIdx * 3) % SPOTLIGHT_POOL.length
  const spotlightBrands = [0, 1, 2].map((i) => SPOTLIGHT_POOL[(start + i) % SPOTLIGHT_POOL.length])
  const appHomePicks = await fetchLiveAppHomePicks()

  return (
    <main style={{ maxWidth: 1080, margin: '0 auto', padding: '104px 24px 96px', color: '#2A2620' }}>
      <header style={{ borderBottom: '1px solid rgba(42,38,32,0.14)', paddingBottom: 28, marginBottom: 36 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
          <span
            style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              background: '#1B8BF5',
              color: '#FFFFFF',
              padding: '4px 10px',
              borderRadius: 100,
            }}
          >
            PATCH {patchVersion}
          </span>
          <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: 12, color: 'rgba(42,38,32,0.58)' }}>
            Synced with Diffr iOS Home
          </span>
        </div>

        <h1
          style={{
            fontFamily: "var(--font-display), 'IBM Plex Sans', sans-serif",
            fontSize: 'clamp(30px, 4.4vw, 46px)',
            fontWeight: 700,
            lineHeight: 1.12,
            letterSpacing: '-0.025em',
            margin: '0 0 12px',
          }}
        >
          Curated Drops · {monthName}
        </h1>
        <p style={{ fontSize: 16, lineHeight: 1.6, color: 'rgba(42,38,32,0.68)', maxWidth: 700, margin: 0 }}>
          Every month ships like a content patch: three rotating Brand Spotlights plus live starter-kit drops synced with the Diffr iPhone app Home feed.
        </p>
      </header>

      {/* Section 1: Brand Spotlight (Mirrors HomeViewModel spotlightPool) */}
      <section style={{ marginBottom: 52 }}>
        <div style={{ marginBottom: 18 }}>
          <p style={{ fontFamily: "var(--font-mono), monospace", fontSize: 11, fontWeight: 600, letterSpacing: '0.12em', color: '#1B8BF5', margin: '0 0 4px' }}>
            BRAND SPOTLIGHT
          </p>
          <h2 style={{ fontFamily: "var(--font-display), 'IBM Plex Sans', sans-serif", fontSize: 24, fontWeight: 700, letterSpacing: '-0.02em', margin: 0 }}>
            {shortMonth} Pick
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
          {spotlightBrands.map((b) => (
            <div
              key={b.id}
              style={{
                background: 'rgba(255,255,255,0.6)',
                border: '1px solid rgba(42,38,32,0.12)',
                borderRadius: 14,
                padding: '20px 22px',
              }}
            >
              <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: 11, color: 'rgba(42,38,32,0.52)', textTransform: 'uppercase' }}>
                {b.country}
              </span>
              <h3 style={{ fontFamily: "var(--font-display), 'IBM Plex Sans', sans-serif", fontSize: 20, fontWeight: 700, margin: '6px 0 6px' }}>
                {b.name}
              </h3>
              <p style={{ fontSize: 14, lineHeight: 1.5, color: 'rgba(42,38,32,0.7)', margin: 0 }}>
                {b.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: Patch Notes / New Scene Releases */}
      <section style={{ marginBottom: 52 }}>
        <div style={{ marginBottom: 18 }}>
          <p style={{ fontFamily: "var(--font-mono), monospace", fontSize: 11, fontWeight: 600, letterSpacing: '0.12em', color: '#F0522C', margin: '0 0 4px' }}>
            PATCH {patchVersion} · NEW SCENE RELEASES
          </p>
          <h2 style={{ fontFamily: "var(--font-display), 'IBM Plex Sans', sans-serif", fontSize: 24, fontWeight: 700, letterSpacing: '-0.02em', margin: 0 }}>
            Latest Editorial Kits
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
          {FEATURED_DECEMBER_DROPS.map((drop) => {
            const post = getPostBySlug(drop.slug)
            const startSlug = BLOG_SLUG_TO_START[drop.slug]
            return (
              <div
                key={drop.presetId}
                style={{
                  background: 'rgba(255,255,255,0.65)',
                  border: '1px solid rgba(42,38,32,0.14)',
                  borderRadius: 14,
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <a href={`/diffr/blog/${drop.slug}`} style={{ display: 'block', aspectRatio: '16 / 9', overflow: 'hidden', background: '#EDE8DF' }}>
                  <img
                    src={`/og-base/${drop.slug}.jpg`}
                    alt={post?.title ?? drop.slug}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </a>
                <div style={{ padding: '16px 18px 20px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: 11, color: '#1B8BF5', fontWeight: 600, marginBottom: 6 }}>
                    {drop.tag} · PRESET {drop.presetId}
                  </span>
                  <a href={`/diffr/blog/${drop.slug}`} style={{ textDecoration: 'none', color: '#2A2620' }}>
                    <h3 style={{ fontFamily: "var(--font-display), 'IBM Plex Sans', sans-serif", fontSize: 18, fontWeight: 700, lineHeight: 1.3, margin: '0 0 8px' }}>
                      {post?.title ?? drop.slug}
                    </h3>
                  </a>
                  <p style={{ fontSize: 13.5, lineHeight: 1.5, color: 'rgba(42,38,32,0.68)', margin: '0 0 14px', flex: 1 }}>
                    {post?.excerpt}
                  </p>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                    <a href={`/diffr/blog/${drop.slug}`} style={{ fontSize: 12, fontWeight: 700, color: '#1B8BF5', textDecoration: 'none' }}>
                      Read guide →
                    </a>
                    {startSlug && (
                      <Link href={`/diffr/start/${startSlug}`} style={{ fontSize: 12, fontWeight: 600, color: 'rgba(42,38,32,0.65)', textDecoration: 'none' }}>
                        Open kit
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Section 3: Live Diffr Picks (Mirrors APIClient.fetchCuratedScenes on iOS Home) */}
      {appHomePicks.length > 0 && (
        <section>
          <div style={{ marginBottom: 18 }}>
            <p style={{ fontFamily: "var(--font-mono), monospace", fontSize: 11, fontWeight: 600, letterSpacing: '0.12em', color: '#1A8F4C', margin: '0 0 4px' }}>
              DIFFR PICKS · LIVE APP HOME FEED
            </p>
            <h2 style={{ fontFamily: "var(--font-display), 'IBM Plex Sans', sans-serif", fontSize: 24, fontWeight: 700, letterSpacing: '-0.02em', margin: 0 }}>
              {monthName}
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {appHomePicks.map((scene) => {
              const blogSlug = PRESET_TO_BLOG[scene.id]
              const href = blogSlug ? `/diffr/blog/${blogSlug}` : `/diffr/start/${scene.id}`
              const cover = scene.image_r2_key ? `https://images.truake.com/${scene.image_r2_key}` : null
              return (
                <a
                  key={scene.id}
                  href={href}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    textDecoration: 'none',
                    color: '#2A2620',
                    background: 'rgba(255,255,255,0.55)',
                    border: '1px solid rgba(42,38,32,0.12)',
                    borderRadius: 12,
                    overflow: 'hidden',
                  }}
                >
                  {cover && (
                    <div style={{ aspectRatio: '16 / 9', overflow: 'hidden', background: '#EDE8DF' }}>
                      <img src={cover} alt={scene.name} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                    </div>
                  )}
                  <div style={{ padding: '14px 16px' }}>
                    <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: 11, color: 'rgba(42,38,32,0.5)' }}>
                      PRESET {scene.id} · {scene.slot_count} SLOTS
                    </span>
                    <h3 style={{ fontFamily: "var(--font-display), 'IBM Plex Sans', sans-serif", fontSize: 16, fontWeight: 700, margin: '4px 0 0', lineHeight: 1.3 }}>
                      {scene.name}
                    </h3>
                  </div>
                </a>
              )
            })}
          </div>
        </section>
      )}
    </main>
  )
}
