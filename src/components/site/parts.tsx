import { Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowUpRight, Download, ImageIcon, Info, Link2, Lock, Play, Share2 } from "lucide-react";
import { useState, type ReactNode } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { categoryImage, categoryName, formatDate } from "@/lib/content";
import type { Article, Category, Resource, Video } from "@/lib/types";

export function PageHeader({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  children?: ReactNode;
}) {
  return (
    <header className="border-b border-border bg-card">
      <div className="shell py-12 sm:py-20">
        <p className="eyebrow rise">{eyebrow}</p>
        <h1 className="rise mt-4 max-w-3xl text-4xl sm:text-5xl lg:text-6xl">{title}</h1>
        {lead ? <p className="rise mt-5 max-w-2xl text-lg text-muted-foreground">{lead}</p> : null}
        {children ? <div className="mt-8">{children}</div> : null}
      </div>
    </header>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  action,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="mt-3 text-3xl sm:text-4xl">{title}</h2>
        {lead ? <p className="mt-3 text-muted-foreground">{lead}</p> : null}
      </div>
      {action}
    </div>
  );
}

/** Clearly replaceable image slot. Never a generated likeness. */
export function Placeholder({ label, className }: { label: string; className?: string }) {
  return (
    <div
      role="img"
      aria-label={`Image placeholder: ${label}`}
      className={cn(
        "relative flex items-end overflow-hidden bg-secondary text-secondary-foreground",
        "bg-[repeating-linear-gradient(135deg,transparent_0_14px,color-mix(in_oklab,var(--primary)_7%,transparent)_14px_15px)]",
        className,
      )}
    >
      <div className="m-4 flex items-center gap-2 rounded-full bg-card/90 px-3 py-1.5 text-xs font-medium">
        <ImageIcon className="size-3.5 shrink-0" aria-hidden />
        <span>{label}</span>
      </div>
    </div>
  );
}

export function SampleTag({ children = "Sample" }: { children?: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-coral bg-coral-soft px-2 py-0.5 text-[0.6875rem] font-bold uppercase tracking-wider text-coral-deep">
      {children}
    </span>
  );
}

export function Notice({
  title,
  children,
  tone = "info",
}: {
  title: string;
  children: ReactNode;
  tone?: "info" | "warn";
}) {
  return (
    <aside
      className={cn(
        "flex gap-3 rounded-xl border p-4 text-sm sm:p-5",
        tone === "warn" ? "border-coral bg-coral-soft" : "border-border bg-accent",
      )}
    >
      <Info
        className={cn(
          "mt-0.5 size-5 shrink-0",
          tone === "warn" ? "text-coral-deep" : "text-primary",
        )}
        aria-hidden
      />
      <div className="min-w-0">
        <p className="font-semibold text-foreground">{title}</p>
        <div className="mt-1 text-foreground/80">{children}</div>
      </div>
    </aside>
  );
}

export function HealthDisclaimer() {
  return (
    <Notice title="Health information, not medical advice">
      Content on this website is for general education. It does not replace advice, diagnosis or
      treatment from a qualified health professional. If you have a health concern, please visit a
      health facility. In an emergency, seek care immediately.{" "}
      <Link to="/disclaimer" className="font-semibold text-primary underline underline-offset-4">
        Read the full disclaimer
      </Link>
    </Notice>
  );
}

export function ArticleCard({ article, categories }: { article: Article; categories: Category[] }) {
  const image = article.image_url ?? categoryImage(article.category_slug);
  return (
    <article className="group relative flex flex-col">
      <img
        src={image}
        alt=""
        loading="lazy"
        decoding="async"
        width={1200}
        height={800}
        className="aspect-[3/2] w-full rounded-xl border border-border bg-[#F8F7F2] object-cover"
      />
      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
        <span>{categoryName(categories, article.category_slug)}</span>
        {article.is_sample ? <SampleTag /> : null}
        {article.is_sponsored ? <SampleTag>Sponsored</SampleTag> : null}
      </div>
      <h3 className="mt-2 text-2xl">
        <Link
          to="/health-hub/$slug"
          params={{ slug: article.slug }}
          className="outline-hidden after:absolute after:inset-0 group-hover:text-primary focus-visible:underline"
        >
          {article.title}
        </Link>
      </h3>
      <p className="mt-2 line-clamp-3 text-[0.95rem] text-muted-foreground">{article.intro}</p>
      <p className="mt-3 text-xs text-muted-foreground">{formatDate(article.published_at)}</p>
    </article>
  );
}

export function parseVideo(url: string | null): { embed: string | null; thumb: string | null } {
  if (!url) return { embed: null, thumb: null };
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\.|^m\./, "");
    if (host === "youtu.be" || host === "youtube.com") {
      const id =
        host === "youtu.be"
          ? u.pathname.slice(1)
          : (u.searchParams.get("v") ?? u.pathname.split("/").filter(Boolean)[1] ?? "");
      if (/^[\w-]{6,20}$/.test(id))
        return {
          embed: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`,
          thumb: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        };
    }
    if (host === "vimeo.com") {
      const id = u.pathname.split("/").filter(Boolean)[0] ?? "";
      if (/^\d+$/.test(id))
        return { embed: `https://player.vimeo.com/video/${id}?autoplay=1`, thumb: null };
    }
    if (host === "tiktok.com") {
      const id = u.pathname.split("/video/")[1]?.split(/[/?]/)[0] ?? "";
      if (/^\d+$/.test(id)) return { embed: `https://www.tiktok.com/embed/v2/${id}`, thumb: null };
    }
  } catch {
    return { embed: null, thumb: null };
  }
  return { embed: null, thumb: null };
}

/** Click-to-load: nothing from the video host is fetched until the visitor presses play. */
export function VideoCard({ video, categories }: { video: Video; categories: Category[] }) {
  const [playing, setPlaying] = useState(false);
  const { embed, thumb } = parseVideo(video.video_url);
  const poster = video.thumbnail_url ?? thumb ?? categoryImage(video.category_slug);
  return (
    <article className="flex flex-col">
      <div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-[#F8F7F2]">
        {playing && embed ? (
          <iframe
            src={embed}
            title={video.title}
            className="absolute inset-0 size-full"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <>
            <img
              src={poster}
              alt=""
              loading="lazy"
              decoding="async"
              width={1200}
              height={800}
              className="absolute inset-0 size-full object-cover"
            />
            {embed ? (
              <button
                type="button"
                onClick={() => setPlaying(true)}
                aria-label={`Play video: ${video.title}`}
                className="group absolute inset-0 flex items-center justify-center bg-forest/25 outline-hidden transition-colors hover:bg-forest/40 focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-coral"
              >
                <span className="flex size-16 items-center justify-center rounded-full bg-card text-primary shadow-soft transition-transform group-hover:scale-105">
                  <Play className="size-6 translate-x-0.5 fill-current" aria-hidden />
                </span>
              </button>
            ) : video.video_url ? (
              <a
                href={video.video_url}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-x-4 bottom-4 inline-flex w-fit items-center gap-2 rounded-full bg-card px-4 py-2 text-sm font-semibold text-primary"
              >
                Watch on the original platform <ArrowUpRight className="size-4" aria-hidden />
              </a>
            ) : null}
          </>
        )}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
        <span>{categoryName(categories, video.category_slug)}</span>
        {video.is_sample ? <SampleTag /> : null}
      </div>
      <h3 className="mt-2 text-xl">{video.title}</h3>
      <p className="mt-2 text-[0.95rem] text-muted-foreground">{video.description}</p>
    </article>
  );
}

export function ResourceCard({
  resource,
  categories,
}: {
  resource: Resource;
  categories: Category[];
}) {
  const downloadable = resource.is_available && !resource.is_paid && Boolean(resource.file_url);
  const image = resource.thumbnail_url ?? categoryImage(resource.category_slug);
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card">
      <img
        src={image}
        alt=""
        loading="lazy"
        decoding="async"
        width={1200}
        height={800}
        className="aspect-[16/10] w-full border-b border-border bg-[#F8F7F2] object-cover"
      />
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
          <span>{categoryName(categories, resource.category_slug)}</span>
          {resource.is_sample ? <SampleTag /> : null}
        </div>
        <h3 className="mt-3 text-xl">{resource.title}</h3>
        <p className="mt-2 flex-1 text-[0.95rem] text-muted-foreground">{resource.description}</p>
        <div className="mt-5">
          {downloadable ? (
            <Button asChild variant="outline">
              <a
                href={resource.file_url ?? undefined}
                target="_blank"
                rel="noopener noreferrer"
                download
              >
                <Download aria-hidden /> Download free PDF
              </a>
            </Button>
          ) : (
            <p className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Lock className="size-4" aria-hidden />
              {resource.is_paid ? "Paid guide — purchasing opens soon" : "Download coming soon"}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}

export function ShareButtons({ title }: { title: string }) {
  const url = () => (typeof window === "undefined" ? "" : window.location.href);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url());
      toast.success("Link copied");
    } catch {
      toast.error("Could not copy the link");
    }
  };
  const share = async () => {
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title, url: url() });
      } catch {
        /* visitor closed the share sheet */
      }
    } else {
      await copy();
    }
  };
  return (
    <div className="flex flex-wrap gap-2">
      <Button type="button" variant="outline" size="sm" onClick={share}>
        <Share2 aria-hidden /> Share
      </Button>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() =>
          window.open(
            `https://wa.me/?text=${encodeURIComponent(`${title} ${url()}`)}`,
            "_blank",
            "noopener",
          )
        }
      >
        WhatsApp
      </Button>
      <Button type="button" variant="ghost" size="sm" onClick={copy}>
        <Link2 aria-hidden /> Copy link
      </Button>
    </div>
  );
}

/** Safe, tiny formatter: "## heading", "- list" and paragraphs. No HTML is ever injected. */
export function RichText({ text }: { text: string }) {
  const blocks: string[] = [];
  let current: string[] = [];
  const flush = () => {
    if (current.length) {
      blocks.push(current.join("\n"));
      current = [];
    }
  };
  for (const raw of text.split("\n")) {
    const line = raw.trim();
    if (line === "") flush();
    else if (line.startsWith("## ")) {
      flush();
      blocks.push(line);
    } else current.push(line);
  }
  flush();
  return (
    <div className="space-y-5 text-lg leading-relaxed text-foreground/90">
      {blocks.map((block, i) => {
        if (block.startsWith("## "))
          return (
            <h2 key={i} className="pt-4 text-2xl sm:text-3xl">
              {block.slice(3)}
            </h2>
          );
        const lines = block.split("\n");
        if (lines.every((l) => l.startsWith("- "))) {
          return (
            <ul key={i} className="list-disc space-y-2 pl-6 marker:text-coral">
              {lines.map((l, j) => (
                <li key={j}>{l.slice(2)}</li>
              ))}
            </ul>
          );
        }
        return <p key={i}>{lines.join(" ")}</p>;
      })}
    </div>
  );
}

export function RouteError({ error, reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <div className="shell py-24 text-center">
      <h1 className="text-3xl">This page didn't load</h1>
      <p className="mx-auto mt-3 max-w-md text-muted-foreground">
        {error instanceof Error ? error.message : "Please try again."}
      </p>
      <Button
        className="mt-6"
        onClick={() => {
          void router.invalidate();
          reset();
        }}
      >
        Try again
      </Button>
    </div>
  );
}

export function RouteNotFound() {
  return (
    <div className="shell py-24 text-center">
      <p className="eyebrow">Not found</p>
      <h1 className="mt-3 text-4xl">We couldn't find that page</h1>
      <p className="mx-auto mt-3 max-w-md text-muted-foreground">
        It may have been moved or unpublished.
      </p>
      <Button asChild className="mt-6">
        <Link to="/health-hub">Browse the Health Hub</Link>
      </Button>
    </div>
  );
}

export function EmptyState({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="rounded-xl border border-dashed border-input bg-card px-6 py-14 text-center">
      <p className="font-display text-2xl">{title}</p>
      {children ? (
        <div className="mx-auto mt-2 max-w-md text-muted-foreground">{children}</div>
      ) : null}
    </div>
  );
}
