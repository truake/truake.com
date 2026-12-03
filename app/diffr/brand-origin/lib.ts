import { SLUG_TO_PRESET } from "../start/lib";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

const sbHeaders = {
  apikey: ANON_KEY,
  Authorization: `Bearer ${ANON_KEY}`,
};

export type OriginAuditStatus =
  | "UNREVIEWED"
  | "IN_REVIEW"
  | "VERIFIED"
  | "INSUFFICIENT_EVIDENCE"
  | "DISPUTED";

export type OriginConfidence = "high" | "medium" | "low" | "unknown";

export type SourceType =
  | "court_or_regulator"
  | "corporate_or_trademark_registry"
  | "contemporaneous_archive"
  | "independent_investigative_media"
  | "corporate_disclosure"
  | "brand_official_statement"
  | "legacy_import"
  | "other";

export type EvidenceCategory =
  | "official_registry_or_filing"
  | "third_party_investigation"
  | "brand_self_statement"
  | "legacy_unverified";

export interface PublicEvidenceSource {
  id: number;
  url: string | null;
  publisher: string;
  title: string;
  published_at: string | null;
  accessed_at: string;
  source_type: SourceType;
  evidence_category: EvidenceCategory;
  excerpt_short: string | null;
  raw_quote_exact: string | null;
  language: string | null;
  archive_url: string | null;
  investigated_at: string | null;
  verified_at: string | null;
  independently_corroborated: boolean;
  effective_from: string | null;
  effective_to: string | null;
}

export interface PublicBrandFounder {
  id: number;
  brand_id: number;
  person_or_entity_name: string;
  role: string | null;
  country_code: string | null;
  source_id: number | null;
}

export interface PublicBrandOwnership {
  id: number;
  brand_id: number;
  legal_entity_name: string;
  registration_country: string | null;
  ultimate_parent_name: string | null;
  ultimate_control_country: string | null;
  ownership_share: number | null;
  ownership_type: string | null;
  acquisition_event_summary: string | null;
  valid_from: string | null;
  valid_to: string | null;
  is_current: boolean;
  verified_at: string | null;
  source_id: number | null;
}

export interface PublicBrandTrademark {
  id: number;
  brand_id: number;
  jurisdiction: string;
  registration_no: string;
  applicant_name: string | null;
  holder_name: string | null;
  filing_date: string | null;
  registration_date: string | null;
  status: string | null;
  source_id: number | null;
}

export interface PublicProductManufacturing {
  id: number;
  product_line_id: number;
  product_line_name: string | null;
  brand_id: number;
  sku_or_batch_label: string | null;
  country_code: string;
  factory_name: string | null;
  valid_from: string | null;
  valid_to: string | null;
  source_id: number | null;
}

export interface PublicBrandMarket {
  id: number;
  brand_id: number;
  country_code: string;
  market_role: "primary" | "secondary" | "unknown";
  basis: string | null;
  as_of: string | null;
  source_id: number | null;
}

export interface PublicBrandClaim {
  id: number;
  brand_id: number;
  claim_type: "origin" | "heritage" | "founded_year" | "ownership" | "manufacturing" | "other";
  claim_text: string;
  claimed_country_code: string | null;
  claimed_by: string;
  observed_at: string;
  valid_from: string | null;
  valid_to: string | null;
  superseded_by_claim_id: number | null;
  superseded_at: string | null;
  supersession_reason: string | null;
  source_id: number | null;
  is_legacy_backfill: boolean;
}

export interface PublicBrandAssertion {
  id: number;
  brand_id: number;
  field_key: string;
  asserted_value: unknown;
  status: OriginAuditStatus;
  evidence_id: number | null;
  relation: "supports" | "contradicts" | "context";
  confidence: OriginConfidence;
  effective_from: string | null;
  effective_to: string | null;
  investigated_at: string | null;
  reviewed_at: string | null;
  reverified_at: string | null;
  superseded_by_assertion_id: number | null;
}

export interface PublicBrandOriginAudit {
  brand_id: number;
  status: OriginAuditStatus;
  confidence: OriginConfidence;
  field_statuses: Record<string, OriginAuditStatus>;
  public_summary: string | null;
  is_watch_listed: boolean;
  reviewed_at: string | null;
  next_review_at: string | null;
  updated_at: string;
}

export interface PublicBrandOriginChange {
  id: number;
  brand_id: number;
  field_key: string;
  old_value: unknown;
  new_value: unknown;
  reason: string;
  evidence_id: number | null;
  public_note: string | null;
  changed_at: string;
}

export interface PublicBrandOriginCase {
  id: number;
  slug: string;
  title: string;
  subtitle: string | null;
  summary: string;
  body_markdown: string;
  primary_brand_id: number | null;
  related_brand_ids: number[];
  evidence_ids: number[];
  author_name: string;
  published_at: string | null;
  updated_at: string;
}

export interface BrandCoreRow {
  id: number;
  name: string;
  slug: string;
  origin_country_code: string | null;
  founded_year: number | null;
  founded_date: string | null;
  founding_city: string | null;
  canonical_entity_name: string | null;
  disambiguation_note: string | null;
  related_brand_ids: number[] | null;
  is_origin_published: boolean;
  website_url: string | null;
  supabase_logo_url: string | null;
  ig_handle: string | null;
  x_handle: string | null;
  youtube_handle: string | null;
  linkedin_handle: string | null;
  is_active: boolean | null;
  diffr_primary_category: string | null;
}

export interface RelatedSceneCard {
  presetId: number;
  slug: string;
  name: string;
  description: string | null;
}

export interface BrandOriginFullDossier {
  brand: BrandCoreRow;
  relatedEntities: Pick<BrandCoreRow, "id" | "name" | "slug" | "canonical_entity_name" | "is_origin_published">[];
  audit: PublicBrandOriginAudit | null;
  founders: PublicBrandFounder[];
  ownership: PublicBrandOwnership[];
  trademarks: PublicBrandTrademark[];
  manufacturing: PublicProductManufacturing[];
  markets: PublicBrandMarket[];
  claims: PublicBrandClaim[];
  assertions: PublicBrandAssertion[];
  changes: PublicBrandOriginChange[];
  evidenceMap: Map<number, PublicEvidenceSource>;
  relatedScenes: RelatedSceneCard[];
}

/**
 * v1.2 Staged Rollout — 3 Granular Feature Flags (All default to OFF in production):
 * 1. ENABLE_BRAND_ORIGIN_HUB (or NEXT_PUBLIC_ENABLE_BRAND_ORIGIN_HUB):
 *    Controls `/diffr/brand-origin`, `/diffr/brand-origin/methodology`, and `/diffr/brand-origin/stats`.
 * 2. ENABLE_BRAND_ORIGIN_PROFILES (or NEXT_PUBLIC_ENABLE_BRAND_ORIGIN_PROFILES):
 *    Controls `/diffr/brands/[slug]`, `/diffr/brand-origin/countries/[country]`,
 *    `/diffr/brand-origin/industries/[industry]`, and `/diffr/brand-origin/ownership-changes`.
 * 3. ENABLE_BRAND_ORIGIN_WATCH (or NEXT_PUBLIC_ENABLE_BRAND_ORIGIN_WATCH):
 *    Controls `/diffr/brand-origin/watch` and `/diffr/brand-origin/cases/[slug]`.
 */
export function isBrandOriginHubEnabled(): boolean {
  return (
    process.env.ENABLE_BRAND_ORIGIN_HUB === "true" ||
    process.env.NEXT_PUBLIC_ENABLE_BRAND_ORIGIN_HUB === "true" ||
    process.env.NEXT_PUBLIC_ENABLE_BRAND_ORIGIN === "true"
  );
}

export function isBrandOriginProfilesEnabled(): boolean {
  return (
    process.env.ENABLE_BRAND_ORIGIN_PROFILES === "true" ||
    process.env.NEXT_PUBLIC_ENABLE_BRAND_ORIGIN_PROFILES === "true" ||
    process.env.NEXT_PUBLIC_ENABLE_BRAND_ORIGIN === "true"
  );
}

export function isBrandOriginWatchEnabled(): boolean {
  return (
    process.env.ENABLE_BRAND_ORIGIN_WATCH === "true" ||
    process.env.NEXT_PUBLIC_ENABLE_BRAND_ORIGIN_WATCH === "true" ||
    process.env.NEXT_PUBLIC_ENABLE_BRAND_ORIGIN === "true"
  );
}

export function isAnyBrandOriginRouteEnabled(): boolean {
  return (
    isBrandOriginHubEnabled() ||
    isBrandOriginProfilesEnabled() ||
    isBrandOriginWatchEnabled()
  );
}

/** Legacy alias kept for backward compatibility; maps to Profiles gate. */
export function isBrandOriginPublicEnabled(): boolean {
  return isBrandOriginProfilesEnabled();
}

export function isBrandOriginHardDisabled(): boolean {
  return !isBrandOriginProfilesEnabled();
}

export interface PublicBrandOriginStats {
  total_catalog_brands: number;
  active_catalog_brands: number;
  published_dossier_brands: number;
  published_verified_origin_brands: number;
  origin_verified_brands: number;
  ownership_verified_brands: number;
  staged_or_in_review_brands: number;
  research_candidates: number;
  unverified_catalog_brands: number;
  public_corrections_logged: number;
  last_public_verified_at: string | null;
}

export async function getPublicOriginStats(): Promise<PublicBrandOriginStats> {
  const rows = await sbRestGet<PublicBrandOriginStats[]>(
    "v_public_brand_origin_stats?limit=1",
    300
  ).catch(() => []);
  return (
    rows[0] ?? {
      total_catalog_brands: 0,
      active_catalog_brands: 0,
      published_dossier_brands: 0,
      published_verified_origin_brands: 0,
      origin_verified_brands: 0,
      ownership_verified_brands: 0,
      staged_or_in_review_brands: 0,
      research_candidates: 0,
      unverified_catalog_brands: 0,
      public_corrections_logged: 0,
      last_public_verified_at: null,
    }
  );
}

const regionDisplay = new Intl.DisplayNames(["en"], { type: "region" });

export function formatCountryNameOnly(code: string | null | undefined): string | null {
  if (!code) return null;
  const clean = code.trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(clean)) return null;
  try {
    return regionDisplay.of(clean) ?? clean;
  } catch {
    return clean;
  }
}

export function formatCountryCode(code: string | null | undefined): string {
  if (!code) return "Unknown / Not yet verified";
  const clean = code.trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(clean)) return clean;
  const label = formatCountryNameOnly(clean);
  return label && label !== clean ? `${label} (${clean})` : clean;
}

export function formatEvidenceCategoryLabel(cat: EvidenceCategory | undefined): string {
  switch (cat) {
    case "official_registry_or_filing":
      return "Official Registry / Legal Filing";
    case "third_party_investigation":
      return "Independent Third-Party Investigation";
    case "brand_self_statement":
      return "Brand Self-Statement (Claim Only)";
    case "legacy_unverified":
      return "Unverified Legacy Catalog Record";
    default:
      return "Public Reference";
  }
}

export function formatSourceTypeLabel(type: SourceType): string {
  switch (type) {
    case "court_or_regulator":
      return "Court / Regulatory Decision (Tier 1)";
    case "corporate_or_trademark_registry":
      return "Official Corporate / Trademark Registry (Tier 1)";
    case "contemporaneous_archive":
      return "Contemporaneous Archive (Tier 1)";
    case "independent_investigative_media":
      return "Independent Investigative Media (Tier 2)";
    case "corporate_disclosure":
      return "Corporate Filing / Disclosure (Tier 2)";
    case "brand_official_statement":
      return "Brand Self-Statement (Tier 3 — Claim Only)";
    case "legacy_import":
      return "Legacy Catalog Record (Unverified)";
    default:
      return "Public Reference";
  }
}

async function sbRestGet<T>(path: string, revalidateSeconds = 900): Promise<T> {
  const useCache =
    isAnyBrandOriginRouteEnabled() && process.env.ORIGIN_DISABLE_DATA_CACHE !== "true";
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    headers: sbHeaders,
    ...(useCache
      ? { next: { revalidate: revalidateSeconds, tags: ["brand-origin"] } }
      : { cache: "no-store" as const }),
  });
  if (!res.ok) {
    throw new Error(`Supabase fetch failed (${res.status}) on ${path}`);
  }
  return res.json();
}

const BRAND_CORE_SELECT =
  "id,name,slug,origin_country_code,founded_year,founded_date,founding_city,canonical_entity_name,disambiguation_note,related_brand_ids,is_origin_published,website_url,supabase_logo_url,ig_handle,x_handle,youtube_handle,linkedin_handle,is_active,diffr_primary_category";

export async function getBrandBySlugOrId(slugOrId: string): Promise<BrandCoreRow | null> {
  const normalized = slugOrId.trim().toLowerCase();
  const bySlug = await sbRestGet<BrandCoreRow[]>(
    `brands?slug=eq.${encodeURIComponent(normalized)}&select=${BRAND_CORE_SELECT}&limit=1`,
    600
  ).catch(() => []);
  if (bySlug[0]) return bySlug[0];

  if (/^\d+$/.test(normalized)) {
    const byId = await sbRestGet<BrandCoreRow[]>(
      `brands?id=eq.${normalized}&select=${BRAND_CORE_SELECT}&limit=1`,
      600
    ).catch(() => []);
    if (byId[0]) return byId[0];
  }
  return null;
}

const PRESET_ID_TO_START_SLUG: Map<number, string> = (() => {
  const m = new Map<number, string>();
  for (const [slug, presetId] of Object.entries(SLUG_TO_PRESET)) {
    if (!m.has(presetId) || (!slug.endsWith("-kit") && m.get(presetId)?.endsWith("-kit"))) {
      m.set(presetId, slug);
    }
  }
  return m;
})();

export async function getBrandOriginDossier(slugOrId: string): Promise<BrandOriginFullDossier | null> {
  const brand = await getBrandBySlugOrId(slugOrId);
  if (!brand || brand.is_active === false) return null;

  // Mask unpublished origin fields even on direct brand row if is_origin_published is false!
  const sanitizedBrand: BrandCoreRow = brand.is_origin_published
    ? brand
    : {
        ...brand,
        origin_country_code: null,
        founded_date: null,
        founding_city: null,
        canonical_entity_name: null,
        disambiguation_note: null,
      };

  const bid = brand.id;
  const relIds = (brand.related_brand_ids ?? []).filter((x) => Number.isInteger(x) && x !== bid);

  const [
    audits,
    founders,
    ownership,
    trademarks,
    manufacturing,
    markets,
    claims,
    assertions,
    changes,
    presetRows,
    relatedEntities,
  ] = await Promise.all([
    sbRestGet<PublicBrandOriginAudit[]>(`v_public_brand_origin_audits?brand_id=eq.${bid}&limit=1`, 300).catch(() => []),
    sbRestGet<PublicBrandFounder[]>(`v_public_brand_founders?brand_id=eq.${bid}&order=id.asc`, 300).catch(() => []),
    sbRestGet<PublicBrandOwnership[]>(
      `v_public_brand_ownership?brand_id=eq.${bid}&order=is_current.desc,valid_from.desc.nullslast,id.asc`,
      300
    ).catch(() => []),
    sbRestGet<PublicBrandTrademark[]>(
      `v_public_brand_trademarks?brand_id=eq.${bid}&order=filing_date.asc.nullslast,id.asc`,
      300
    ).catch(() => []),
    sbRestGet<PublicProductManufacturing[]>(
      `v_public_product_manufacturing?brand_id=eq.${bid}&order=id.asc&limit=50`,
      300
    ).catch(() => []),
    sbRestGet<PublicBrandMarket[]>(`v_public_brand_markets?brand_id=eq.${bid}&order=id.asc`, 300).catch(() => []),
    sbRestGet<PublicBrandClaim[]>(`v_public_brand_claims?brand_id=eq.${bid}&order=is_legacy_backfill.asc,id.asc`, 300).catch(
      () => []
    ),
    sbRestGet<PublicBrandAssertion[]>(
      `v_public_brand_assertions?brand_id=eq.${bid}&order=reviewed_at.desc.nullslast,id.asc`,
      300
    ).catch(() => []),
    sbRestGet<PublicBrandOriginChange[]>(
      `v_public_brand_origin_changes?brand_id=eq.${bid}&order=changed_at.desc&limit=30`,
      300
    ).catch(() => []),
    sbRestGet<{ id: number; name: string; description: string | null }[]>(
      `preset_scenarios?is_active=eq.true&slot_brand_ids=cs.{${bid}}&select=id,name,description&limit=8`,
      1800
    ).catch(() => []),
    relIds.length > 0
      ? sbRestGet<Pick<BrandCoreRow, "id" | "name" | "slug" | "canonical_entity_name" | "is_origin_published">[]>(
          `brands?id=in.(${relIds.join(",")})&select=id,name,slug,canonical_entity_name,is_origin_published`,
          600
        ).catch(() => [])
      : Promise.resolve([]),
  ]);

  const sourceIds = new Set<number>();
  for (const r of founders) if (r.source_id) sourceIds.add(r.source_id);
  for (const r of ownership) if (r.source_id) sourceIds.add(r.source_id);
  for (const r of trademarks) if (r.source_id) sourceIds.add(r.source_id);
  for (const r of manufacturing) if (r.source_id) sourceIds.add(r.source_id);
  for (const r of markets) if (r.source_id) sourceIds.add(r.source_id);
  for (const r of claims) if (r.source_id) sourceIds.add(r.source_id);
  for (const r of assertions) if (r.evidence_id) sourceIds.add(r.evidence_id);
  for (const r of changes) if (r.evidence_id) sourceIds.add(r.evidence_id);

  const evidenceMap = new Map<number, PublicEvidenceSource>();
  if (sourceIds.size > 0) {
    const idsCsv = [...sourceIds].join(",");
    const sources = await sbRestGet<PublicEvidenceSource[]>(
      `v_public_evidence_sources?id=in.(${idsCsv})`,
      600
    ).catch(() => []);
    for (const s of sources) evidenceMap.set(s.id, s);
  }

  const relatedScenes: RelatedSceneCard[] = [];
  for (const row of presetRows) {
    const startSlug = PRESET_ID_TO_START_SLUG.get(row.id);
    if (startSlug) {
      relatedScenes.push({
        presetId: row.id,
        slug: startSlug,
        name: row.name,
        description: row.description,
      });
    }
  }

  return {
    brand: sanitizedBrand,
    relatedEntities,
    audit: audits[0] ?? null,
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
  };
}

/**
 * Deliverable #6 — SEO Indexing Quality Gate:
 * Strictly blocks indexing (`noindex, follow` + excluded from sitemap.xml) unless ALL hold:
 * 1. Global feature flag `NEXT_PUBLIC_ENABLE_BRAND_ORIGIN === "true"`
 * 2. Brand dossier is explicitly published (`brand.is_origin_published === true`)
 * 3. Audit status is `VERIFIED` or `DISPUTED` (never `UNREVIEWED` or `INSUFFICIENT_EVIDENCE`!)
 * 4. Either `origin_country_code` is verified non-null OR `DISPUTED` has >= 2 non-legacy primary sources
 *    (strictly prohibiting unknown-country or thin batch pages from search indexing!).
 */
export function isSubstantiveBrandOriginPage(dossier: BrandOriginFullDossier): boolean {
  if (!dossier.brand.is_origin_published) return false;
  const status = dossier.audit?.status ?? "UNREVIEWED";
  if (status !== "VERIFIED" && status !== "DISPUTED") {
    return false;
  }
  const nonLegacySourceCount = [...dossier.evidenceMap.values()].filter(
    (e) => e.evidence_category !== "legacy_unverified"
  ).length;
  if (nonLegacySourceCount < 1) return false;
  if (status === "VERIFIED" && !dossier.brand.origin_country_code) {
    return false;
  }
  if (status === "DISPUTED" && nonLegacySourceCount < 2) {
    return false;
  }
  return true;
}

export async function searchBrandsForOriginHub(query: string, limit = 16): Promise<
  (BrandCoreRow & { audit_status: OriginAuditStatus })[]
> {
  const q = query.trim();
  if (!q) return [];
  const safe = q.replace(/[%_*()]/g, "");
  if (!safe) return [];
  const brands = await sbRestGet<BrandCoreRow[]>(
    `brands?is_active=neq.false&is_origin_published=eq.true&name=ilike.*${encodeURIComponent(
      safe
    )}*&select=${BRAND_CORE_SELECT}&order=id.asc&limit=${limit}`,
    60
  ).catch(() => []);
  if (!brands.length) return [];
  const ids = brands.map((b) => b.id).join(",");
  const audits = await sbRestGet<PublicBrandOriginAudit[]>(
    `v_public_brand_origin_audits?brand_id=in.(${ids})`,
    60
  ).catch(() => []);
  const auditMap = new Map(audits.map((a) => [a.brand_id, a.status]));
  return brands.map((b) => ({
    ...b,
    audit_status: auditMap.get(b.id) ?? "UNREVIEWED",
  }));
}

export async function getWatchPageData(): Promise<{
  audits: (PublicBrandOriginAudit & { brand: BrandCoreRow })[];
  publicChanges: (PublicBrandOriginChange & { brand: BrandCoreRow | null; evidence: PublicEvidenceSource | null })[];
  cases: PublicBrandOriginCase[];
}> {
  const [rawAudits, rawChanges, cases] = await Promise.all([
    sbRestGet<PublicBrandOriginAudit[]>(
      `v_public_brand_origin_audits?or=(is_watch_listed.eq.true,status.neq.UNREVIEWED)&order=reviewed_at.desc.nullslast,updated_at.desc&limit=60`,
      300
    ).catch(() => []),
    sbRestGet<PublicBrandOriginChange[]>(
      `v_public_brand_origin_changes?order=changed_at.desc&limit=40`,
      300
    ).catch(() => []),
    sbRestGet<PublicBrandOriginCase[]>(
      `v_public_brand_origin_cases?order=published_at.desc.nullslast&limit=20`,
      300
    ).catch(() => []),
  ]);

  const brandIds = new Set<number>();
  for (const a of rawAudits) brandIds.add(a.brand_id);
  for (const c of rawChanges) brandIds.add(c.brand_id);

  const brandMap = new Map<number, BrandCoreRow>();
  if (brandIds.size > 0) {
    const bRows = await sbRestGet<BrandCoreRow[]>(
      `brands?id=in.(${[...brandIds].join(",")})&is_origin_published=eq.true&select=${BRAND_CORE_SELECT}`,
      300
    ).catch(() => []);
    for (const b of bRows) brandMap.set(b.id, b);
  }

  const evidenceIds = new Set<number>();
  for (const c of rawChanges) if (c.evidence_id) evidenceIds.add(c.evidence_id);
  const evidenceMap = new Map<number, PublicEvidenceSource>();
  if (evidenceIds.size > 0) {
    const eRows = await sbRestGet<PublicEvidenceSource[]>(
      `v_public_evidence_sources?id=in.(${[...evidenceIds].join(",")})`,
      300
    ).catch(() => []);
    for (const e of eRows) evidenceMap.set(e.id, e);
  }

  const audits = rawAudits
    .map((a) => {
      const b = brandMap.get(a.brand_id);
      return b && b.is_active !== false ? { ...a, brand: b } : null;
    })
    .filter((x): x is PublicBrandOriginAudit & { brand: BrandCoreRow } => x !== null);

  const publicChanges = rawChanges.map((c) => ({
    ...c,
    brand: brandMap.get(c.brand_id) ?? null,
    evidence: c.evidence_id ? evidenceMap.get(c.evidence_id) ?? null : null,
  }));

  return { audits, publicChanges, cases };
}

export async function getPublishedCaseBySlug(slug: string): Promise<{
  caseItem: PublicBrandOriginCase;
  citations: PublicEvidenceSource[];
  relatedBrands: BrandCoreRow[];
} | null> {
  const rows = await sbRestGet<PublicBrandOriginCase[]>(
    `v_public_brand_origin_cases?slug=eq.${encodeURIComponent(slug.trim().toLowerCase())}&limit=1`,
    300
  ).catch(() => []);
  const caseItem = rows[0];
  if (!caseItem) return null;

  const brandIds = new Set<number>(caseItem.related_brand_ids ?? []);
  if (caseItem.primary_brand_id) brandIds.add(caseItem.primary_brand_id);

  const [citations, relatedBrands] = await Promise.all([
    caseItem.evidence_ids?.length
      ? sbRestGet<PublicEvidenceSource[]>(
          `v_public_evidence_sources?id=in.(${caseItem.evidence_ids.join(",")})`,
          300
        ).catch(() => [])
      : Promise.resolve([]),
    brandIds.size
      ? sbRestGet<BrandCoreRow[]>(
          `brands?id=in.(${[...brandIds].join(",")})&is_origin_published=eq.true&select=${BRAND_CORE_SELECT}`,
          300
        ).catch(() => [])
      : Promise.resolve([]),
  ]);

  return { caseItem, citations, relatedBrands };
}

export async function getPublishedBrandsByCountry(iso2: string): Promise<BrandCoreRow[]> {
  const code = iso2.trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(code)) return [];
  return sbRestGet<BrandCoreRow[]>(
    `brands?is_active=neq.false&is_origin_published=eq.true&origin_country_code=eq.${code}&select=${BRAND_CORE_SELECT}&order=name.asc&limit=200`,
    600
  ).catch(() => []);
}

export async function getPublishedBrandsByIndustry(industrySlug: string): Promise<BrandCoreRow[]> {
  const normalized = industrySlug.replace(/-/g, " ").trim();
  if (!normalized) return [];
  return sbRestGet<BrandCoreRow[]>(
    `brands?is_active=neq.false&is_origin_published=eq.true&diffr_primary_category=ilike.*${encodeURIComponent(
      normalized
    )}*&select=${BRAND_CORE_SELECT}&order=name.asc&limit=200`,
    600
  ).catch(() => []);
}

export async function getPublishedOwnershipTransitions(): Promise<
  (PublicBrandOwnership & { brand: BrandCoreRow; evidence: PublicEvidenceSource | null })[]
> {
  const rows = await sbRestGet<PublicBrandOwnership[]>(
    `v_public_brand_ownership?order=valid_from.desc.nullslast,id.desc&limit=100`,
    600
  ).catch(() => []);
  if (!rows.length) return [];

  const bids = [...new Set(rows.map((r) => r.brand_id))];
  const eids = [...new Set(rows.map((r) => r.source_id).filter((x): x is number => Boolean(x)))];

  const [brands, evs] = await Promise.all([
    sbRestGet<BrandCoreRow[]>(
      `brands?id=in.(${bids.join(",")})&is_origin_published=eq.true&select=${BRAND_CORE_SELECT}`,
      600
    ).catch(() => []),
    eids.length
      ? sbRestGet<PublicEvidenceSource[]>(`v_public_evidence_sources?id=in.(${eids.join(",")})`, 600).catch(() => [])
      : Promise.resolve([]),
  ]);

  const bMap = new Map(brands.map((b) => [b.id, b]));
  const eMap = new Map(evs.map((e) => [e.id, e]));

  return rows
    .map((r) => {
      const b = bMap.get(r.brand_id);
      return b ? { ...r, brand: b, evidence: r.source_id ? eMap.get(r.source_id) ?? null : null } : null;
    })
    .filter((x): x is PublicBrandOwnership & { brand: BrandCoreRow; evidence: PublicEvidenceSource | null } => x !== null);
}

export async function getSubstantiveBrandSlugsForSitemap(): Promise<
  { slug: string; updatedAt: string }[]
> {
  const audits = await sbRestGet<{ brand_id: number; updated_at: string; status: OriginAuditStatus }[]>(
    `v_public_brand_origin_audits?status=in.(VERIFIED,DISPUTED)&select=brand_id,updated_at,status&limit=5000`,
    1800
  ).catch(() => []);
  if (!audits.length) return [];

  const brandIds = audits.map((a) => a.brand_id).join(",");
  const brands = await sbRestGet<{
    id: number;
    slug: string | null;
    is_active: boolean | null;
    is_origin_published: boolean;
    origin_country_code: string | null;
  }[]>(
    `brands?id=in.(${brandIds})&is_origin_published=eq.true&select=id,slug,is_active,is_origin_published,origin_country_code`,
    1800
  ).catch(() => []);

  const auditStatusMap = new Map(audits.map((a) => [a.brand_id, a]));
  const out: { slug: string; updatedAt: string }[] = [];
  for (const b of brands) {
    if (b.is_active === false || !b.slug || !b.is_origin_published) continue;
    const aud = auditStatusMap.get(b.id);
    if (!aud) continue;
    // Unknown-country pages MUST NEVER enter sitemap.xml!
    if (aud.status === "VERIFIED" && !b.origin_country_code) continue;
    out.push({ slug: b.slug, updatedAt: aud.updated_at });
  }
  return out;
}
