"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { posts, postDate, type Post } from "./blog/posts";
import { DESK_META, getPostDesk, getReadMinutes, type DeskKey } from "./blog-helpers";
import s from "./game.module.css";

const DESK_ORDER: DeskKey[] = ["systems", "story", "art"];

const FILTERS: Array<{ key: "all" | DeskKey; label: string }> = [
  { key: "all", label: "All Dispatches" },
  { key: "systems", label: DESK_META.systems.label },
  { key: "story", label: DESK_META.story.label },
  { key: "art", label: DESK_META.art.label },
];

function KickerBadge({ post }: { post: Post }) {
  const desk = getPostDesk(post);
  const meta = DESK_META[desk];
  return (
    <span className={s.kickerRow}>
      <span className={s.deskKicker} style={{ color: meta.color }}>
        {meta.shortLabel}
      </span>
      <span className={s.buildTag}>&middot; {post.category}</span>
    </span>
  );
}

function EditorialLeadGrid({ lead, latest }: { lead: Post; latest: Post[] }) {
  return (
    <div className={s.editorialFront}>
      <Link href={`/game/blog/${lead.slug}`} className={s.leadStory}>
        <div className={s.leadMedia}>
          <Image
            src={`/game/covers/${lead.slug}.jpg`}
            alt={lead.alt}
            fill
            sizes="(max-width: 900px) 100vw, 660px"
            priority
          />
        </div>
        <KickerBadge post={lead} />
        <h3 className={s.leadTitle}>{lead.title}</h3>
        <p className={s.leadExcerpt}>{lead.description}</p>
        <p className={s.bylineMeta}>
          <time dateTime={lead.date}>{postDate(lead.date)}</time> &nbsp;&middot;&nbsp; {getReadMinutes(lead)}
        </p>
      </Link>

      <div className={s.latestRail}>
        <p className={s.railHeading}>Latest Dispatches</p>
        {latest.map((item) => (
          <Link key={item.slug} href={`/game/blog/${item.slug}`} className={s.railItem}>
            <div>
              <KickerBadge post={item} />
              <h3 className={s.railTitle}>{item.title}</h3>
              <p className={s.railDate}>
                <time dateTime={item.date}>{postDate(item.date)}</time> &middot; {getReadMinutes(item)}
              </p>
            </div>
            <div className={s.railThumb}>
              <Image
                src={`/game/covers/${item.slug}.jpg`}
                alt=""
                fill
                sizes="120px"
              />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

function DeskSectionList({ title, items }: { title: string; items: Post[] }) {
  return (
    <section className={s.deskSection}>
      <div className={s.deskBar}>
        <h2>{title}</h2>
        <span className={s.deskCount}>
          {items.length} {items.length === 1 ? "entry" : "entries"}
        </span>
      </div>
      <ul className={s.sectionList}>
        {items.map((post) => (
          <li key={post.slug}>
            <Link href={`/game/blog/${post.slug}`} className={s.sectionRow}>
              <div className={s.sectionMetaCol}>
                <time dateTime={post.date}>{postDate(post.date)}</time>
                <span>{post.category}</span>
                <span>{getReadMinutes(post)}</span>
              </div>
              <div>
                <h3 className={s.sectionTitle}>{post.title}</h3>
                <p className={s.sectionDesc}>{post.description}</p>
              </div>
              <div className={s.sectionThumb}>
                <Image
                  src={`/game/covers/${post.slug}.jpg`}
                  alt=""
                  fill
                  sizes="(max-width: 900px) 340px, 220px"
                />
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function PostList({ mode = "broadsheet" }: { mode?: "front" | "broadsheet" }) {
  const [active, setActive] = useState<"all" | DeskKey>("all");

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: posts.length, systems: 0, story: 0, art: 0 };
    for (const p of posts) {
      const d = getPostDesk(p);
      map[d] = (map[d] ?? 0) + 1;
    }
    return map;
  }, []);

  const lead = posts[0];
  const latest = posts.slice(1, 5);

  if (mode === "front") {
    const highlights = [
      posts.find((p) => p.slug === "last-train"),
      posts.find((p) => p.slug === "dual-evolutions"),
      posts.find((p) => p.slug === "the-battery"),
    ].filter((p): p is Post => Boolean(p));

    return (
      <>
        <EditorialLeadGrid lead={lead} latest={latest} />
        {highlights.length > 0 && (
          <div className={s.milestoneStrip}>
            {highlights.map((item) => (
              <Link key={item.slug} href={`/game/blog/${item.slug}`} className={s.milestoneCard}>
                <KickerBadge post={item} />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </Link>
            ))}
          </div>
        )}
      </>
    );
  }

  const shownTop = new Set([lead, ...latest].map((p) => p.slug));
  const remaining = posts.filter((p) => !shownTop.has(p.slug));
  const filtered = active === "all" ? posts : posts.filter((p) => getPostDesk(p) === active);

  return (
    <>
      <div className={s.filterBar}>
        <div className={`${s.inner} ${s.filterInner}`}>
          {FILTERS.map((f) => {
            const on = active === f.key;
            return (
              <button
                key={f.key}
                type="button"
                aria-pressed={on}
                onClick={() => setActive(f.key)}
                className={`${s.filterChip} ${on ? s.filterChipActive : ""}`}
              >
                {f.label}
                <span className={s.filterCount}>{counts[f.key] ?? 0}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className={`${s.inner} ${s.logBody}`}>
        {active === "all" ? (
          <>
            <EditorialLeadGrid lead={lead} latest={latest} />
            {DESK_ORDER.map((desk) => {
              const items = remaining.filter((p) => getPostDesk(p) === desk);
              if (!items.length) return null;
              return <DeskSectionList key={desk} title={DESK_META[desk].label} items={items} />;
            })}
          </>
        ) : (
          <DeskSectionList title={DESK_META[active].label} items={filtered} />
        )}
      </div>
    </>
  );
}
