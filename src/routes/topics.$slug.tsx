import { createFileRoute, notFound } from "@tanstack/react-router";
import { ArticleCard, EmptyState, HealthDisclaimer, PageHeader, ResourceCard, RouteError, RouteNotFound, VideoCard } from "@/components/site/parts";
import { getArticles, getCategories, getResources, getVideos } from "@/lib/content";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/topics/$slug")({
  loader: async ({ params }) => {
    const [categories, articles, videos, resources] = await Promise.all([getCategories(), getArticles(), getVideos(), getResources()]);
    const category = categories.find((c) => c.slug === params.slug);
    if (!category) throw notFound();
    const mine = <T extends { category_slug: string }>(list: T[]) => list.filter((x) => x.category_slug === category.slug);
    return { categories, category, articles: mine(articles), videos: mine(videos), resources: mine(resources) };
  },
  head: ({ loaderData }) => (loaderData ? seo(loaderData.category.name, loaderData.category.description) : { meta: [{ title: "Topic | Aidah Munzatsi" }, { name: "robots", content: "noindex" }] }),
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
  component: Topic,
});

function Topic() {
  const { categories, category, articles, videos, resources } = Route.useLoaderData();
  const empty = !articles.length && !videos.length && !resources.length;
  return (
    <>
      <PageHeader eyebrow="Health topic" title={category.name} lead={category.description} />
      <div className="shell space-y-16 py-12 sm:py-16">
        {empty ? <EmptyState title="Content for this topic is on its way">Articles, videos and guides will appear here as they are published.</EmptyState> : null}
        {articles.length ? <section><h2 className="text-3xl">Articles</h2><div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">{articles.map((a) => <ArticleCard key={a.id} article={a} categories={categories} />)}</div></section> : null}
        {videos.length ? <section><h2 className="text-3xl">Videos</h2><div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">{videos.map((v) => <VideoCard key={v.id} video={v} categories={categories} />)}</div></section> : null}
        {resources.length ? <section><h2 className="text-3xl">Guides</h2><div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{resources.map((r) => <ResourceCard key={r.id} resource={r} categories={categories} />)}</div></section> : null}
        <HealthDisclaimer />
      </div>
    </>
  );
}
