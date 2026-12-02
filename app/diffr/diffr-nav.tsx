'use client'

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

// Shared top nav for the entire /diffr/* domain (rendered once in layout.tsx).
// Diffr Blue (#1B8BF5) editorial bar with centered large logo + left hamburger on mobile.
const linkStyle: React.CSSProperties = {
  fontFamily: "var(--font-syne), 'IBM Plex Sans', sans-serif",
  fontSize: 14,
  fontWeight: 600,
  letterSpacing: "0.01em",
  color: "rgba(255,255,255,0.88)",
  textDecoration: "none",
};

const showBrandOrigin =
  process.env.NEXT_PUBLIC_ENABLE_BRAND_ORIGIN_HUB === "true" ||
  process.env.NEXT_PUBLIC_ENABLE_BRAND_ORIGIN === "true";

const NAV_ITEMS = [
  { href: "/diffr/blog/scene-series", label: "Scene Series" },
  { href: "/diffr/blog", label: "Blog" },
  { href: "/diffr/start", label: "Start Guides" },
  ...(showBrandOrigin ? [{ href: "/diffr/brand-origin", label: "Brand Origin" }] : []),
  { href: "/diffr/support", label: "Support" },
];

export function DiffrNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: "#1B8BF5",
        borderBottom: "1px solid rgba(255,255,255,0.18)",
        boxShadow: "0 2px 12px rgba(27,139,245,0.18)",
      }}
      aria-label="Diffr navigation"
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 20px",
          height: 68,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "relative",
        }}
      >
        {/* Mobile Left: 3-bar hamburger */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          className="flex sm:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          style={{
            background: "transparent",
            border: "none",
            color: "#FFFFFF",
            padding: 8,
            marginLeft: -8,
            cursor: "pointer",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {menuOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <line x1="5" y1="5" x2="19" y2="19" />
              <line x1="19" y1="5" x2="5" y2="19" />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>

        {/* Wordmark — centered & larger on mobile, left-aligned on desktop */}
        <Link
          href="/diffr"
          aria-label="Diffr home"
          className="sm:static sm:translate-x-0 absolute left-1/2 -translate-x-1/2"
          style={{ display: "inline-flex", alignItems: "center", textDecoration: "none" }}
        >
          <Image
            src="/diffr-logo.png"
            alt="Diffr"
            width={345}
            height={163}
            priority
            className="h-[38px] sm:h-[34px] w-auto"
            style={{ filter: "brightness(0) invert(1)" }}
          />
        </Link>

        {/* Desktop Links + Social + CTA */}
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div className="hidden sm:flex" style={{ alignItems: "center", gap: 22 }}>
            {NAV_ITEMS.map((item) => (
              <Link key={item.href} href={item.href} className="diffr-nav-link" style={linkStyle}>
                {item.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex" style={{ alignItems: "center", gap: 14 }}>
            {[
              { href: "https://x.com/Diffr_app", label: "Diffr on X", path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
              { href: "https://www.instagram.com/diffr.app", label: "Diffr on Instagram", path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" },
              { href: "https://www.pinterest.com/diffr_app/", label: "Diffr on Pinterest", path: "M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.292 1.199-.331 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.746-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.001 12.017 24.001c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z" },
              { href: "https://www.threads.com/@diffr.app", label: "Diffr on Threads", path: "M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.781 3.631 2.695 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.358-.218-3.255-.801-1.061-.69-1.685-1.74-1.752-2.964-.065-1.193.41-2.29 1.34-3.088.886-.76 2.13-1.207 3.6-1.293a14.692 14.692 0 0 1 3.32.157c-.138-.825-.42-1.481-.81-1.93-.535-.621-1.36-.94-2.453-.95h-.034c-.857 0-2.018.27-2.766 1.453l-1.708-1.156c1.014-1.6 2.703-2.464 4.5-2.464h.045c3.067.025 4.92 1.926 5.122 5.235.115.05.227.097.34.146 1.554.756 2.659 1.83 3.196 3.107.748 1.788.815 4.713-1.578 7.077-1.832 1.81-4.075 2.63-6.876 2.65zm-1.524-9.72c-.106 0-.214.003-.323.009-1.857.104-2.97.952-2.906 2.214.067 1.319 1.524 1.934 2.926 1.858 1.29-.07 2.97-.572 3.252-3.875a10.6 10.6 0 0 0-2.949-.205z" },
            ].map((s) => (
              <a
                key={s.href}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                style={{ display: "inline-flex", color: "rgba(255,255,255,0.88)" }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={s.path} /></svg>
              </a>
            ))}
          </div>

          <a
            href="https://apps.apple.com/us/app/diffr/id6772870733?utm_source=truake&utm_medium=nav_cta&utm_campaign=app_cta"
            className="diffr-nav-cta"
            style={{
              background: "#FFFFFF",
              color: "#1B8BF5",
              padding: "7px 14px",
              borderRadius: 100,
              fontFamily: "var(--font-syne), 'IBM Plex Sans', sans-serif",
              fontSize: 12,
              fontWeight: 700,
              textDecoration: "none",
              whiteSpace: "nowrap",
            }}
          >
            Download
          </a>
        </div>
      </div>

      {/* Mobile Directory Drawer */}
      {menuOpen && (
        <div
          className="sm:hidden"
          style={{
            background: "#1577D6",
            borderTop: "1px solid rgba(255,255,255,0.16)",
            padding: "12px 24px 20px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <Link
              href="/diffr"
              onClick={() => setMenuOpen(false)}
              style={{
                padding: "11px 0",
                borderBottom: "1px solid rgba(255,255,255,0.12)",
                color: "#FFFFFF",
                fontSize: 15,
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Diffr Home
            </Link>
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                style={{
                  padding: "11px 0",
                  borderBottom: "1px solid rgba(255,255,255,0.12)",
                  color: "#FFFFFF",
                  fontSize: 15,
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
