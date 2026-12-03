import crypto from "crypto";
import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

const NO_STORE_HEADERS = {
  "Cache-Control": "private, no-store, no-cache, max-age=0, must-revalidate",
  "X-Robots-Tag": "noindex, nofollow",
};

export async function POST(req: NextRequest) {
  const secret = process.env.ORIGIN_CORRECTION_HMAC_SECRET?.trim();
  if (!secret || secret.length < 32) {
    return NextResponse.json(
      { error: "Revalidation secret not configured." },
      { status: 503, headers: NO_STORE_HEADERS }
    );
  }

  const authHeader = req.headers.get("authorization") ?? "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
  const a = Buffer.from(token);
  const b = Buffer.from(secret);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return NextResponse.json(
      { error: "Unauthorized." },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  let slug: string | null = null;
  try {
    const body = (await req.json()) as { slug?: unknown };
    if (typeof body?.slug === "string" && body.slug.trim()) {
      slug = body.slug.trim().toLowerCase();
    }
  } catch {
    // Optional JSON body
  }

  revalidateTag("brand-origin", { expire: 0 });
  revalidatePath("/sitemap.xml");
  revalidatePath("/diffr/brand-origin");
  revalidatePath("/diffr/brand-origin/stats");
  revalidatePath("/diffr/brand-origin/watch");
  if (slug) {
    revalidatePath(`/diffr/brands/${slug}`);
  }

  return NextResponse.json(
    { revalidated: true, slug, at: new Date().toISOString() },
    { status: 200, headers: NO_STORE_HEADERS }
  );
}
