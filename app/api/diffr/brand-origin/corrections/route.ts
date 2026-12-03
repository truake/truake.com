import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { isAnyBrandOriginRouteEnabled } from "../../../../diffr/brand-origin/lib";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

const NO_STORE_HEADERS = {
  "Cache-Control": "private, no-store, no-cache, max-age=0, must-revalidate",
  "X-Robots-Tag": "noindex, nofollow",
};

const ALLOWED_FIELDS = new Set([
  "origin_country_code",
  "founded_year",
  "founders",
  "current_owner",
  "trademarks",
  "manufacturing",
  "primary_markets",
  "entity_disambiguation",
  "other",
]);

const ALLOWED_ROLES = new Set([
  "consumer",
  "brand_representative",
  "researcher_journalist",
  "legal_counsel",
  "other",
]);

export async function POST(req: NextRequest) {
  // 1. Fail closed when all Brand Origin public flags are disabled
  if (!isAnyBrandOriginRouteEnabled()) {
    return NextResponse.json(
      { error: "Brand Origin public submissions are not yet enabled." },
      { status: 404, headers: NO_STORE_HEADERS }
    );
  }

  // 2. v1.2 Security Final Gate: Fail closed if server rate-limit salt or HMAC secret is missing!
  //    Default fallback salts are strictly prohibited.
  const rateLimitSalt = process.env.ORIGIN_RATE_LIMIT_SALT?.trim();
  const serverHmacSecret = process.env.ORIGIN_CORRECTION_HMAC_SECRET?.trim();
  if (!rateLimitSalt || rateLimitSalt.length < 16 || !serverHmacSecret || serverHmacSecret.length < 32) {
    return NextResponse.json(
      { error: "Correction service is temporarily unavailable (security configuration missing)." },
      { status: 503, headers: NO_STORE_HEADERS }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  // Honeypot trap
  if (typeof body.company_website_hp === "string" && body.company_website_hp.trim() !== "") {
    return NextResponse.json({ ok: true }, { status: 200, headers: NO_STORE_HEADERS });
  }

  const fieldKey = typeof body.field_key === "string" ? body.field_key.trim() : "";
  if (!ALLOWED_FIELDS.has(fieldKey)) {
    return NextResponse.json(
      { error: "Invalid field selection." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const submitterRole =
    typeof body.submitter_role === "string" && ALLOWED_ROLES.has(body.submitter_role)
      ? body.submitter_role
      : "consumer";

  const proposedCorrection =
    typeof body.proposed_correction === "string"
      ? body.proposed_correction.replace(/\0/g, "").trim()
      : "";
  if (proposedCorrection.length < 15 || proposedCorrection.length > 4000) {
    return NextResponse.json(
      { error: "Correction details must be between 15 and 4,000 characters." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const rawUrls = Array.isArray(body.evidence_urls) ? body.evidence_urls : [];
  if (rawUrls.length > 10) {
    return NextResponse.json(
      { error: "At most 10 evidence URLs may be submitted per report." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const evidenceUrls: string[] = [];
  for (const item of rawUrls) {
    if (typeof item !== "string") continue;
    const trimmed = item.trim();
    if (!trimmed) continue;
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
        return NextResponse.json(
          { error: "Evidence URLs must start with http:// or https://." },
          { status: 400, headers: NO_STORE_HEADERS }
        );
      }
      evidenceUrls.push(parsed.toString());
    } catch {
      return NextResponse.json(
        { error: `Invalid URL format: ${trimmed.slice(0, 80)}` },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }
  }

  let contactEmail: string | null = null;
  if (typeof body.contact_email === "string" && body.contact_email.trim() !== "") {
    const email = body.contact_email.trim();
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Invalid email address." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }
    contactEmail = email;
  }

  const brandId =
    typeof body.brand_id === "number" && Number.isInteger(body.brand_id) && body.brand_id > 0
      ? body.brand_id
      : null;
  const brandSlug =
    typeof body.brand_slug === "string" && body.brand_slug.trim()
      ? body.brand_slug.trim().slice(0, 120)
      : null;

  // Compute trusted server-side client fingerprint & HMAC signature
  const rawIp =
    req.headers.get("cf-connecting-ip")?.trim() ||
    req.headers.get("x-real-ip")?.trim() ||
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown";

  const ipHash = crypto
    .createHash("sha256")
    .update(`${rateLimitSalt}:${rawIp.toLowerCase()}`)
    .digest("hex");

  const timestamp = Math.floor(Date.now() / 1000);
  const canonicalMsg = `${timestamp}:${ipHash}:${brandId ?? 0}:${fieldKey}`;
  const hmacSig = crypto
    .createHmac("sha256", serverHmacSecret)
    .update(canonicalMsg)
    .digest("hex");

  const rpcRes = await fetch(
    `${SUPABASE_URL}/rest/v1/rpc/submit_brand_origin_correction_trusted`,
    {
      method: "POST",
      headers: {
        apikey: ANON_KEY,
        Authorization: `Bearer ${ANON_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        p_timestamp: timestamp,
        p_ip_hash: ipHash,
        p_hmac_sig: hmacSig,
        p_brand_id: brandId,
        p_brand_slug: brandSlug,
        p_field_key: fieldKey,
        p_submitter_role: submitterRole,
        p_proposed_correction: proposedCorrection,
        p_evidence_urls: evidenceUrls,
        p_contact_email: contactEmail,
      }),
    }
  );

  if (!rpcRes.ok) {
    const errPayload = await rpcRes.json().catch(() => ({}));
    const msg = String(errPayload?.message || "");
    if (msg.includes("RATE_LIMIT_EXCEEDED")) {
      return NextResponse.json(
        { error: "Rate limit exceeded. Please wait 10 minutes before submitting again." },
        { status: 429, headers: NO_STORE_HEADERS }
      );
    }
    return NextResponse.json(
      { error: "Submission rejected by validation policy." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  return NextResponse.json({ ok: true }, { status: 201, headers: NO_STORE_HEADERS });
}
