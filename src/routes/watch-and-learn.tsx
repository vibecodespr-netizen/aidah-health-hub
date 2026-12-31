import { createFileRoute } from "@tanstack/react-router";
import { EmptyState, PageHeader, RouteError, RouteNotFound, VideoCard } from "@/components/site/parts";
import { getCategories, getVideos } from "@/lib/content";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/watch-and-learn")({
  head: () => seo("Watch & Learn", "Aidah Munzatsi's educational health videos, organised by topic. Videos load only when you press play."),
  loader: async () => ({ categories: await getCategories(), videos: await getVideos() }),
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
  component: Watch,
});

function Watch() {
  const { categories, videos } = Route.useLoaderData();
  return (
    <>
      <PageHeader eyebrow="Watch & Learn" title="Health conversations, on video" lead="Videos load only when you press play, so browsing uses very little data." />
      <div className="shell py-12 sm:py-16">
        {videos.length ? <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">{videos.map((v) => <VideoCard key={v.id} video={v} categories={categories} />)}</div> : <EmptyState title="Videos are coming soon" />}
      </div>
    </>
  );
}
