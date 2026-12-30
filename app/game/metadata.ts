import type { Metadata } from "next";

export function gameMetadata(
  path: string,
  title: string,
  description: string,
  image = "game",
  date?: string,
): Metadata {
  const images = [{
    url: `/game/og/${image}.jpg`,
    width: 1200,
    height: 630,
    type: "image/jpeg",
    alt: title,
  }];
  const share = { title, description, images };
  return {
    title,
    description,
    alternates: {
      canonical: path,
      types: { "application/rss+xml": "/game/blog/rss.xml" },
    },
    keywords: ["Truake Cube", "mech", "roguelite", "Godot", "expedition", "devlog"],
    openGraph: {
      ...share,
      siteName: "Truake Cube",
      url: path,
      ...(date ? { type: "article", publishedTime: date } : { type: "website" }),
    },
    twitter: { ...share, card: "summary_large_image", creator: "@truake" },
  };
}
