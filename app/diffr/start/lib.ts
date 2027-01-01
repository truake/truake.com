// Shared Supabase fetch helpers for /diffr/start pages
import { unstable_noStore as noStore } from "next/cache";

export interface RequiredCategory {
  category: string;
  why: string;
  priority: "required" | "recommended" | "optional";
}

export interface BudgetTier {
  cents: number;
  items: number;
}

export interface DomainGuide {
  id: number;
  domain_slug: string;
  domain_name: string;
  icon_symbol: string;
  short_pitch: string;
  content_md: string;
  required_categories: RequiredCategory[];
  budget_tiers: { basic: BudgetTier; standard: BudgetTier; pro: BudgetTier };
  common_mistakes: string[];
  generated_at: string;
}

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

const headers = {
  apikey: ANON_KEY,
  Authorization: `Bearer ${ANON_KEY}`,
};

// ── Scene Brand Kit (preset_scenarios → brands → images) ───────────
// THE CLOSED LOOP (first live instance, 2026-06-01). A /diffr/start guide's
// editorial shell (domain_guides) is enriched with DB-driven brand picks from
// the canonical scene table (preset_scenarios), each slot resolved to one brand
// + one image via the v_brand_type_hero contract view. Hybrid model: editorial
// prose stays, product data (brand + image + score) renders from the DB — the
// same data the iOS app reads. Built jointly with the App/DB agent (who owns
// preset_scenarios + brand scoring) and the image agent (who owns the hero view
// + image crawling). Full design + 3-agent contract in Obsidian:
// "Scene 数据闭环 — Blog×预设场景×品牌×图片 三方协作".

// Explicit map: /diffr/start URL slug → preset_scenarios.id
// preset_scenarios.domain is null for dev-built scenes, so there is no
// automatic join key. Extend this as more scenes get the DB-backed treatment.
// slug → preset_scenarios.id. Two kinds of entry:
//  (a) slug matches an existing domain_guide → brand kit layers onto that
//      editorial page (URL preserved).
//  (b) slug has NO domain_guide → a lean preset-driven page is generated
//      (name + description shell + brand kit). See PRESET_ONLY_SLUGS below.
// See Obsidian "Canonical Scene-Slot 蓝本库" for the full scene roster.
export const SLUG_TO_PRESET: Record<string, number> = {
  // (a) domain_guide-matched (brand kit on existing editorial page)
  "cycling-commute": 98,
  "home-coffee": 3,
  "hiking": 27,
  "home-office": 15,
  "home-gaming": 19,
  "skincare": 10,
  "cooking-basics": 1,
  // (b) preset-only (lean DB-driven page, no domain_guide) — all 41 active scenes
  "home-gym-essentials": 22,
  "running-starter-kit": 23,
  "yoga-mindfulness": 24,
  "pm-skincare-routine": 11,
  "make-up-starter-kit": 12,
  "complete-sleep-setup": 16,
  "bed-frame-upgrade": 17,
  "cold-night-bundle": 18,
  "console-gaming-lounge": 20,
  "mobile-casual-gaming": 21,
  "gaming-pc-build": 37,
  "productivity-workstation": 38,
  "budget-pc-starter": 39,
  // preset 1 (Weeknight Family Dinner) is served by "cooking-basics" above — no separate slug (avoids duplicate content)
  "weekend-baking-project": 2,
  "deep-home-clean": 4,
  "laundry-day-essentials": 5,
  "kitchen-dish-cleaning": 6,
  "daily-shower-routine": 7,
  "oral-care-upgrade": 8,
  "relaxing-bath-night": 9,
  "living-room-refresh": 13,
  "bedroom-sanctuary": 14,
  "backpacking-basecamp": 25,
  "car-camping-weekend": 26,
  "everyday-casual-look": 28,
  "workwear-essentials": 29,
  "cold-weather-layering": 30,
  "power-tool-starter-kit": 31,
  "site-safety-gear": 32,
  "precision-workshop": 33,
  "home-health-monitoring": 34,
  "first-aid-ready": 35,
  "daily-wellness-routine": 36,
  "family-game-night": 40,
  // Toy Team campaign (TS5) — preset-only lean pages, same slugs as the blog posts.
  "toy-team-heirloom-box": 99,
  "toy-team-builders-box": 100,
  "toy-team-saturday-morning-box": 101,
  "toy-team-backyard-box": 102,
  "toy-team-learn-and-go-box": 103,
  "toy-team-quiet-afternoon-box": 104,
  "toy-team-rainy-day-box": 105,
  "toy-team-throwback-box": 106,
  "toy-team-bedtime-box": 107,
  "toy-team-birthday-box": 108,
  "luxury-investment-flat-lay": 110,
  "quiet-luxury-edc-flat-lay": 113,
  "travel-essentials-flat-lay": 114,
  "poolside-essentials-flat-lay": 120,
  "daily-essentials-flat-lay": 121,
  "creative-desk-edc-flat-lay": 122,
  "girl-essentials-macbook-flat-lay": 123,
  "whats-in-my-bag-flat-lay": 112,
  "standing-all-day-work-kit": 124,
  "just-bring-the-essentials-flat-lay": 125,
  "nike-lines-flat-lay": 115,
  "lululemon-lines-flat-lay": 116,
  "adidas-lines-flat-lay": 117,
  "uniqlo-lines-flat-lay": 118,
  "apple-ecosystem-flat-lay": 119,
  "patagonia-lines-flat-lay": 126,
  "some-mens-essentials-flat-lay": 127,
  "mens-travel-essentials-flat-lay": 128,
  "never-overpack-again-flat-lay": 129,
  "tech-travel-edc-flat-lay": 130,
  "luxury-travel-tech-desk-flat-lay": 131,
  "pack-my-hermes-backpack-flat-lay": 132,
  "do-not-disturb-flat-lay": 133,
  "gray-edc-knoll-flat-lay": 134,
  "oak-floor-travel-kit-flat-lay": 135,
  "tiny-essentials-altoids-flat-lay": 136,
  "xpac-monochrome-sling-edc-flat-lay": 137,
  "dark-valet-tray-edc-flat-lay": 138,
  "mini-but-mighty-edc-flat-lay": 139,
  "tech-grooming-tray-flat-lay": 140,
  "mini-edc-sling-flat-lay": 141,
  "mini-edc-sling-kit": 141,
  "charcoal-travel-tech-edc-flat-lay": 142,
  "charcoal-travel-tech-edc-kit": 142,
  "evergreen-edc-flat-lay": 143,
  "evergreen-edc-kit": 143,
  "wimb-munchi-creative-carry-flat-lay": 144,
  "wimb-munchi-kit": 144,
  "daniel-simmons-linen-ootd": 145,
  "daniel-simmons-linen-ootd-kit": 145,
  "japanese-craft-edc-flat-lay": 146,
  "japanese-craft-edc-kit": 146,
  "wimb-chubby-bag-flat-lay": 147,
  "wimb-chubby-bag-kit": 147,
  "ootd-navy-trousers-flat-lay": 148,
  "ootd-navy-trousers-kit": 148,
  "unusual-edc-flat-lay": 149,
  "unusual-edc-kit": 149,
  "wimb-speedy-flat-lay": 150,
  "wimb-speedy-kit": 150,
  "ootd-day-date-flat-lay": 151,
  "ootd-day-date-kit": 151,
  "under-100-edc-flat-lay": 152,
  "under-100-edc-kit": 152,
  "wimb-parisa-wang-flat-lay": 153,
  "wimb-parisa-wang-kit": 153,
  "ootd-green-pants-flat-lay": 154,
  "ootd-green-pants-kit": 154,
  "blackout-titanium-edc-flat-lay": 155,
  "blackout-titanium-edc-kit": 155,
  "wimb-rachel-zoe-flat-lay": 156,
  "wimb-rachel-zoe-kit": 156,
  "ootd-navy-uniform-flat-lay": 157,
  "ootd-navy-uniform-kit": 157,
  "best-new-edc-2026-flat-lay": 158,
  "best-new-edc-2026-kit": 158,
  "wimb-straw-tote-flat-lay": 159,
  "wimb-straw-tote-kit": 159,
  "ootd-tabby-boots-flat-lay": 160,
  "ootd-tabby-boots-kit": 160,
  "budget-edc-under-30-flat-lay": 161,
  "budget-edc-under-30-kit": 161,
  "wimb-teddy-blake-flat-lay": 162,
  "wimb-teddy-blake-kit": 162,
  "ootd-overcoat-flat-lay": 163,
  "ootd-overcoat-kit": 163,
  "micro-edc-flat-lay": 164,
  "micro-edc-kit": 164,
  "wimb-dark-brown-satchel-flat-lay": 165,
  "wimb-dark-brown-satchel-kit": 165,
  "ootd-brown-leather-jacket-flat-lay": 166,
  "ootd-brown-leather-jacket-kit": 166,
  "garage-on-your-feet-flat-lay": 167,
  "garage-on-your-feet-kit": 167,
  "hivis-orange-edc-flat-lay": 168,
  "hivis-orange-edc-kit": 168,
  "wimb-antique-craft-flat-lay": 169,
  "wimb-antique-craft-kit": 169,
  "ootd-airport-carryon-flat-lay": 170,
  "ootd-airport-carryon-kit": 170,
  "lifetime-edc-flat-lay": 171,
  "lifetime-edc-kit": 171,
  "wimb-nanette-lepore-flat-lay": 172,
  "wimb-nanette-lepore-kit": 172,
  "ootd-trench-coat-flat-lay": 173,
  "ootd-trench-coat-kit": 173,
  "ootd-puma-speedcat-flat-lay": 174,
  "ootd-puma-speedcat-kit": 174,
  "wimb-celine-triomphe-flat-lay": 175,
  "wimb-celine-triomphe-kit": 175,
  "tough-travel-edc-flat-lay": 176,
  "tough-travel-edc-kit": 176,
  "tech-essentials-edc-flat-lay": 177,
  "tech-essentials-edc-kit": 177,
  "wimb-coach-gray-satchel-flat-lay": 178,
  "wimb-coach-gray-satchel-kit": 178,
  "ootd-off-white-denim-flat-lay": 179,
  "ootd-off-white-denim-kit": 179,
  "urban-commuter-edc-flat-lay": 180,
  "urban-commuter-edc-kit": 180,
  "wimb-marc-jacobs-tote-flat-lay": 181,
  "wimb-marc-jacobs-tote-kit": 181,
  "ootd-suede-jacket-flat-lay": 182,
  "ootd-suede-jacket-kit": 182,
  "minimalist-titanium-edc-flat-lay": 183,
  "minimalist-titanium-edc-kit": 183,
  "wimb-longchamp-le-pliage-flat-lay": 184,
  "wimb-longchamp-le-pliage-kit": 184,
  "styling-barbour-jacket-flat-lay": 185,
  "styling-barbour-jacket-kit": 185,
  "ootd-barbour-jacket-kit": 185,
  "ootd-barbour-jacket-flat-lay": 185,
  "styling-nordic-knitwear-ootd": 202,
  "styling-nordic-knitwear-ootd-kit": 202,
  "wimb-parisian-cafe-flat-lay": 203,
  "wimb-parisian-cafe-kit": 203,
  "alpine-winter-edc-flat-lay": 204,
  "alpine-winter-edc-kit": 204,
  "urban-architect-edc-flat-lay": 209,
  "urban-architect-edc-kit": 209,
  "wimb-rainy-london-commute-flat-lay": 210,
  "wimb-rainy-london-commute-kit": 210,
  "styling-ivy-prep-autumn-flat-lay": 211,
  "styling-ivy-prep-autumn-kit": 211,
  "classic-christmas-decor-flat-lay": 212,
  "classic-christmas-decor-kit": 212,
  "kids-art-craft-studio-flat-lay": 213,
  "kids-art-craft-studio-kit": 213,
  "maritime-harbor-edc-flat-lay": 214,
  "maritime-harbor-edc-kit": 214,
  "wimb-milan-espresso-flat-lay": 215,
  "wimb-milan-espresso-kit": 215,
  "styling-tokyo-sartorial-flat-lay": 216,
  "styling-tokyo-sartorial-kit": 216,
  "pilot-aviation-edc-flat-lay": 221,
  "pilot-aviation-edc-kit": 221,
  "wimb-seoul-studio-charms-flat-lay": 222,
  "wimb-seoul-studio-charms-kit": 222,
  "styling-technical-gorpcore-flat-lay": 223,
  "styling-technical-gorpcore-kit": 223,
  "high-speed-railway-modeling-1-160-flat-lay": 224,
  "high-speed-railway-modeling-1-160-kit": 224,
  "community-pocket-dump-edc-flat-lay": 225,
  "community-pocket-dump-edc-kit": 225,
  "wimb-daikanyama-charms-flat-lay": 226,
  "wimb-daikanyama-charms-kit": 226,
  "styling-balun-streetwear-flat-lay": 227,
  "styling-balun-streetwear-kit": 227,
  "restocking-family-pantry-snacks-flat-lay": 228,
  "restocking-family-pantry-snacks-kit": 228,
  "empties-december-skincare-flat-lay": 229,
  "empties-december-skincare-kit": 229,
  "alpine-heritage-field-edc-flat-lay": 230,
  "alpine-heritage-field-edc-kit": 230,
  "wimb-morning-cafe-analog-flat-lay": 231,
  "wimb-morning-cafe-analog-kit": 231,
  "styling-corduroy-merino-winter-flat-lay": 232,
  "styling-corduroy-merino-winter-kit": 232,
  "restocking-pantry-hydration-flat-lay": 233,
  "restocking-pantry-hydration-kit": 233,
  "empties-year-end-skincare-flat-lay": 234,
  "empties-year-end-skincare-kit": 234,
  "mechanical-field-aluminum-edc-flat-lay": 235,
  "mechanical-field-aluminum-edc-kit": 235,
  "wimb-camel-tote-street-photo-flat-lay": 236,
  "wimb-camel-tote-street-photo-kit": 236,
  "styling-waxed-olive-cordovan-ootd-flat-lay": 237,
  "styling-waxed-olive-cordovan-ootd-kit": 237,
  "adult-desk-fidget-toys-model-kits-flat-lay": 238,
  "adult-desk-fidget-toys-model-kits-kit": 238,
};

// Slugs with no domain_guide editorial shell — rendered lean from preset data.
export const PRESET_ONLY_SLUGS = new Set<string>([
  "home-gym-essentials", "running-starter-kit", "yoga-mindfulness",
  "pm-skincare-routine", "make-up-starter-kit",
  "complete-sleep-setup", "bed-frame-upgrade", "cold-night-bundle",
  "console-gaming-lounge", "mobile-casual-gaming",
  "gaming-pc-build", "productivity-workstation", "budget-pc-starter",
  "weekend-baking-project",
  "deep-home-clean", "laundry-day-essentials", "kitchen-dish-cleaning",
  "daily-shower-routine", "oral-care-upgrade", "relaxing-bath-night",
  "living-room-refresh", "bedroom-sanctuary",
  "backpacking-basecamp", "car-camping-weekend",
  "everyday-casual-look", "workwear-essentials", "cold-weather-layering",
  "power-tool-starter-kit", "site-safety-gear", "precision-workshop",
  "home-health-monitoring", "first-aid-ready", "daily-wellness-routine",
  "family-game-night",
  "toy-team-heirloom-box", "toy-team-builders-box", "toy-team-saturday-morning-box",
  "toy-team-backyard-box", "toy-team-learn-and-go-box", "toy-team-quiet-afternoon-box",
  "toy-team-rainy-day-box", "toy-team-throwback-box", "toy-team-bedtime-box",
  "toy-team-birthday-box",
  "luxury-investment-flat-lay",
  "quiet-luxury-edc-flat-lay",
  "travel-essentials-flat-lay",
  "creative-desk-edc-flat-lay",
  "girl-essentials-macbook-flat-lay",
  "whats-in-my-bag-flat-lay",
  "standing-all-day-work-kit",
  "just-bring-the-essentials-flat-lay",
  "nike-lines-flat-lay",
  "lululemon-lines-flat-lay",
  "adidas-lines-flat-lay",
  "uniqlo-lines-flat-lay",
  "apple-ecosystem-flat-lay",
  "patagonia-lines-flat-lay",
  "some-mens-essentials-flat-lay",
  "mens-travel-essentials-flat-lay",
  "never-overpack-again-flat-lay",
  "tech-travel-edc-flat-lay",
  "luxury-travel-tech-desk-flat-lay",
  "pack-my-hermes-backpack-flat-lay",
  "do-not-disturb-flat-lay",
  "gray-edc-knoll-flat-lay",
  "oak-floor-travel-kit-flat-lay",
  "tiny-essentials-altoids-flat-lay",
  "xpac-monochrome-sling-edc-flat-lay",
  "dark-valet-tray-edc-flat-lay",
  "mini-but-mighty-edc-flat-lay",
  "tech-grooming-tray-flat-lay",
  "mini-edc-sling-flat-lay",
  "mini-edc-sling-kit",
  "charcoal-travel-tech-edc-flat-lay",
  "charcoal-travel-tech-edc-kit",
  "evergreen-edc-flat-lay",
  "evergreen-edc-kit",
  "wimb-munchi-creative-carry-flat-lay",
  "wimb-munchi-kit",
  "daniel-simmons-linen-ootd",
  "daniel-simmons-linen-ootd-kit",
  "japanese-craft-edc-flat-lay",
  "japanese-craft-edc-kit",
  "wimb-chubby-bag-flat-lay",
  "wimb-chubby-bag-kit",
  "ootd-navy-trousers-flat-lay",
  "ootd-navy-trousers-kit",
  "unusual-edc-flat-lay",
  "unusual-edc-kit",
  "wimb-speedy-flat-lay",
  "wimb-speedy-kit",
  "ootd-day-date-flat-lay",
  "ootd-day-date-kit",
  "under-100-edc-flat-lay",
  "under-100-edc-kit",
  "wimb-parisa-wang-flat-lay",
  "wimb-parisa-wang-kit",
  "ootd-green-pants-flat-lay",
  "ootd-green-pants-kit",
  "blackout-titanium-edc-flat-lay",
  "blackout-titanium-edc-kit",
  "wimb-rachel-zoe-flat-lay",
  "wimb-rachel-zoe-kit",
  "ootd-navy-uniform-flat-lay",
  "ootd-navy-uniform-kit",
  "best-new-edc-2026-flat-lay",
  "best-new-edc-2026-kit",
  "wimb-straw-tote-flat-lay",
  "wimb-straw-tote-kit",
  "ootd-tabby-boots-flat-lay",
  "ootd-tabby-boots-kit",
  "budget-edc-under-30-flat-lay",
  "budget-edc-under-30-kit",
  "wimb-teddy-blake-flat-lay",
  "wimb-teddy-blake-kit",
  "ootd-overcoat-flat-lay",
  "ootd-overcoat-kit",
  "micro-edc-flat-lay",
  "micro-edc-kit",
  "wimb-dark-brown-satchel-flat-lay",
  "wimb-dark-brown-satchel-kit",
  "ootd-brown-leather-jacket-flat-lay",
  "ootd-brown-leather-jacket-kit",
  "garage-on-your-feet-flat-lay",
  "garage-on-your-feet-kit",
  "hivis-orange-edc-flat-lay",
  "hivis-orange-edc-kit",
  "wimb-antique-craft-flat-lay",
  "wimb-antique-craft-kit",
  "ootd-airport-carryon-flat-lay",
  "ootd-airport-carryon-kit",
  "lifetime-edc-flat-lay",
  "lifetime-edc-kit",
  "wimb-nanette-lepore-flat-lay",
  "wimb-nanette-lepore-kit",
  "ootd-trench-coat-flat-lay",
  "ootd-trench-coat-kit",
  "ootd-puma-speedcat-flat-lay",
  "ootd-puma-speedcat-kit",
  "wimb-celine-triomphe-flat-lay",
  "wimb-celine-triomphe-kit",
  "tough-travel-edc-flat-lay",
  "tough-travel-edc-kit",
  "tech-essentials-edc-flat-lay",
  "tech-essentials-edc-kit",
  "wimb-coach-gray-satchel-flat-lay",
  "wimb-coach-gray-satchel-kit",
  "ootd-off-white-denim-flat-lay",
  "ootd-off-white-denim-kit",
  "urban-commuter-edc-flat-lay",
  "urban-commuter-edc-kit",
  "wimb-marc-jacobs-tote-flat-lay",
  "wimb-marc-jacobs-tote-kit",
  "ootd-suede-jacket-flat-lay",
  "ootd-suede-jacket-kit",
  "minimalist-titanium-edc-flat-lay",
  "minimalist-titanium-edc-kit",
  "wimb-longchamp-le-pliage-flat-lay",
  "wimb-longchamp-le-pliage-kit",
  "styling-barbour-jacket-flat-lay",
  "styling-barbour-jacket-kit",
  "ootd-barbour-jacket-kit",
  "ootd-barbour-jacket-flat-lay",
  "styling-nordic-knitwear-ootd",
  "styling-nordic-knitwear-ootd-kit",
  "wimb-parisian-cafe-flat-lay",
  "wimb-parisian-cafe-kit",
  "alpine-winter-edc-flat-lay",
  "alpine-winter-edc-kit",
  "urban-architect-edc-flat-lay",
  "urban-architect-edc-kit",
  "wimb-rainy-london-commute-flat-lay",
  "wimb-rainy-london-commute-kit",
  "styling-ivy-prep-autumn-flat-lay",
  "styling-ivy-prep-autumn-kit",
  "classic-christmas-decor-flat-lay",
  "classic-christmas-decor-kit",
  "kids-art-craft-studio-flat-lay",
  "kids-art-craft-studio-kit",
  "maritime-harbor-edc-flat-lay",
  "maritime-harbor-edc-kit",
  "wimb-milan-espresso-flat-lay",
  "wimb-milan-espresso-kit",
  "styling-tokyo-sartorial-flat-lay",
  "styling-tokyo-sartorial-kit",
  "pilot-aviation-edc-flat-lay",
  "pilot-aviation-edc-kit",
  "wimb-seoul-studio-charms-flat-lay",
  "wimb-seoul-studio-charms-kit",
  "styling-technical-gorpcore-flat-lay",
  "styling-technical-gorpcore-kit",
  "high-speed-railway-modeling-1-160-flat-lay",
  "high-speed-railway-modeling-1-160-kit",
  "community-pocket-dump-edc-flat-lay",
  "community-pocket-dump-edc-kit",
  "wimb-daikanyama-charms-flat-lay",
  "wimb-daikanyama-charms-kit",
  "styling-balun-streetwear-flat-lay",
  "styling-balun-streetwear-kit",
  "restocking-family-pantry-snacks-flat-lay",
  "restocking-family-pantry-snacks-kit",
  "empties-december-skincare-flat-lay",
  "empties-december-skincare-kit",
  "alpine-heritage-field-edc-flat-lay",
  "alpine-heritage-field-edc-kit",
  "wimb-morning-cafe-analog-flat-lay",
  "wimb-morning-cafe-analog-kit",
  "styling-corduroy-merino-winter-flat-lay",
  "styling-corduroy-merino-winter-kit",
  "restocking-pantry-hydration-flat-lay",
  "restocking-pantry-hydration-kit",
  "empties-year-end-skincare-flat-lay",
  "empties-year-end-skincare-kit",
  "mechanical-field-aluminum-edc-flat-lay",
  "mechanical-field-aluminum-edc-kit",
  "wimb-camel-tote-street-photo-flat-lay",
  "wimb-camel-tote-street-photo-kit",
  "styling-waxed-olive-cordovan-ootd-flat-lay",
  "styling-waxed-olive-cordovan-ootd-kit",
  "adult-desk-fidget-toys-model-kits-flat-lay",
  "adult-desk-fidget-toys-model-kits-kit",
]);

export async function getPresetMeta(
  presetId: number
): Promise<{ name: string; description: string | null } | null> {
  try {
    const rows = await sbGet<{ name: string; description: string | null }[]>(
      `preset_scenarios?id=eq.${presetId}&is_active=eq.true&select=name,description`
    );
    return rows[0] ?? null;
  } catch {
    return null;
  }
}

export interface SceneSlot {
  index: number;
  productTypeId: number;
  productTypeName: string;
  brandId: number;
  brandName: string;
  beginnerScore: number | null;
  fitScore: number | null; // type-specific fit (from v_slot_pool; null until computed)
  isCuratedPick: boolean; // the scene's curated choice for this slot
  productLine: string | null; // flagship product name
  imageUrl: string | null;
  logoUrl: string | null; // brand logo (brands.supabase_logo_url) — shown per slot
  status: "ready" | "pending" | string;
}

export interface SceneBrandKit {
  presetId: number;
  name: string;
  description: string | null;
  slotCount: number;
  slots: SceneSlot[];
  readyCount: number;
}

interface PresetScenarioRow {
  id: number;
  name: string;
  description: string | null;
  slot_count: number | null;
  product_types: number[] | null;
  slot_brand_ids: number[] | null;
  slot_product_line_ids: (number | null)[] | null;
}

interface PoolRow {
  brand_id: number;
  product_type_id: number;
  brand_name: string | null;
  beginner_score: number | null;
  fit_score: number | null;
  is_curated_pick: boolean | null;
  image_url: string | null;
  image_status: string | null;
  pl_id: number | null;
}

// Canonical v_slot_pool ordering for the fallback query (PostgREST syntax):
const POOL_ORDER =
  "is_curated_pick.desc,fit_score.desc.nullslast,beginner_score.desc.nullslast";
const POOL_SELECT =
  "brand_id,product_type_id,brand_name,beginner_score,fit_score,is_curated_pick,image_url,image_status,pl_id";

/** R2 CDN path — legacy uuid layout (pl/xx/uuid.webp). Prefer image_r2_key when set. */
function plImageUrl(imageUuid: string | null | undefined): string | null {
  if (!imageUuid) return null;
  const prefix = imageUuid.slice(0, 2);
  return `https://images.truake.com/pl/${prefix}/${imageUuid}.webp`;
}

/** Match v_slot_pool image_url construction (image_r2_key → Cloudinary fallback). */
function productLineImageUrl(pl: {
  image_r2_key?: string | null;
  image_cloudinary_id?: string | null;
  image_uuid?: string | null;
}): string | null {
  if (pl.image_r2_key) return `https://images.truake.com/${pl.image_r2_key}`;
  const cid = pl.image_cloudinary_id;
  if (cid && !cid.startsWith("local:")) {
    return `https://res.cloudinary.com/dbglvaci5/image/upload/${cid}`;
  }
  return plImageUrl(pl.image_uuid);
}

interface DirectPlRow {
  id: number;
  product_line: string | null;
  brand_id: number;
  product_type_id: number | null;
  image_uuid: string | null;
  image_r2_key: string | null;
  image_cloudinary_id: string | null;
  brands: { name: string } | null;
}

/** v_slot_pool REST often times out on pl_id= — resolve pinned rows from product_lines. */
async function fetchPinnedFromProductLines(
  plIds: number[]
): Promise<Map<number, PoolRow>> {
  const out = new Map<number, PoolRow>();
  if (!plIds.length) return out;
  const rows = await sbGet<DirectPlRow[]>(
    `product_lines?id=in.(${plIds.join(",")})` +
      `&select=id,product_line,brand_id,product_type_id,image_uuid,image_r2_key,image_cloudinary_id,brands(name)`,
    { noStore: true }
  ).catch(() => []);
  for (const pl of rows) {
    const imageUrl = productLineImageUrl(pl);
    if (!imageUrl) continue;
    out.set(pl.id, {
      brand_id: pl.brand_id,
      product_type_id: pl.product_type_id ?? 0,
      brand_name: pl.brands?.name ?? null,
      beginner_score: null,
      fit_score: null,
      is_curated_pick: true,
      image_url: imageUrl,
      image_status: "ready",
      pl_id: pl.id,
    });
  }
  return out;
}

function slotImageReady(row: PoolRow): boolean {
  return Boolean(row.image_url) && (row.image_status === "ready" || row.image_status === "crawled");
}

// Retry once on transient failure so a momentary network blip during SSG does
// not silently drop a scene's brand kit (the .catch fallback would otherwise
// produce an empty kit and hide the whole section).
async function sbGet<T>(path: string, opts?: { noStore?: boolean }): Promise<T> {
  let lastErr: unknown;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
        headers,
        ...(opts?.noStore ? { cache: "no-store" as const } : { next: { revalidate: 3600 } }),
      });
      if (!res.ok) throw new Error(`Supabase ${path} → ${res.status}`);
      return res.json();
    } catch (e) {
      lastErr = e;
    }
  }
  throw lastErr;
}

/**
 * Resolve a preset_scenarios row into an ordered list of brand-filled slots,
 * each with brand + image data from the unified canonical contract view
 * `v_slot_pool` (clean: plausible-only + retailers excluded; image LEFT-joined
 * from synonym members; curated picks force-included via is_curated_pick).
 * This is the same surface iOS reads (fetch_slot_pool projects it).
 * Returns null on any missing/invalid data so callers can skip the section.
 */
export async function getSceneBrandKit(
  presetId: number
): Promise<SceneBrandKit | null> {
  noStore();
  const kitGet = <T>(path: string) => sbGet<T>(path, { noStore: true });
  let scenario: PresetScenarioRow | undefined;
  try {
    const rows = await kitGet<PresetScenarioRow[]>(
      `preset_scenarios?id=eq.${presetId}&is_active=eq.true` +
        `&select=id,name,description,slot_count,product_types,slot_brand_ids,slot_product_line_ids`
    );
    scenario = rows[0];
  } catch {
    return null;
  }
  if (!scenario) return null;

  const types = scenario.product_types ?? [];
  const brandIds = scenario.slot_brand_ids ?? [];
  const pinnedPlIds = scenario.slot_product_line_ids ?? [];
  if (types.length === 0) return null;

  // Tolerate length mismatch: a slot may be unbranded (e.g. a [digital] app
  // slot with no product brand). Such slots are skipped, not fatal.
  const uniqBrands = [...new Set(brandIds.filter((b): b is number => b != null))];
  if (uniqBrands.length === 0) return null;
  const uniqTypes = [...new Set(types)];

  // Bounded query: resolve each slot's curated pick directly (small, reliable).
  const [pickRows, typeRows] = await Promise.all([
    kitGet<PoolRow[]>(
      `v_slot_pool?brand_id=in.(${uniqBrands.join(",")})&product_type_id=in.(${uniqTypes.join(",")})&select=${POOL_SELECT}`
    ).catch(() => []),
    kitGet<{ id: number; name: string }[]>(
      `product_types?id=in.(${uniqTypes.join(",")})&select=id,name`
    ).catch(() => []),
  ]);
  const pickMap = new Map(pickRows.map((r) => [`${r.brand_id}:${r.product_type_id}`, r]));
  const typeMap = new Map(typeRows.map((t) => [t.id, t.name]));

  // Pinned product lines (exact pl_id per slot — fixes duplicate-type scenes).
  const explicitPlIds = [
    ...new Set(pinnedPlIds.filter((x): x is number => x != null)),
  ];
  const pinnedMap = new Map<number, PoolRow>();
  if (explicitPlIds.length) {
    // Direct product_lines read is authoritative for pinned slots; v_slot_pool pl_id=
    // often times out and can return stale image_status for freshly crawled PLs.
    const direct = await fetchPinnedFromProductLines(explicitPlIds);
    for (const [id, row] of direct) pinnedMap.set(id, row);
    if (direct.size < explicitPlIds.length) {
      const pinnedRows = await kitGet<PoolRow[]>(
        `v_slot_pool?pl_id=in.(${explicitPlIds.join(",")})&select=${POOL_SELECT}`
      ).catch(() => []);
      for (const r of pinnedRows) {
        if (r.pl_id && !pinnedMap.has(r.pl_id)) pinnedMap.set(r.pl_id, r);
      }
    }
  }

  // Flagship product-line names for pinned ids (direct path may skip pickRows).
  let pinnedPlNames: { id: number; product_line: string | null }[] = [];
  if (explicitPlIds.length) {
    pinnedPlNames = await kitGet<{ id: number; product_line: string | null }[]>(
      `product_lines?id=in.(${explicitPlIds.join(",")})&select=id,product_line`
    ).catch(() => []);
  }

  // Orphan fallback (dev's intent: orphan slots still render from the pool, not
  // vanish). Only the slots whose curated pick is missing — bounded limit=1 each.
  const orphanTypes = [
    ...new Set(
      types.filter((pt, i) => brandIds[i] != null && !pickMap.has(`${brandIds[i]}:${pt}`))
    ),
  ];
  const fallbackMap = new Map<number, PoolRow>();
  await Promise.all(
    orphanTypes.map(async (pt) => {
      const top = await kitGet<PoolRow[]>(
        `v_slot_pool?product_type_id=eq.${pt}&order=${POOL_ORDER}&limit=1&select=${POOL_SELECT}`
      ).catch(() => []);
      if (top[0]) fallbackMap.set(pt, top[0]);
    })
  );

  const allRows = [...pickRows, ...fallbackMap.values(), ...pinnedMap.values()];
  const plIds = [...new Set(allRows.map((r) => r.pl_id).filter((x): x is number => !!x))];
  let plMap = new Map<number, string>();
  if (plIds.length) {
    const plRows = await kitGet<{ id: number; product_line: string | null }[]>(
      `product_lines?id=in.(${plIds.join(",")})&select=id,product_line`
    ).catch(() => []);
    plMap = new Map(plRows.map((p) => [p.id, p.product_line ?? ""]));
  }
  for (const p of pinnedPlNames) {
    if (p.product_line) plMap.set(p.id, p.product_line);
  }

  let readyCount = 0;
  const slots: SceneSlot[] = types
    .map((pt, i): SceneSlot | null => {
      const brandId = brandIds[i];
      if (brandId == null) return null; // unbranded slot (e.g. [digital] app)
      const pinnedPlId = pinnedPlIds[i] ?? null;
      const row =
        (pinnedPlId != null ? pinnedMap.get(pinnedPlId) : undefined) ??
        pickMap.get(`${brandId}:${pt}`) ??
        fallbackMap.get(pt);
      if (!row) return null;
      const ready = slotImageReady(row);
      const status = ready ? "ready" : (row.image_status ?? "pending");
      if (ready) readyCount++;
      const plId = pinnedPlId ?? row.pl_id;
      return {
        index: i,
        productTypeId: pt,
        productTypeName: typeMap.get(pt) ?? "",
        brandId: row.brand_id,
        brandName: row.brand_name ?? "",
        beginnerScore: row.beginner_score ?? null,
        fitScore: row.fit_score ?? null,
        isCuratedPick: row.is_curated_pick ?? false,
        productLine: plId ? plMap.get(plId) || null : null,
        imageUrl: ready ? row.image_url ?? null : null,
        logoUrl: null, // filled by the brand-logo batch fetch below
        status,
      };
    })
    .filter((s): s is SceneSlot => s !== null);

  // Brand logos — give every slot its brand mark (we value brands). One bounded
  // batch fetch over the slot brands; gated to skip known-bad logo images.
  // Optional + best-effort: never block or fail the kit on logos.
  try {
    const bids = [...new Set(slots.map((s) => s.brandId))].filter(Boolean);
    if (bids.length) {
      const logos = await kitGet<
        { id: number; supabase_logo_url: string | null; logo_status: string | null }[]
      >(`brands?id=in.(${bids.join(",")})&select=id,supabase_logo_url,logo_status`);
      const badStatus = new Set(["blank_image", "corrupt_image"]);
      const logoMap = new Map<number, string>();
      for (const b of logos) {
        if (b.supabase_logo_url && !badStatus.has(b.logo_status ?? "")) {
          logoMap.set(b.id, b.supabase_logo_url);
        }
      }
      for (const s of slots) s.logoUrl = logoMap.get(s.brandId) ?? null;
    }
  } catch {
    /* logos are optional — leave them null */
  }

  return {
    presetId: scenario.id,
    name: scenario.name,
    description: scenario.description,
    slotCount: scenario.slot_count ?? slots.length,
    slots,
    readyCount,
  };
}

export async function getAllGuides(): Promise<DomainGuide[]> {
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/domain_guides?select=*&order=id.asc`,
    { headers, next: { revalidate: 3600 } }
  );
  if (!res.ok) throw new Error("Failed to fetch guides");
  return res.json();
}

export async function getGuideBySlug(urlSlug: string): Promise<DomainGuide | null> {
  const dbSlug = urlSlug.replace(/-/g, "_");
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/domain_guides?domain_slug=eq.${dbSlug}&select=*&limit=1`,
    { headers, next: { revalidate: 3600 }, signal: AbortSignal.timeout(5000) }
  );
  // Throw on transient DB/network errors so ISR keeps serving stale cache instead of caching a false 404.
  if (!res.ok) throw new Error(`Failed to fetch guide ${dbSlug}: ${res.status}`);
  const rows: DomainGuide[] = await res.json();
  return rows[0] ?? null;
}

// SF Symbol name → emoji mapping
export function symbolToEmoji(sym: string): string {
  const map: Record<string, string> = {
    "mountain.2.fill": "🏔️",
    "cup.and.saucer.fill": "☕",
    "gamecontroller.fill": "🎮",
    "gamecontroller": "🎮",
    "face.smiling.inverse": "🧴",
    "camera.fill": "📷",
    "camera": "📷",
    "desktopcomputer": "💻",
    "bicycle": "🚲",
    "fork.knife": "🍳",
    "chart.line.uptrend.xyaxis": "📈",
    "dollarsign.bank.building.fill": "🏦",
    "creditcard.fill": "💳",
    "creditcard": "💳",
    "chart.pie.fill": "🤖",
    "shield.fill": "🛡️",
  };
  return map[sym] ?? "✦";
}

// Convert DB slug (underscore) → URL slug (hyphen)
export function toUrlSlug(dbSlug: string) {
  return dbSlug.replace(/_/g, "-");
}

export function formatBudget(cents: number) {
  return `$${(cents / 100).toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
}

// ── Reddit Insights ────────────────────────────────────────────

export interface RedditComment {
  author: string;
  body: string;
  score: number;
}

export interface RedditInsight {
  sub: string;
  title: string;
  top_comments: RedditComment[];
  score: number;
  num_comments: number;
  brand_mentions: string[];
  pain_signals: string[];
  domain_slug: string;
  permalink: string;
}

export interface BrandFrequency {
  brand: string;
  cnt: number;
}

/**
 * Top 5 posts for a slug with non-empty pain_signals, ordered by score desc.
 * Used for the "What Reddit Users Are Asking" section on /diffr/start/[slug].
 */
export async function getRedditInsightsForSlug(
  urlSlug: string,
  limit = 5
): Promise<RedditInsight[]> {
  const dbSlug = urlSlug.replace(/-/g, "_");
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/reddit_insights` +
      `?domain_slug=eq.${dbSlug}` +
      `&pain_signals=not.eq.%7B%7D` +
      `&order=score.desc` +
      `&limit=${limit}` +
      `&select=sub,title,top_comments,score,num_comments,brand_mentions,pain_signals,permalink`,
    { headers, next: { revalidate: 3600 } }
  );
  if (!res.ok) return [];
  return res.json();
}

/**
 * Brand frequency analysis for a slug.
 * Fetches brand_mentions for all posts in the slug, counts occurrences client-side.
 * Used to decide brand recommendation ordering.
 */
export async function getBrandFrequencyForSlug(
  urlSlug: string,
  limit = 10
): Promise<BrandFrequency[]> {
  const dbSlug = urlSlug.replace(/-/g, "_");
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/reddit_insights` +
      `?domain_slug=eq.${dbSlug}` +
      `&select=brand_mentions`,
    { headers, next: { revalidate: 3600 } }
  );
  if (!res.ok) return [];
  const rows: { brand_mentions: string[] }[] = await res.json();
  const freq: Record<string, number> = {};
  for (const row of rows) {
    for (const brand of row.brand_mentions ?? []) {
      if (brand.trim()) freq[brand] = (freq[brand] ?? 0) + 1;
    }
  }
  return Object.entries(freq)
    .map(([brand, cnt]) => ({ brand, cnt }))
    .sort((a, b) => b.cnt - a.cnt)
    .slice(0, limit);
}

/**
 * Posts where both brandA and brandB appear together.
 * Used for /diffr/compare/[a]-vs-[b] pages.
 * Brand names are matched case-insensitively by fetching all co-occurrence candidates.
 */
export async function getCompareInsights(
  brandA: string,
  brandB: string,
  limit = 10
): Promise<RedditInsight[]> {
  // PostgREST cs operator: array contains ALL listed elements.
  // We search case-insensitively by fetching posts mentioning brandA and filtering for brandB.
  const aEnc = encodeURIComponent(brandA);
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/reddit_insights` +
      `?brand_mentions=cs.%7B${aEnc}%7D` +
      `&order=score.desc` +
      `&limit=50` +
      `&select=sub,title,top_comments,score,brand_mentions,pain_signals,permalink,domain_slug`,
    { headers, next: { revalidate: 3600 } }
  );
  if (!res.ok) return [];
  const all: RedditInsight[] = await res.json();
  // Client-side filter for brandB (case-insensitive)
  const bLower = brandB.toLowerCase();
  return all
    .filter((r) => r.brand_mentions?.some((b) => b.toLowerCase() === bLower))
    .slice(0, limit);
}

/**
 * SEO keyword candidates: titles matching beginner-intent patterns.
 * Useful for keyword research and content planning.
 */
export async function getBeginnerKeywordTitles(
  limit = 100
): Promise<{ title: string; score: number; sub: string }[]> {
  const patterns = ["beginner", "starter", "first", "recommend", "worth it", "vs"];
  const ilikeFilters = patterns
    .map((p) => `title.ilike.*${encodeURIComponent(p)}*`)
    .join(",");
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/reddit_insights` +
      `?or=(${ilikeFilters})` +
      `&order=score.desc` +
      `&limit=${limit}` +
      `&select=title,score,sub`,
    { headers, next: { revalidate: 86400 } }
  );
  if (!res.ok) return [];
  return res.json();
}
