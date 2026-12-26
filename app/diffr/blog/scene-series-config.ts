/** Scene Series hub — editorial flat-lay brand guides (EDC · WIMB · OOTD). */

export type SceneSeriesEntry = {
  slug: string
  title: string
  preset?: number
}

export type SceneSeriesCategory = {
  id: 'edc' | 'wimb' | 'ootd' | 'restocking' | 'empties' | 'toys'
  label: string
  tagline: string
  scenes: SceneSeriesEntry[]
}

export const SCENE_SERIES_HUB_SLUG = 'scene-series'

export const APP_STORE_URL = 'https://apps.apple.com/us/app/diffr/id6772870733'

export const SCENE_SERIES_CATEGORIES: SceneSeriesCategory[] = [
  {
    id: 'edc',
    label: 'EDC Scenes',
    tagline: 'Everyday carry flat lays — one specialist brand per pocket-dump slot.',
    scenes: [
      { slug: 'mechanical-field-aluminum-edc-brand-guide', title: 'Mechanical Field & Raw Aluminum EDC', preset: 235 },
      { slug: 'alpine-heritage-field-edc-brand-guide', title: 'Alpine Heritage & Analog Field EDC', preset: 230 },
      { slug: 'community-pocket-dump-edc-brand-guide', title: 'Community Pocket Dump EDC', preset: 225 },
      { slug: 'pilot-aviation-edc-brand-guide', title: 'Commercial Pilot & Flight-Deck Transit EDC', preset: 221 },
      { slug: 'maritime-harbor-edc-brand-guide', title: 'Maritime Coastal & Harbor Field EDC', preset: 214 },
      { slug: 'urban-architect-edc-brand-guide', title: 'Urban Architect & Draftsman EDC', preset: 209 },
      { slug: 'alpine-winter-edc-brand-guide', title: 'Alpine Winter EDC', preset: 204 },
      { slug: 'minimalist-titanium-edc-brand-guide', title: 'Minimalist Titanium EDC', preset: 183 },
      { slug: 'urban-commuter-edc-brand-guide', title: 'Urban Commuter EDC', preset: 180 },
      { slug: 'tech-essentials-edc-brand-guide', title: 'Tech Essentials EDC', preset: 177 },
      { slug: 'tough-travel-edc-brand-guide', title: 'Tough Travel EDC', preset: 176 },
      { slug: 'lifetime-edc-brand-guide', title: 'Lifetime EDC Essentials', preset: 171 },
      { slug: 'garage-on-your-feet-brand-guide', title: 'A Garage On Your Feet', preset: 167 },
      { slug: 'hivis-orange-edc-brand-guide', title: 'All Orange EDC', preset: 168 },
      { slug: 'micro-edc-brand-guide', title: 'Micro EDC Essentials', preset: 164 },
      { slug: 'budget-edc-under-30-brand-guide', title: 'Budget EDC Under $30', preset: 161 },
      { slug: 'best-new-edc-2026-brand-guide', title: 'Best New EDC 2026', preset: 158 },
      { slug: 'blackout-titanium-edc-brand-guide', title: 'Blackout Titanium EDC', preset: 155 },
      { slug: 'under-100-edc-brand-guide', title: 'Under $100 Tech EDC', preset: 152 },
      { slug: 'unusual-edc-brand-guide', title: 'Unusual EDC', preset: 149 },
      { slug: 'japanese-craft-edc-brand-guide', title: 'Japanese Craft EDC', preset: 146 },
      { slug: 'evergreen-edc-brand-guide', title: 'Evergreen EDC', preset: 143 },
      { slug: 'gray-edc-knoll-brand-guide', title: 'Gray EDC Knoll', preset: 134 },
      { slug: 'charcoal-travel-tech-edc-brand-guide', title: 'Charcoal Travel-Tech EDC', preset: 142 },
      { slug: 'mini-edc-sling-brand-guide', title: 'Mini EDC Sling', preset: 141 },
      { slug: 'tech-grooming-tray-brand-guide', title: 'Tech & Grooming Tray EDC', preset: 140 },
      { slug: 'mini-but-mighty-edc-brand-guide', title: 'Mini But Mighty EDC', preset: 139 },
      { slug: 'dark-valet-tray-edc-brand-guide', title: 'Dark Valet Tray EDC', preset: 138 },
      { slug: 'xpac-monochrome-sling-edc-brand-guide', title: 'X-PAC Monochrome Sling EDC', preset: 137 },
      { slug: 'quiet-luxury-edc-brand-guide', title: 'Quiet Luxury EDC', preset: 113 },
      { slug: 'creative-desk-edc-brand-guide', title: 'Creative Desk EDC', preset: 122 },
    ],
  },
  {
    id: 'wimb',
    label: 'WIMB Scenes',
    tagline: 'What\'s in my bag spills — ten travel-ready picks, zero brand repeats.',
    scenes: [
      { slug: 'wimb-camel-tote-street-photo-brand-guide', title: 'Camel Tote & Street Photography WIMB', preset: 236 },
      { slug: 'wimb-morning-cafe-analog-brand-guide', title: 'Morning Café & Analog Walk WIMB', preset: 231 },
      { slug: 'wimb-daikanyama-charms-brand-guide', title: 'Tokyo Daikanyama Bookstore & Matcha Carry WIMB', preset: 226 },
      { slug: 'wimb-seoul-studio-charms-brand-guide', title: 'Seoul Seongsu-dong Studio Carry & Tactile Artisan Charms', preset: 222 },
      { slug: 'wimb-milan-espresso-brand-guide', title: 'Milanese Gallery & Espresso Stroll WIMB', preset: 215 },
      { slug: 'wimb-rainy-london-commute-brand-guide', title: 'Rainy London Commute WIMB', preset: 210 },
      { slug: 'wimb-parisian-cafe-brand-guide', title: 'Parisian Cafe Tote WIMB', preset: 203 },
      { slug: 'wimb-longchamp-le-pliage-brand-guide', title: 'Longchamp Le Pliage Tote WIMB', preset: 184 },
      { slug: 'wimb-marc-jacobs-tote-brand-guide', title: 'Marc Jacobs Tote WIMB', preset: 181 },
      { slug: 'wimb-coach-gray-satchel-brand-guide', title: 'Coach Gray Satchel WIMB', preset: 178 },
      { slug: 'wimb-celine-triomphe-brand-guide', title: 'Celine Triomphe Tote WIMB', preset: 175 },
      { slug: 'wimb-nanette-lepore-brand-guide', title: 'Nanette Lepore Fall WIMB', preset: 172 },
      { slug: 'wimb-dark-brown-satchel-brand-guide', title: 'Dark Brown Satchel WIMB', preset: 165 },
      { slug: 'wimb-antique-craft-brand-guide', title: 'Antique Craft Slouchy Tote WIMB', preset: 169 },
      { slug: 'wimb-teddy-blake-brand-guide', title: 'Teddy Blake Dana WIMB', preset: 162 },
      { slug: 'wimb-straw-tote-brand-guide', title: 'Straw Tote WIMB', preset: 159 },
      { slug: 'wimb-rachel-zoe-brand-guide', title: 'Rachel Zoe Straw Tote WIMB', preset: 156 },
      { slug: 'wimb-parisa-wang-brand-guide', title: 'Parisa Wang Gabrielle WIMB', preset: 153 },
      { slug: 'wimb-speedy-brand-guide', title: 'LV Speedy 25 WIMB', preset: 150 },
      { slug: 'wimb-chubby-bag-brand-guide', title: 'Stand Oil Chubby Bag WIMB', preset: 147 },
      { slug: 'wimb-munchi-brand-guide', title: 'WIMB Munchi Creative Carry', preset: 144 },
      { slug: 'whats-in-my-bag-brand-guide', title: 'Luxury Beauty WIMB', preset: 112 },
      { slug: 'girl-essentials-brand-guide', title: 'Girl Essentials MacBook Kit', preset: 124 },
    ],
  },
  {
    id: 'ootd',
    label: 'OOTD Scenes',
    tagline: 'Outfit flat lays — wardrobe slots with one brand per layer.',
    scenes: [
      { slug: 'styling-waxed-olive-cordovan-ootd-brand-guide', title: 'Waxed Olive & Cordovan Heritage OOTD', preset: 237 },
      { slug: 'styling-corduroy-merino-winter-brand-guide', title: 'Dark Corduroy & Merino Winter Café OOTD', preset: 232 },
      { slug: 'styling-balun-streetwear-brand-guide', title: 'Balun SPD-01 Sculptural Streetwear OOTD', preset: 227 },
      { slug: 'styling-technical-gorpcore-brand-guide', title: 'Technical Commuter & Contemporary Gorpcore Winter Layering', preset: 223 },
      { slug: 'styling-tokyo-sartorial-brand-guide', title: 'Downtown Tokyo Sartorial Casual OOTD', preset: 216 },
      { slug: 'styling-ivy-prep-autumn-brand-guide', title: 'Ivy-Prep & Heritage Menswear OOTD', preset: 211 },
      { slug: 'styling-nordic-knitwear-brand-guide', title: 'Nordic Knitwear & Tailored Wool OOTD', preset: 202 },
      { slug: 'styling-barbour-jacket-brand-guide', title: 'Autumn Heritage MA-1 & Denim OOTD', preset: 185 },
      { slug: 'styling-suede-jacket-brand-guide', title: 'Suede Jacket OOTD', preset: 182 },
      { slug: 'styling-off-white-denim-brand-guide', title: 'Navy Denim OOTD', preset: 179 },
      { slug: 'styling-puma-speedcat-brand-guide', title: 'PUMA Speedcat OOTD', preset: 174 },
      { slug: 'styling-trench-coat-brand-guide', title: 'Earth-Tone Trench Coat OOTD', preset: 173 },
      { slug: 'styling-brown-leather-jacket-brand-guide', title: 'Brown Leather Jacket OOTD', preset: 166 },
      { slug: 'styling-airport-carryon-brand-guide', title: 'Cozy Airport Carry-On OOTD', preset: 170 },
      { slug: 'styling-overcoat-brand-guide', title: 'Wool Overcoat OOTD', preset: 163 },
      { slug: 'styling-tabby-boots-brand-guide', title: 'Tabby Boots OOTD', preset: 160 },
      { slug: 'styling-navy-uniform-brand-guide', title: 'Navy Uniform OOTD', preset: 157 },
      { slug: 'styling-green-pants-brand-guide', title: 'Styling Green Pants OOTD', preset: 154 },
      { slug: 'styling-day-date-brand-guide', title: 'Day Date OOTD', preset: 151 },
      { slug: 'styling-navy-trousers-brand-guide', title: 'Styling Navy Trousers', preset: 148 },
      { slug: 'styling-summer-linen-brand-guide', title: 'Styling Summer Linen', preset: 145 },
    ],
  },
  {
    id: 'restocking',
    label: 'Restocking Scenes',
    tagline: 'Home snack & beverage pantry restocks — distinct textures and drinks with zero brand overlap.',
    scenes: [
      { slug: 'restocking-pantry-hydration-brand-guide', title: 'Sunday Pantry & Hydration Restocking', preset: 233 },
      { slug: 'restocking-family-pantry-snacks-brand-guide', title: 'Home Snack & Pantry Restocking', preset: 228 },
    ],
  },
  {
    id: 'empties',
    label: 'Skincare Empties',
    tagline: 'Monthly 10-step skincare pan reviews — one specialist house per dermatological step.',
    scenes: [
      { slug: 'empties-year-end-skincare-brand-guide', title: 'Year-End Skincare Empties', preset: 234 },
      { slug: 'empties-december-skincare-brand-guide', title: 'December Skincare Empties', preset: 229 },
    ],
  },
  {
    id: 'toys',
    label: 'Toy & Hobby Kits',
    tagline: 'Curated toy & collector gift bundles — building sets, model kits, die-cast, games, figures, plush, fidgets & TCG with zero brand overlap.',
    scenes: [
      { slug: 'adult-desk-fidget-toys-model-kits-brand-guide', title: '10 Fidget Toys & Model Kits for Adults', preset: 238 },
    ],
  },
]

export function sceneSeriesCount(): number {
  return SCENE_SERIES_CATEGORIES.reduce((n, c) => n + c.scenes.length, 0)
}
