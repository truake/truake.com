"use client";

import React, { useEffect, useState } from "react";
import { track } from "@vercel/analytics";
import type { OriginAuditStatus, OriginConfidence } from "./lib";

export const ORIGIN_COLORS = {
  bg: "#F0EBE3",
  card: "#F8F5F1",
  white: "#FFFFFF",
  text: "#2A2620",
  t80: "rgba(42,38,32,0.82)",
  t60: "rgba(42,38,32,0.62)",
  t45: "rgba(42,38,32,0.45)",
  border: "rgba(42,38,32,0.12)",
  blue: "#1B8BF5",
  orange: "#F0522C",
  greenBg: "#E6F4EC",
  greenText: "#135E38",
  amberBg: "#FDF2DC",
  amberText: "#7C4D06",
  slateBg: "#EAE6DF",
  slateText: "#4A443B",
  disputeBg: "#FCEBE6",
  disputeText: "#8F2D14",
} as const;

export function StatusBadge({ status }: { status: OriginAuditStatus }) {
  const map: Record<
    OriginAuditStatus,
    { label: string; bg: string; color: string; border: string }
  > = {
    VERIFIED: {
      label: "Verified Assertion",
      bg: ORIGIN_COLORS.greenBg,
      color: ORIGIN_COLORS.greenText,
      border: "rgba(19,94,56,0.22)",
    },
    DISPUTED: {
      label: "Disputed / Conflicting Evidence",
      bg: ORIGIN_COLORS.disputeBg,
      color: ORIGIN_COLORS.disputeText,
      border: "rgba(143,45,20,0.24)",
    },
    IN_REVIEW: {
      label: "In Editorial Review",
      bg: "#E5F0FD",
      color: "#0E4F96",
      border: "rgba(14,79,150,0.22)",
    },
    INSUFFICIENT_EVIDENCE: {
      label: "Insufficient Public Evidence",
      bg: ORIGIN_COLORS.amberBg,
      color: ORIGIN_COLORS.amberText,
      border: "rgba(124,77,6,0.24)",
    },
    UNREVIEWED: {
      label: "Unreviewed",
      bg: ORIGIN_COLORS.slateBg,
      color: ORIGIN_COLORS.slateText,
      border: "rgba(74,68,59,0.20)",
    },
  };
  const cfg = map[status] ?? map.UNREVIEWED;
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "3px 10px",
        borderRadius: 999,
        fontSize: 11,
        fontFamily: "var(--font-mono), monospace",
        fontWeight: 600,
        letterSpacing: "0.03em",
        textTransform: "uppercase",
        background: cfg.bg,
        color: cfg.color,
        border: `1px solid ${cfg.border}`,
      }}
    >
      {cfg.label}
    </span>
  );
}

export function ConfidencePill({ confidence }: { confidence: OriginConfidence }) {
  return (
    <span
      style={{
        display: "inline-block",
        padding: "2px 8px",
        borderRadius: 6,
        fontSize: 11,
        fontFamily: "var(--font-mono), monospace",
        background: "rgba(42,38,32,0.06)",
        color: ORIGIN_COLORS.t60,
      }}
    >
      confidence: {confidence}
    </span>
  );
}

export function BrandOriginTelemetry({
  brandId,
  brandSlug,
  status,
}: {
  brandId: number;
  brandSlug: string;
  status: OriginAuditStatus;
}) {
  useEffect(() => {
    track("brand_origin_profile_view", {
      brand_id: brandId,
      brand_slug: brandSlug,
      status,
    });
  }, [brandId, brandSlug, status]);
  return null;
}

export function TrackedSourceLink({
  href,
  brandSlug,
  sourceId,
  children,
}: {
  href: string;
  brandSlug?: string;
  sourceId?: number;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        track("brand_origin_source_click", {
          brand_slug: brandSlug ?? "hub",
          source_id: sourceId ?? 0,
          url: href.slice(0, 180),
        });
      }}
      style={{
        color: ORIGIN_COLORS.blue,
        textDecoration: "underline",
        textUnderlineOffset: 3,
        wordBreak: "break-word",
      }}
    >
      {children}
    </a>
  );
}

export function TrackedAppStoreOriginCta({
  brandSlug,
}: {
  brandSlug: string;
}) {
  const url = `https://apps.apple.com/us/app/diffr/id6772870733?utm_source=truake&utm_medium=brand_origin&utm_campaign=${encodeURIComponent(
    brandSlug
  )}`;
  return (
    <a
      href={url}
      onClick={() => {
        track("brand_origin_appstore_click", { brand_slug: brandSlug });
      }}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        background: ORIGIN_COLORS.blue,
        color: "#FFFFFF",
        padding: "11px 22px",
        borderRadius: 999,
        fontWeight: 700,
        fontSize: 14,
        textDecoration: "none",
      }}
    >
      Explore Verified Lineups in Diffr iOS App
    </a>
  );
}

const FIELD_OPTIONS = [
  { value: "origin_country_code", label: "Founded in (Origin Country / City)" },
  { value: "founded_year", label: "Founded Year / Date" },
  { value: "founders", label: "Founder(s)" },
  { value: "current_owner", label: "Current Legal Owner / Ultimate Control" },
  { value: "trademarks", label: "Trademark Registration Record" },
  { value: "manufacturing", label: "SKU / Product Manufacturing Country" },
  { value: "primary_markets", label: "Primary Operating Markets" },
  { value: "other", label: "Other Factual Correction" },
];

export function ReportCorrectionForm({
  brandId,
  brandSlug,
  brandName,
}: {
  brandId?: number;
  brandSlug?: string;
  brandName?: string;
}) {
  const [fieldKey, setFieldKey] = useState("origin_country_code");
  const [submitterRole, setSubmitterRole] = useState("consumer");
  const [proposedCorrection, setProposedCorrection] = useState("");
  const [evidenceUrlsText, setEvidenceUrlsText] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [websiteTrap, setWebsiteTrap] = useState(""); // honeypot
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; msg: string } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setResult(null);
    try {
      const urls = evidenceUrlsText
        .split(/[\n,\s]+/)
        .map((s) => s.trim())
        .filter(Boolean);

      const res = await fetch("/api/diffr/brand-origin/corrections", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          brand_id: brandId ?? null,
          brand_slug: brandSlug ?? null,
          field_key: fieldKey,
          submitter_role: submitterRole,
          proposed_correction: proposedCorrection,
          evidence_urls: urls,
          contact_email: contactEmail.trim() || null,
          company_website_hp: websiteTrap,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setResult({
          ok: false,
          msg: data.error || "Unable to submit correction. Please check your input and try again.",
        });
      } else {
        track("brand_origin_correction_submit", {
          brand_slug: brandSlug ?? "general",
          field_key: fieldKey,
          role: submitterRole,
        });
        setResult({
          ok: true,
          msg: "Thank you. Your correction and source links have been queued for human editorial review. Verified updates are published to the public changelog.",
        });
        setProposedCorrection("");
        setEvidenceUrlsText("");
      }
    } catch {
      setResult({ ok: false, msg: "Network error while submitting your report." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        background: ORIGIN_COLORS.card,
        border: `1px solid ${ORIGIN_COLORS.border}`,
        borderRadius: 16,
        padding: 24,
        display: "grid",
        gap: 16,
      }}
    >
      <div>
        <div
          style={{
            fontFamily: "var(--font-mono), monospace",
            fontSize: 11,
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            color: ORIGIN_COLORS.t60,
            marginBottom: 4,
          }}
        >
          Public Evidence & Correction Protocol
        </div>
        <h3
          style={{
            margin: 0,
            fontSize: 20,
            fontFamily: "var(--font-display), serif",
            color: ORIGIN_COLORS.text,
          }}
        >
          Report a correction or submit primary evidence{brandName ? ` for ${brandName}` : ""}
        </h3>
        <p style={{ margin: "6px 0 0", fontSize: 14, color: ORIGIN_COLORS.t60, lineHeight: 1.55 }}>
          Diffr reviews official corporate registries, trademark filings, court or regulatory decisions,
          and contemporaneous archives. Unverified social media allegations are never published as fact.
        </p>
      </div>

      {/* Honeypot field hidden from screen readers and visual users */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", height: 0, overflow: "hidden" }}>
        <label>
          Leave blank
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={websiteTrap}
            onChange={(e) => setWebsiteTrap(e.target.value)}
          />
        </label>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14 }}>
        <label style={{ display: "grid", gap: 6, fontSize: 13, fontWeight: 600, color: ORIGIN_COLORS.t80 }}>
          Field to correct
          <select
            value={fieldKey}
            onChange={(e) => setFieldKey(e.target.value)}
            style={{
              padding: "10px 12px",
              borderRadius: 10,
              border: `1px solid ${ORIGIN_COLORS.border}`,
              background: "#FFFFFF",
              fontSize: 14,
              color: ORIGIN_COLORS.text,
            }}
          >
            {FIELD_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </label>

        <label style={{ display: "grid", gap: 6, fontSize: 13, fontWeight: 600, color: ORIGIN_COLORS.t80 }}>
          Your role
          <select
            value={submitterRole}
            onChange={(e) => setSubmitterRole(e.target.value)}
            style={{
              padding: "10px 12px",
              borderRadius: 10,
              border: `1px solid ${ORIGIN_COLORS.border}`,
              background: "#FFFFFF",
              fontSize: 14,
              color: ORIGIN_COLORS.text,
            }}
          >
            <option value="consumer">Reader / Consumer</option>
            <option value="brand_representative">Authorized Brand Representative</option>
            <option value="researcher_journalist">Researcher / Journalist</option>
            <option value="legal_counsel">Legal Counsel</option>
            <option value="other">Other</option>
          </select>
        </label>
      </div>

      <label style={{ display: "grid", gap: 6, fontSize: 13, fontWeight: 600, color: ORIGIN_COLORS.t80 }}>
        Factual correction & explanation (required, min 15 characters)
        <textarea
          required
          minLength={15}
          maxLength={4000}
          rows={4}
          placeholder="Specify what is inaccurate or missing and cite the relevant legal entity, registration number, filing date, or SKU batch..."
          value={proposedCorrection}
          onChange={(e) => setProposedCorrection(e.target.value)}
          style={{
            padding: "10px 12px",
            borderRadius: 10,
            border: `1px solid ${ORIGIN_COLORS.border}`,
            background: "#FFFFFF",
            fontSize: 14,
            color: ORIGIN_COLORS.text,
            resize: "vertical",
          }}
        />
      </label>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 14 }}>
        <label style={{ display: "grid", gap: 6, fontSize: 13, fontWeight: 600, color: ORIGIN_COLORS.t80 }}>
          Primary evidence URL(s) (one per line, https://...)
          <textarea
            rows={2}
            placeholder="https://tsdr.uspto.gov/... or official corporate registry URL"
            value={evidenceUrlsText}
            onChange={(e) => setEvidenceUrlsText(e.target.value)}
            style={{
              padding: "10px 12px",
              borderRadius: 10,
              border: `1px solid ${ORIGIN_COLORS.border}`,
              background: "#FFFFFF",
              fontSize: 13,
              color: ORIGIN_COLORS.text,
            }}
          />
        </label>

        <label style={{ display: "grid", gap: 6, fontSize: 13, fontWeight: 600, color: ORIGIN_COLORS.t80 }}>
          Contact email (optional, kept strictly private)
          <input
            type="email"
            maxLength={254}
            placeholder="you@domain.com (never displayed publicly)"
            value={contactEmail}
            onChange={(e) => setContactEmail(e.target.value)}
            style={{
              padding: "10px 12px",
              borderRadius: 10,
              border: `1px solid ${ORIGIN_COLORS.border}`,
              background: "#FFFFFF",
              fontSize: 14,
              color: ORIGIN_COLORS.text,
              alignSelf: "start",
            }}
          />
        </label>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
        <button
          type="submit"
          disabled={submitting}
          style={{
            background: ORIGIN_COLORS.text,
            color: "#FFFFFF",
            border: "none",
            padding: "10px 20px",
            borderRadius: 999,
            fontSize: 14,
            fontWeight: 700,
            cursor: submitting ? "wait" : "pointer",
            opacity: submitting ? 0.7 : 1,
          }}
        >
          {submitting ? "Submitting..." : "Submit Correction for Review"}
        </button>
        {result && (
          <span
            role="status"
            style={{
              fontSize: 13,
              color: result.ok ? ORIGIN_COLORS.greenText : ORIGIN_COLORS.disputeText,
              fontWeight: 500,
            }}
          >
            {result.msg}
          </span>
        )}
      </div>
    </form>
  );
}

export function BrandOriginHubAttribution() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const utmSource = (params.get("utm_source") || "direct").slice(0, 64);
    const utmMedium = (params.get("utm_medium") || "organic").slice(0, 64);
    const utmCampaign = (params.get("utm_campaign") || "brand_origin_hub").slice(0, 80);
    const utmContent = (params.get("utm_content") || "none").slice(0, 80);
    track("brand_origin_hub_view", {
      utm_source: utmSource,
      utm_medium: utmMedium,
      utm_campaign: utmCampaign,
      utm_content: utmContent,
    });
    if (utmSource === "x" || utmSource === "twitter") {
      track("brand_origin_x_campaign_landing", {
        utm_campaign: utmCampaign,
        utm_content: utmContent,
      });
    }
  }, []);
  return null;
}

export function TrackedAppStoreHubCta({
  utmSource = "truake",
  utmMedium = "brand_origin_hub",
  utmCampaign = "phase1_launch",
}: {
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
}) {
  const appUrl = `https://apps.apple.com/us/app/diffr/id6772870733?utm_source=${encodeURIComponent(
    utmSource
  )}&utm_medium=${encodeURIComponent(utmMedium)}&utm_campaign=${encodeURIComponent(utmCampaign)}`;

  return (
    <a
      href={appUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        track("brand_origin_appstore_click", {
          brand_slug: "hub",
          utm_source: utmSource,
          utm_medium: utmMedium,
          utm_campaign: utmCampaign,
        });
      }}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        background: ORIGIN_COLORS.blue,
        color: "#FFFFFF",
        padding: "10px 20px",
        borderRadius: 999,
        fontWeight: 700,
        fontSize: 14,
        textDecoration: "none",
      }}
    >
      Get Diffr on iOS App Store
    </a>
  );
}

export function ShareHubOnXButton() {
  const shareUrl =
    "https://twitter.com/intent/tweet?text=" +
    encodeURIComponent(
      "Where a brand was founded, who owns it today, and where a SKU is made are 3 different facts. Explore Diffr's Brand Origin Transparency Hub:"
    ) +
    "&url=" +
    encodeURIComponent("https://truake.com/diffr/brand-origin?utm_source=x&utm_medium=social_share&utm_campaign=brand_origin_phase1");

  return (
    <a
      href={shareUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        track("brand_origin_share_click", { platform: "x", page: "hub" });
      }}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        background: ORIGIN_COLORS.text,
        color: "#FFFFFF",
        padding: "10px 20px",
        borderRadius: 999,
        fontWeight: 700,
        fontSize: 14,
        textDecoration: "none",
      }}
    >
      Share on X
    </a>
  );
}
