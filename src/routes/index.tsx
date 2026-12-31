import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Activity,
  Apple,
  Baby,
  Brain,
  Droplets,
  HeartPulse,
  Pill,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  ArticleCard,
  ResourceCard,
  RouteError,
  RouteNotFound,
  SectionHeading,
  VideoCard,
} from "@/components/site/parts";
import { NewsletterForm } from "@/components/site/forms";
import { services, site } from "@/config/site";
import { getArticles, getCategories, getResources, getVideos } from "@/lib/content";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => seo("Breaking Taboos. Simplifying Health.", site.description),
  loader: async () => {
    const [categories, articles, videos, resources] = await Promise.all([
      getCategories(),
      getArticles(),
      getVideos(),
      getResources(),
    ]);
    return {
      categories,
      articles: articles.slice(0, 3),
      videos: videos.slice(0, 2),
      resources: resources.slice(0, 3),
    };
  },
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
  component: Home,
});

const topicIcons = [HeartPulse, Droplets, ShieldCheck, Pill, Baby, Brain, Apple, Activity];
const trust = ["Professional credentials", "Media appearances", "Partnerships", "Achievements"];

function Home() {
  const { categories, articles, videos, resources } = Route.useLoaderData();
  return (
    <>
      <section className="shell grid gap-10 py-12 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16">
        <div>
          <p className="eyebrow rise">Health education · Kenya</p>
          <h1 className="rise mt-5 text-[2.6rem] sm:text-6xl lg:text-7xl">
            Breaking Taboos. Simplifying Health.{" "}
            <span className="italic text-primary">Empowering Communities.</span>
          </h1>
          <p className="rise mt-6 max-w-xl text-lg text-muted-foreground sm:text-xl">
            Making health information accessible, understandable and meaningful — one conversation
            at a time.
          </p>
          <div className="rise mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link to="/health-hub">
                Explore Health Guides <ArrowRight aria-hidden />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/work-with-aidah">Work With Aidah</Link>
            </Button>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="absolute -bottom-4 -left-4 h-2/3 w-2/3 rounded-xl bg-coral" aria-hidden />
          <figure className="relative">
            <img
              src="/images/aidah/aidah-munzatsi-portrait.jpg"
              alt="Aidah Munzatsi, Kenyan health communicator and journalist"
              width={607}
              height={670}
              fetchPriority="high"
              decoding="async"
              className="relative aspect-[4/5] w-full rounded-xl object-cover object-[center_18%] shadow-soft"
            />
            <figcaption className="mt-2 text-xs text-muted-foreground">
              Temporary preview image — pending final sign-off.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="shell py-12">
          <p className="eyebrow">Trust and impact</p>
          <ul className="mt-6 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {trust.map((t) => (
              <li key={t} className="bg-card p-6">
                <p className="font-display text-xl">{t}</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Verified details will be published here once confirmed by Aidah.
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="shell py-16 sm:py-24">
        <SectionHeading
          eyebrow="Featured health topics"
          title="Start with what matters to you"
          lead="Plain-language guides on the subjects people most often find hard to ask about."
        />
        <ul className="mt-10 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c, i) => {
            const Icon = topicIcons[i % topicIcons.length] ?? HeartPulse;
            return (
              <li
                key={c.slug}
                className="group relative bg-card p-6 transition-colors hover:bg-accent"
              >
                <div className="flex items-center justify-between">
                  <Icon className="size-7 text-primary" aria-hidden />
                  <span className="font-display text-sm text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-8 text-xl">
                  <Link
                    to="/topics/$slug"
                    params={{ slug: c.slug }}
                    className="outline-hidden after:absolute after:inset-0 focus-visible:underline"
                  >
                    {c.name}
                  </Link>
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{c.description}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="shell pb-16 sm:pb-24">
        <SectionHeading
          eyebrow="Latest from the Health Hub"
          title="Read, understand, share"
          action={
            <Button asChild variant="link" className="px-0">
              <Link to="/health-hub">
                All articles <ArrowRight aria-hidden />
              </Link>
            </Button>
          }
        />
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          {articles.map((a) => (
            <ArticleCard key={a.id} article={a} categories={categories} />
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="shell grid gap-16 py-16 sm:py-24 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Watch & Learn"
              title="Featured videos"
              action={
                <Button asChild variant="link" className="px-0">
                  <Link to="/watch-and-learn">
                    All videos <ArrowRight aria-hidden />
                  </Link>
                </Button>
              }
            />
            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              {videos.map((v) => (
                <VideoCard key={v.id} video={v} categories={categories} />
              ))}
            </div>
          </div>
          <div>
            <SectionHeading
              eyebrow="Resources"
              title="Popular health guides"
              action={
                <Button asChild variant="link" className="px-0">
                  <Link to="/resources">
                    All guides <ArrowRight aria-hidden />
                  </Link>
                </Button>
              }
            />
            <div className="mt-8 grid gap-4">
              {resources.map((r) => (
                <ResourceCard key={r.id} resource={r} categories={categories} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-forest text-forest-foreground">
        <div className="shell grid gap-10 py-16 sm:py-24 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-coral">
              Work With Aidah
            </p>
            <h2 className="mt-3 text-3xl sm:text-5xl">
              Health communication that people actually understand
            </h2>
            <p className="mt-5 max-w-md text-forest-foreground/80">
              For NGOs, healthcare organisations, institutions and brands that want to reach
              communities with clarity and care.
            </p>
            <Button asChild size="lg" variant="cream" className="mt-8">
              <Link to="/work-with-aidah">
                Start an enquiry <ArrowRight aria-hidden />
              </Link>
            </Button>
          </div>
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {services.slice(0, 6).map((s) => (
              <li key={s.title} className="border-t border-forest-foreground/20 py-5">
                <p className="font-display text-xl">{s.title}</p>
                <p className="mt-1 text-sm text-forest-foreground/75">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="newsletter" className="shell py-16 sm:py-24">
        <div className="grid gap-8 rounded-xl bg-coral-soft p-8 sm:p-12 lg:grid-cols-2 lg:items-start">
          <div>
            <p className="eyebrow">Newsletter</p>
            <h2 className="mt-3 text-3xl sm:text-4xl">Health updates, straight to you</h2>
            <p className="mt-4 max-w-md text-foreground/80">
              Occasional, plain-language health education. No spam, no selling your details.
            </p>
          </div>
          <div>
            <NewsletterForm />
          </div>
        </div>
      </section>
    </>
  );
}
