import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { EmptyState, PageHeader, RouteError, RouteNotFound } from "@/components/site/parts";
import { formatDate, getClinics } from "@/lib/content";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/directory")({
  head: () =>
    seo("Health Directory", "A directory of verified Kenyan health facilities and services."),
  loader: async () => ({ clinics: await getClinics() }),
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
  component: Directory,
});

function Directory() {
  const { clinics } = Route.useLoaderData();
  const [q, setQ] = useState("");
  const [county, setCounty] = useState("all");
  const [town, setTown] = useState("all");
  const [service, setService] = useState("all");
  const [type, setType] = useState("all");

  const counties = useMemo(() => [...new Set(clinics.map((c) => c.county))].sort(), [clinics]);
  const towns = useMemo(
    () =>
      [
        ...new Set(
          clinics.filter((c) => county === "all" || c.county === county).map((c) => c.town),
        ),
      ].sort(),
    [clinics, county],
  );
  const types = useMemo(() => [...new Set(clinics.map((c) => c.facility_type))].sort(), [clinics]);
  const services = useMemo(
    () => [...new Set(clinics.flatMap((c) => c.services))].sort(),
    [clinics],
  );

  const shown = clinics.filter((c) => {
    const hay =
      `${c.name} ${c.town} ${c.county} ${c.facility_type} ${c.services.join(" ")}`.toLowerCase();
    if (q && !hay.includes(q.toLowerCase().trim())) return false;
    if (county !== "all" && c.county !== county) return false;
    if (town !== "all" && c.town !== town) return false;
    if (type !== "all" && c.facility_type !== type) return false;
    if (service !== "all" && !c.services.includes(service)) return false;
    return true;
  });

  const select = "h-11 rounded-xl border border-input bg-background px-3 text-sm";
  return (
    <>
      <PageHeader
        eyebrow="Health Directory"
        title="Find verified health services in Kenya"
        lead="Only facilities that have been checked by a person are listed here. Filter by county, town, service or facility type."
      />
      <div className="shell py-12 sm:py-16">
        <div className="grid gap-3 rounded-xl border border-border bg-card p-4 sm:grid-cols-2 lg:grid-cols-5">
          <div className="relative lg:col-span-2">
            <label htmlFor="dir-q" className="sr-only">
              Search facilities
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
            <Input
              id="dir-q"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search name or service"
              className="h-11 rounded-xl pl-9"
            />
          </div>
          <label className="sr-only" htmlFor="dir-county">
            County
          </label>
          <select
            id="dir-county"
            value={county}
            onChange={(e) => {
              setCounty(e.target.value);
              setTown("all");
            }}
            className={select}
          >
            <option value="all">All counties</option>
            {counties.map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
          <label className="sr-only" htmlFor="dir-town">
            Town
          </label>
          <select
            id="dir-town"
            value={town}
            onChange={(e) => setTown(e.target.value)}
            className={select}
          >
            <option value="all">All towns</option>
            {towns.map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
          <label className="sr-only" htmlFor="dir-type">
            Facility type
          </label>
          <select
            id="dir-type"
            value={type}
            onChange={(e) => setType(e.target.value)}
            className={select}
          >
            <option value="all">All facility types</option>
            {types.map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <label className="sr-only" htmlFor="dir-service">
            Service
          </label>
          <select
            id="dir-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className={cn(select, "w-full sm:w-auto")}
          >
            <option value="all">All services</option>
            {services.map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
          <p className="text-sm text-muted-foreground">
            {shown.length} {shown.length === 1 ? "facility" : "facilities"}
          </p>
        </div>

        <div className="mt-8">
          {clinics.length === 0 ? (
            <EmptyState title="Listings are being verified">
              No facility is shown until its details have been checked. Please check back soon.
            </EmptyState>
          ) : shown.length === 0 ? (
            <EmptyState title="No facilities match">
              Try a different county, town, service or search word.
            </EmptyState>
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2">
              {shown.map((c) => (
                <li key={c.id} className="rounded-xl border border-border bg-card p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h2 className="text-2xl">{c.name}</h2>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {c.facility_type} · {c.town}, {c.county}
                      </p>
                    </div>
                    <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-semibold text-primary">
                      Verified
                    </span>
                  </div>
                  <p className="mt-3 text-[0.95rem]">{c.services.join(" · ")}</p>
                  {c.opening_hours ? (
                    <p className="mt-2 text-sm text-muted-foreground">{c.opening_hours}</p>
                  ) : null}
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                    {c.phone ? (
                      <a
                        className="text-primary underline underline-offset-4"
                        href={`tel:${c.phone}`}
                      >
                        {c.phone}
                      </a>
                    ) : null}
                    {c.email ? (
                      <a
                        className="text-primary underline underline-offset-4"
                        href={`mailto:${c.email}`}
                      >
                        {c.email}
                      </a>
                    ) : null}
                    {c.map_url ? (
                      <a
                        className="text-primary underline underline-offset-4"
                        href={c.map_url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Directions
                      </a>
                    ) : null}
                  </div>
                  <p className="mt-4 text-xs text-muted-foreground">
                    Last checked {formatDate(c.last_verified_at)}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </>
  );
}
