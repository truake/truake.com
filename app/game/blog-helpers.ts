import type { Post } from "./blog/posts";

export type DeskKey = "systems" | "story" | "art";

export const DESK_META: Record<DeskKey, { label: string; shortLabel: string; color: string }> = {
  systems: {
    label: "Combat & Systems",
    shortLabel: "Systems",
    color: "#0B2149",
  },
  story: {
    label: "Story & Episodes",
    shortLabel: "Story",
    color: "#C93B10",
  },
  art: {
    label: "Key Art & World",
    shortLabel: "Art & World",
    color: "#1F5C5E",
  },
};

const STORY_SLUGS = new Set([
  "the-guest-list",
  "someone-waved-back",
  "civil-defense",
  "open-socket",
  "borrowed-light",
  "last-train-signal",
]);

const ART_SLUGS = new Set([
  "the-boundary",
  "last-train",
  "five-languages",
]);

export function getPostDesk(post: Post): DeskKey {
  if (STORY_SLUGS.has(post.slug)) return "story";
  if (ART_SLUGS.has(post.slug) || post.category.toLowerCase() === "key art") return "art";
  return "systems";
}

export function getReadMinutes(post: Post): string {
  let words = post.description.split(/\s+/).length;
  for (const sec of post.sections) {
    words += sec.heading.split(/\s+/).length;
    for (const p of sec.body) {
      words += p.split(/\s+/).length;
    }
  }
  const mins = Math.max(2, Math.round(words / 185));
  return `${mins} min read`;
}

export function resolveFigureSrc(figure: string): string {
  if (figure.endsWith(".jpg") || figure.endsWith(".png") || figure.endsWith(".webp")) {
    return `/game/${figure}`;
  }
  return `/game/${figure}.png`;
}
