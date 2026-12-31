import { createFileRoute, Link } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { ArticleCard, EmptyState, HealthDisclaimer, PageHeader, RouteError, RouteNotFound } from "@/components/site/parts";
import { getArticles, getCategories, matches } from "@/lib/content";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/health-hub/")({
  validateSearch: (s: Record<string, unknown>): { q?: string; category?: string } => {
    const out: { q?: string; category?: string } = {};
    const q = s["q"];
    const category = s["category"];
    if (typeof q === "string" && q) out.q = q.slice(0, 80);
    if (typeof category === "string" && category) out.category = category.slice(0, 80);
    return out;
  },
  head: () => seo("Health Hub", "A searchable library of clear, sourced health education articles."),
  loader: async () => ({ categories: await getCategories(), articles: await getArticles() }),
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
  component: Hub,
});

function Hub() {
  const { categories, articles } = Route.useLoaderData();
  const { q = "", category } = Route.useSearch();
  const navigate = Route.useNavigate();
  const shown = articles.filter((a) => (!category || a.category_slug === category) && (!q || matches(`${a.title} ${a.intro} ${a.body}`, q)));
  const chip = (active: boolean) => cn("rounded-full border px-4 py-2 text-sm font-medium transition-colors", active ? "border-primary bg-primary text-primary-foreground" : "border-input bg-card hover:bg-accent");
  return (
    <>
      <PageHeader eyebrow="Health Hub" title="Health information you can trust and understand" lead="Search by topic, read at your own pace and share with someone who needs it.">
        <div className="relative max-w-xl">
          <label htmlFor="hub-search" className="sr-only">Search health topics</label>
          <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <Input id="hub-search" type="search" placeholder="Search health topics" defaultValue={q} className="h-12 rounded-full bg-background pl-12 text-base"
            onChange={(e) => { const v = e.target.value; void navigate({ to: ".", search: (prev) => { const next = { ...prev }; if (v) next.q = v; else delete next.q; return next; }, replace: true }); }} />
        </div>
      </PageHeader>
      <div className="shell py-12 sm:py-16">
        <nav aria-label="Filter by category" className="flex flex-wrap gap-2">
          <Link to="/health-hub" search={q ? { q } : {}} className={chip(!category)}>All topics</Link>
          {categories.map((c) => (
            <Link key={c.slug} to="/health-hub" search={q ? { q, category: c.slug } : { category: c.slug }} className={chip(category === c.slug)}>{c.name}</Link>
          ))}
        </nav>
        <div className="mt-10">
          {shown.length ? (
            <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">{shown.map((a) => <ArticleCard key={a.id} article={a} categories={categories} />)}</div>
          ) : (
            <EmptyState title="No articles match yet">Try a different word or topic.</EmptyState>
          )}
        </div>
        <div className="mt-16"><HealthDisclaimer /></div>
      </div>
    </>
  );
}
