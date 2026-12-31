import { createFileRoute } from "@tanstack/react-router";
import { EmptyState, HealthDisclaimer, PageHeader, ResourceCard, RouteError, RouteNotFound } from "@/components/site/parts";
import { getCategories, getResources } from "@/lib/content";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/resources")({
  head: () => seo("Resources", "Practical, free health education guides to download and keep."),
  loader: async () => ({ categories: await getCategories(), resources: await getResources() }),
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
  component: Resources,
});

function Resources() {
  const { categories, resources } = Route.useLoaderData();
  return (
    <>
      <PageHeader eyebrow="Resources" title="Practical guides to keep and share" lead="Free downloads you can read offline. Each guide becomes available as soon as it has been reviewed." />
      <div className="shell space-y-12 py-12 sm:py-16">
        {resources.length ? <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{resources.map((r) => <ResourceCard key={r.id} resource={r} categories={categories} />)}</div> : <EmptyState title="Guides are coming soon" />}
        <HealthDisclaimer />
      </div>
    </>
  );
}
