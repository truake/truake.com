import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { postDate, posts } from "../posts";
import { gameMetadata } from "../../metadata";
import { DESK_META, getPostDesk, getReadMinutes, resolveFigureSrc } from "../../blog-helpers";
import s from "../../game.module.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

async function getPost({ params }: Props) {
  const { slug } = await params;
  return posts.find((p) => p.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const post = await getPost(props);
  return gameMetadata(
    `/game/blog/${post.slug}`,
    `${post.title} | Truake Cube`,
    post.description,
    post.slug,
    post.date,
  );
}

export default async function LogEntry(props: Props) {
  const post = await getPost(props);
  const next = posts[(posts.indexOf(post) + 1) % posts.length];
  const desk = DESK_META[getPostDesk(post)];
  const readTime = getReadMinutes(post);
  const posterLabel =
    "posterCaption" in post && typeof post.posterCaption === "string"
      ? post.posterCaption
      : "Last Train · Japanese theatrical poster";

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    author: { "@type": "Person", name: "Rock Lam", url: "https://truake.com" },
    publisher: {
      "@type": "Organization",
      name: "Truake",
      url: "https://truake.com",
    },
    mainEntityOfPage: `https://truake.com/game/blog/${post.slug}`,
    image: [`https://truake.com/game/og/${post.slug}.jpg`],
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Truake", item: "https://truake.com" },
      { "@type": "ListItem", position: 2, name: "Truake Cube", item: "https://truake.com/game" },
      { "@type": "ListItem", position: 3, name: "Devlog", item: "https://truake.com/game/blog" },
      { "@type": "ListItem", position: 4, name: post.title, item: `https://truake.com/game/blog/${post.slug}` },
    ],
  };

  return (
    <article className={`${s.inner} ${s.entry}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <header>
        <Link className={s.back} href="/game/blog">
          <ArrowLeft aria-hidden size={16} /> All devlogs
        </Link>
        <div className={s.entryMetaRow}>
          <span className={s.deskPill} style={{ color: desk.color }}>
            {desk.shortLabel}
          </span>
          <span className={s.entryMetaText}>
            <time dateTime={post.date}>{postDate(post.date)}</time>
            {" · "}
            {post.category}
            {" · "}
            {readTime}
          </span>
        </div>
        <h1>{post.title}</h1>
        <p className={s.lead}>{post.description}</p>
      </header>

      {"video" in post && post.video ? (
        <figure className={s.heroFigure}>
          <video
            controls
            playsInline
            preload="none"
            width={1280}
            height={720}
            poster={`/game/${post.image}.png`}
            aria-label={post.videoCaption}
          >
            <source src={`/game/${post.video}.mp4`} type="video/mp4" />
            <track src={`/game/${post.video}.vtt`} kind="captions" srcLang="en" label="English" />
            <a href={`/game/${post.video}.mp4`}>Watch the playtest video</a>
          </video>
          <figcaption>{post.videoCaption}</figcaption>
        </figure>
      ) : "poster" in post && post.poster ? (
        <figure className={s.keyVisual}>
          <a href={`/game/${post.image}.jpg`}>
            <Image
              src={`/game/${post.image}.jpg`}
              alt={post.alt}
              width={1055}
              height={1492}
              unoptimized
              preload
            />
          </a>
          <figcaption>
            {posterLabel} &middot;{" "}
            <a href={`/game/${post.image}.jpg`} download>
              Download JPG
            </a>
          </figcaption>
        </figure>
      ) : (
        <figure className={s.heroFigure}>
          <Image
            src={`/game/${post.image}.png`}
            alt={post.alt}
            width={1280}
            height={720}
            sizes="(max-width: 990px) 100vw, 920px"
            preload
          />
        </figure>
      )}

      {post.sections.map((section) => {
        const fig = "figure" in section && section.figure ? section.figure : null;
        const figCaption = "caption" in section && typeof section.caption === "string" ? section.caption : "";
        const figW = "figureWidth" in section && typeof section.figureWidth === "number" ? section.figureWidth : 1280;
        const figH = "figureHeight" in section && typeof section.figureHeight === "number" ? section.figureHeight : 720;

        return (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {fig && (
              <figure>
                <Image
                  src={resolveFigureSrc(fig)}
                  alt={figCaption}
                  width={figW}
                  height={figH}
                  sizes="(max-width: 990px) 100vw, 720px"
                />
                {figCaption && <figcaption>{figCaption}</figcaption>}
              </figure>
            )}
          </section>
        );
      })}

      <nav aria-label="Continue reading">
        <Link className={s.back} href="/game">
          <ArrowLeft aria-hidden size={16} /> Truake Cube
        </Link>
        {next !== post && (
          <Link className={s.more} href={`/game/blog/${next.slug}`}>
            {next.title} <ArrowRight aria-hidden size={16} />
          </Link>
        )}
      </nav>
    </article>
  );
}
