import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import {
  ArticleCard,
  HealthDisclaimer,
  Notice,
  RichText,
  RouteError,
  RouteNotFound,
  ShareButtons,
} from "@/components/site/parts";
import { categoryImage, categoryName, formatDate, getArticles, getCategories } from "@/lib/content";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/health-hub/$slug")({
  loader: async ({ params }) => {
    const [categories, articles] = await Promise.all([getCategories(), getArticles()]);
    const article = articles.find((a) => a.slug === params.slug);
    if (!article) throw notFound();
    const related = articles
      .filter((a) => a.id !== article.id && a.category_slug === article.category_slug)
      .concat(
        articles.filter((a) => a.id !== article.id && a.category_slug !== article.category_slug),
      )
      .slice(0, 3);
    return { categories, article, related };
  },
  head: ({ loaderData }) =>
    loaderData
      ? {
          meta: [
            ...seo(loaderData.article.title, loaderData.article.intro.slice(0, 155)).meta,
            { property: "og:type", content: "article" },
          ],
        }
      : { meta: [{ title: "Article | Aidah Munzatsi" }, { name: "robots", content: "noindex" }] },
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
  component: ArticlePage,
});

function ArticlePage() {
  const { categories, article, related } = Route.useLoaderData();
  return (
    <article>
      <header className="shell max-w-3xl pt-10 sm:pt-16">
        <Link
          to="/health-hub"
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
        >
          <ArrowLeft className="size-4" aria-hidden /> Health Hub
        </Link>
        <p className="eyebrow mt-8">{categoryName(categories, article.category_slug)}</p>
        <h1 className="mt-3 text-4xl sm:text-5xl">{article.title}</h1>
        <p className="mt-5 text-xl text-muted-foreground">{article.intro}</p>
        <dl className="mt-8 grid grid-cols-2 gap-4 border-y border-border py-5 text-sm sm:grid-cols-4">
          <div>
            <dt className="text-muted-foreground">Author</dt>
            <dd className="font-medium">{article.author}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Medical reviewer</dt>
            <dd className="font-medium">{article.medical_reviewer ?? "Not yet reviewed"}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Published</dt>
            <dd className="font-medium">{formatDate(article.published_at)}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Last reviewed</dt>
            <dd className="font-medium">{formatDate(article.last_reviewed_at)}</dd>
          </div>
        </dl>
        <div className="mt-5">
          <ShareButtons title={article.title} />
        </div>
      </header>
      <div className="shell mt-8 max-w-3xl space-y-8 pb-16">
        {article.is_sample ? (
          <Notice tone="warn" title="Sample article">
            This is example content showing how articles will look. It has not yet been written or
            reviewed by Aidah or a medical reviewer.
          </Notice>
        ) : null}
        {article.is_sponsored ? (
          <Notice tone="warn" title="Sponsored content">
            This article was produced with support from {article.sponsor_name ?? "a sponsor"}.
          </Notice>
        ) : null}
        <img
          src={article.image_url ?? categoryImage(article.category_slug)}
          alt=""
          width={1200}
          height={800}
          fetchPriority="high"
          className="aspect-video w-full rounded-xl border border-border bg-[#F8F7F2] object-cover"
        />
        <RichText text={article.body} />
        {article.key_takeaways.length ? (
          <section className="rounded-xl bg-forest p-6 text-forest-foreground sm:p-8">
            <h2 className="text-2xl">Key takeaways</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-coral">
              {article.key_takeaways.map((k) => (
                <li key={k}>{k}</li>
              ))}
            </ul>
          </section>
        ) : null}
        {article.references.length ? (
          <section>
            <h2 className="text-2xl">References and sources</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-[0.95rem]">
              {article.references.map((r) => (
                <li key={r.url}>
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary underline underline-offset-4"
                  >
                    {r.label}
                  </a>
                </li>
              ))}
            </ol>
          </section>
        ) : null}
        <HealthDisclaimer />
      </div>
      {related.length ? (
        <section className="border-t border-border bg-card">
          <div className="shell py-14">
            <h2 className="text-3xl">Related articles</h2>
            <div className="mt-8 grid gap-10 md:grid-cols-3">
              {related.map((a) => (
                <ArticleCard key={a.id} article={a} categories={categories} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </article>
  );
}
