import { createFileRoute } from "@tanstack/react-router";
import { EmptyState, PageHeader, RouteError, RouteNotFound } from "@/components/site/parts";
import { formatDate, getClinics } from "@/lib/content";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/directory")({
  head: () => seo("Health Directory", "A directory of verified Kenyan health facilities and services."),
  loader: async () => ({ clinics: await getClinics() }),
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
  component: Directory,
});

function Directory() {
  const { clinics } = Route.useLoaderData();
  return (
    <>
      <PageHeader eyebrow="Health Directory" title="Find verified health services in Kenya" lead="Only facilities that have been checked by a person are listed here." />
      <div className="shell py-12 sm:py-16">
        {clinics.length === 0 ? (
          <EmptyState title="Listings are being verified">No facility is shown until its details have been checked. Please check back soon.</EmptyState>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2">
            {clinics.map((c) => (
              <li key={c.id} className="rounded-xl border border-border bg-card p-6">
                <h2 className="text-2xl">{c.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{c.facility_type} · {c.town}, {c.county}</p>
                <p className="mt-3 text-[0.95rem]">{c.services.join(" · ")}</p>
                {c.opening_hours ? <p className="mt-2 text-sm">{c.opening_hours}</p> : null}
                {c.phone ? <p className="mt-2 text-sm"><a className="text-primary underline underline-offset-4" href={`tel:${c.phone}`}>{c.phone}</a></p> : null}
                {c.map_url ? <p className="mt-2 text-sm"><a className="text-primary underline underline-offset-4" href={c.map_url} target="_blank" rel="noopener noreferrer">Directions</a></p> : null}
                <p className="mt-4 text-xs text-muted-foreground">Verified · last checked {formatDate(c.last_verified_at)}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
