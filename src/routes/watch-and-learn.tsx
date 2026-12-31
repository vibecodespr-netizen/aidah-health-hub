import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  EmptyState,
  PageHeader,
  RouteError,
  RouteNotFound,
  VideoCard,
} from "@/components/site/parts";
import { getCategories, getVideos, matches } from "@/lib/content";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/watch-and-learn")({
  head: () =>
    seo(
      "Watch & Learn",
      "Aidah Munzatsi's educational health videos, organised by topic. Videos load only when you press play.",
    ),
  loader: async () => ({ categories: await getCategories(), videos: await getVideos() }),
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
  component: Watch,
});

function Watch() {
  const { categories, videos } = Route.useLoaderData();
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("all");
  const shown = videos.filter(
    (v) =>
      (category === "all" || v.category_slug === category) &&
      (!q || matches(`${v.title} ${v.description}`, q)),
  );
  const chip = (active: boolean) =>
    cn(
      "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
      active
        ? "border-primary bg-primary text-primary-foreground"
        : "border-input bg-card hover:bg-accent",
    );
  return (
    <>
      <PageHeader
        eyebrow="Watch & Learn"
        title="Health conversations, on video"
        lead="Videos load only when you press play, so browsing uses very little data."
      >
        <div className="relative max-w-xl">
          <label htmlFor="vid-search" className="sr-only">
            Search videos
          </label>
          <Search
            className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
          <Input
            id="vid-search"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search videos"
            className="h-12 rounded-full bg-background pl-12 text-base"
          />
        </div>
      </PageHeader>
      <div className="shell py-12 sm:py-16">
        <nav aria-label="Filter by category" className="flex flex-wrap gap-2">
          <button
            type="button"
            className={chip(category === "all")}
            onClick={() => setCategory("all")}
          >
            All topics
          </button>
          {categories.map((c) => (
            <button
              key={c.slug}
              type="button"
              className={chip(category === c.slug)}
              onClick={() => setCategory(c.slug)}
            >
              {c.name}
            </button>
          ))}
        </nav>
        <div className="mt-10">
          {shown.length ? (
            <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {shown.map((v) => (
                <VideoCard key={v.id} video={v} categories={categories} />
              ))}
            </div>
          ) : videos.length ? (
            <EmptyState title="No videos match">Try a different word or topic.</EmptyState>
          ) : (
            <EmptyState title="Videos are coming soon" />
          )}
        </div>
      </div>
    </>
  );
}
