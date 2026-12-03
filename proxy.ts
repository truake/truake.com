import { NextRequest, NextResponse } from "next/server";
import {
  isBrandOriginHubEnabled,
  isBrandOriginProfilesEnabled,
  isBrandOriginWatchEnabled,
} from "./app/diffr/brand-origin/lib";

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  let enabled = true;
  if (
    pathname === "/diffr/brand-origin" ||
    pathname === "/diffr/brand-origin/methodology" ||
    pathname === "/diffr/brand-origin/stats"
  ) {
    enabled = isBrandOriginHubEnabled();
  } else if (
    pathname === "/diffr/brand-origin/watch" ||
    pathname.startsWith("/diffr/brand-origin/cases/")
  ) {
    enabled = isBrandOriginWatchEnabled();
  } else if (
    pathname.startsWith("/diffr/brands/") ||
    pathname.startsWith("/diffr/brand-origin/countries/") ||
    pathname.startsWith("/diffr/brand-origin/industries/") ||
    pathname === "/diffr/brand-origin/ownership-changes"
  ) {
    enabled = isBrandOriginProfilesEnabled();
  }

  const res = NextResponse.next();
  if (!enabled) {
    res.headers.set(
      "Cache-Control",
      "private, no-store, no-cache, max-age=0, must-revalidate"
    );
    res.headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  return res;
}

export const config = {
  matcher: [
    "/diffr/brand-origin",
    "/diffr/brand-origin/:path*",
    "/diffr/brands/:path*",
  ],
};
