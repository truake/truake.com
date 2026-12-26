// Per-post OG / scene base images — realistic commercial-photography backdrops
// for the layered share card (and reusable as the app scene cover).
//
// Workflow: a base image is generated from a per-post prompt, saved to
// public/og-base/<slug>.jpg, and the slug added here. The blog OG route then
// composites it as the bottom layer (slot tiles + title + badge on top), and
// generateMetadata points the post's og:image at the dynamic route.
//
// A slug with a base image gets a themed share card even if it has NO preset
// kit (e.g. the brand-decode posts) — base photo + title + badge, no tiles.

import { existsSync } from 'fs'
import { join } from 'path'

export const OG_BASE_SLUGS = new Set<string>([
  // add a slug here once public/og-base/<slug>.jpg exists
  'nike-lines-explained',
  'lululemon-lines-explained',
  'adidas-lines-explained',
  'gap-inc-lines-explained',
  'uniqlo-lines-explained',
  'apple-ecosystem-lines-explained',
  'patagonia-lines-explained',
  'gardening-starter-kit-brand-guide',
  'new-puppy-essentials-brand-guide',
  // slot-affiliate brand guides (Img_OG batch, 2026-07-08)
  'bike-commuting-gear-brand-guide',
  'running-gear-brand-guide',
  'home-gym-brand-guide',
  'home-coffee-brand-guide',
  'home-office-brand-guide',
  'steak-dinner-brand-guide',
  'hiking-gear-brand-guide',
  'yoga-gear-brand-guide',
  'pc-gaming-gear-brand-guide',
  'backpacking-gear-brand-guide',
  'skincare-brand-guide',
  'makeup-brand-guide',
  'casual-wardrobe-brand-guide',
  'work-wardrobe-brand-guide',
  'winter-layering-brand-guide',
  'camping-gear-brand-guide',
  // Behind the Build — hero venues (2026-07-26)
  'behind-the-build-burj-khalifa',
  'behind-the-build-sofi-stadium',
  'behind-the-build-jewel-changi-airport',
  'behind-the-build-petronas-twin-towers',
  'behind-the-build-wembley-stadium',
  'luxury-investment-brand-guide',
  'quiet-luxury-edc-brand-guide',
  'travel-essentials-brand-guide',
  'poolside-essentials-brand-guide',
  'daily-essentials-brand-guide',
  'creative-desk-edc-brand-guide',
  'girl-essentials-brand-guide',
  'whats-in-my-bag-brand-guide',
  'on-your-feet-all-day-work-brand-guide',
  'just-bring-the-essentials-brand-guide',
  'some-mens-essentials-brand-guide',
  'mens-travel-essentials-brand-guide',
  'never-overpack-again-brand-guide',
  'tech-travel-edc-brand-guide',
  'luxury-travel-tech-desk-brand-guide',
  'pack-my-hermes-backpack-brand-guide',
  'do-not-disturb-brand-guide',
  'gray-edc-knoll-brand-guide',
  'oak-floor-travel-kit-brand-guide',
  'tiny-essentials-brand-guide',
  'xpac-monochrome-sling-edc-brand-guide',
  'dark-valet-tray-edc-brand-guide',
  'mini-but-mighty-edc-brand-guide',
  'tech-grooming-tray-brand-guide',
  'mini-edc-sling-brand-guide',
  'charcoal-travel-tech-edc-brand-guide',
  'evergreen-edc-brand-guide',
  'wimb-munchi-brand-guide',
  'styling-summer-linen-brand-guide',
  'japanese-craft-edc-brand-guide',
  'wimb-chubby-bag-brand-guide',
  'styling-navy-trousers-brand-guide',
  'unusual-edc-brand-guide',
  'wimb-speedy-brand-guide',
  'styling-day-date-brand-guide',
  'under-100-edc-brand-guide',
  'wimb-parisa-wang-brand-guide',
  'styling-green-pants-brand-guide',
  'blackout-titanium-edc-brand-guide',
  'wimb-rachel-zoe-brand-guide',
  'styling-navy-uniform-brand-guide',
  'best-new-edc-2026-brand-guide',
  'wimb-straw-tote-brand-guide',
  'styling-tabby-boots-brand-guide',
  'budget-edc-under-30-brand-guide',
  'wimb-teddy-blake-brand-guide',
  'styling-overcoat-brand-guide',
  'micro-edc-brand-guide',
  'wimb-dark-brown-satchel-brand-guide',
  'styling-brown-leather-jacket-brand-guide',
  'garage-on-your-feet-brand-guide',
  'hivis-orange-edc-brand-guide',
  'wimb-antique-craft-brand-guide',
  'styling-airport-carryon-brand-guide',
  'lifetime-edc-brand-guide',
  'wimb-nanette-lepore-brand-guide',
  'styling-trench-coat-brand-guide',
  'styling-puma-speedcat-brand-guide',
  'wimb-celine-triomphe-brand-guide',
  'tough-travel-edc-brand-guide',
  'tech-essentials-edc-brand-guide',
  'wimb-coach-gray-satchel-brand-guide',
  'styling-off-white-denim-brand-guide',
  'urban-commuter-edc-brand-guide',
  'wimb-marc-jacobs-tote-brand-guide',
  'styling-suede-jacket-brand-guide',
  'minimalist-titanium-edc-brand-guide',
  'wimb-longchamp-le-pliage-brand-guide',
  'styling-barbour-jacket-brand-guide',
  'styling-nordic-knitwear-brand-guide',
  'wimb-parisian-cafe-brand-guide',
  'alpine-winter-edc-brand-guide',
  'on-vs-hoka-brand-guide',
  'salomon-lines-explained',
  'arcteryx-vs-patagonia-brand-guide',
  'new-balance-lines-explained',
  'urban-architect-edc-brand-guide',
  'wimb-rainy-london-commute-brand-guide',
  'styling-ivy-prep-autumn-brand-guide',
  'classic-christmas-decor-ideas',
  'kids-art-craft-studio-brand-guide',
  'maritime-harbor-edc-brand-guide',
  'wimb-milan-espresso-brand-guide',
  'styling-tokyo-sartorial-brand-guide',
  'diptyque-vs-jo-malone-brand-guide',
  'canada-goose-vs-mackage-brand-guide',
  'hoka-clifton-vs-bondi-brand-guide',
  'le-labo-santal-33-vs-another-13-brand-guide',
  '54321-packing-method-brand-guide',
  // Aritzia / athleisure rescue pages (2026-09-15)
  'wilfred-brand-guide',
  'athleta-vs-lululemon-brand-guide',
  'babaton-brand-guide',
  // High-ROI SEO Brand Guides (2026-11)
  'patagonia-r1-vs-r2-brand-guide',
  'arcteryx-lines-explained',
  'vuori-vs-lululemon-brand-guide',
  'who-owns-free-people-brand-guide',
  'who-owns-alo-yoga-brand-guide',
  'who-owns-skims-brand-guide',
  'alo-yoga-vs-lululemon-brand-guide',
  'barbour-bedale-vs-beaufort-brand-guide',
  'canada-goose-vs-moncler-brand-guide',
  'yeti-vs-stanley-brand-guide',
  'patagonia-nano-puff-vs-down-sweater-brand-guide',
  'lululemon-align-vs-wunder-train-brand-guide',
  'tumi-vs-briggs-and-riley-brand-guide',
  'vuori-vs-alo-brand-guide',
  'aesop-vs-le-labo-brand-guide',
  'rimowa-vs-away-brand-guide',
  // Daily Scene Series (2026-11-30)
  'pilot-aviation-edc-brand-guide',
  'wimb-seoul-studio-charms-brand-guide',
  'styling-technical-gorpcore-brand-guide',
  'high-speed-railway-modeling-1-160-brand-guide',
  'community-pocket-dump-edc-brand-guide',
  'wimb-daikanyama-charms-brand-guide',
  'styling-balun-streetwear-brand-guide',
  'restocking-family-pantry-snacks-brand-guide',
  'empties-december-skincare-brand-guide',
  'alpine-heritage-field-edc-brand-guide',
  'wimb-morning-cafe-analog-brand-guide',
  'styling-corduroy-merino-winter-brand-guide',
  'restocking-pantry-hydration-brand-guide',
  'empties-year-end-skincare-brand-guide',
  'mechanical-field-aluminum-edc-brand-guide',
  'wimb-camel-tote-street-photo-brand-guide',
  'styling-waxed-olive-cordovan-ootd-brand-guide',
  'adult-desk-fidget-toys-model-kits-brand-guide',
])

export function ogBaseUrl(slug: string): string | null {
  if (!OG_BASE_SLUGS.has(slug)) return null
  const host = (process.env.OG_BASE_HOST ?? 'https://truake.com').replace(/\/$/, '')
  return `${host}/og-base/${slug}.jpg`
}

/**
 * Disk path for the base photo, or null.
 *
 * The OG route must prefer this over ogBaseUrl(): a brand-new post's photo only
 * exists locally, so resolving it over HTTP against production 404s and the card
 * bakes with an empty background. Baking always runs against a local dev server,
 * where public/ is on disk, so this path is authoritative there.
 */
export function ogBaseLocalPath(slug: string): string | null {
  if (!OG_BASE_SLUGS.has(slug)) return null
  for (const ext of ['jpg', 'png'] as const) {
    const p = join(process.cwd(), 'public', 'og-base', `${slug}.${ext}`)
    if (existsSync(p)) return p
  }
  return null
}

/** Dynamic layered share card — preset kit, og-base photo, or B2B series slug. */
export function hasDynamicOgCard(slug: string): boolean {
  return (
    OG_BASE_SLUGS.has(slug)
    || slug.startsWith('behind-the-build-')
    || slug.startsWith('behind-the-contract-')
  )
}
