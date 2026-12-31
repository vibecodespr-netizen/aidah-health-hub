import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { EmptyState, HealthDisclaimer, PageHeader, RouteError, RouteNotFound, SampleTag, ShareButtons } from "@/components/site/parts";
import { getQuiz } from "@/lib/content";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/myth-vs-fact")({
  head: () => seo("Myth vs Fact", "Test what you know about common health myths and see evidence-based explanations."),
  loader: async () => ({ quiz: await getQuiz() }),
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
  component: Quiz,
});

function Quiz() {
  const { quiz } = Route.useLoaderData();
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const done = quiz.length > 0 && quiz.every((q) => answers[q.id] !== undefined);
  const score = quiz.filter((q) => answers[q.id] === q.correct_index).length;
  return (
    <>
      <PageHeader eyebrow="Myth vs Fact" title="How much of what you've heard is true?" lead="Choose an answer to reveal the explanation." />
      <div className="shell max-w-3xl space-y-6 py-12 sm:py-16">
        {quiz.length === 0 ? <EmptyState title="Questions are coming soon" /> : null}
        {quiz.map((q, n) => {
          const picked = answers[q.id];
          return (
            <section key={q.id} className="rounded-xl border border-border bg-card p-6 sm:p-8">
              <p className="flex items-center gap-2 text-sm text-muted-foreground">Question {n + 1} of {quiz.length} {q.is_sample ? <SampleTag /> : null}</p>
              <h2 className="mt-2 text-2xl">{q.question}</h2>
              <div className="mt-5 grid gap-2 sm:grid-cols-2">
                {q.options.map((o, i) => (
                  <button key={o} type="button" disabled={picked !== undefined} aria-pressed={picked === i}
                    onClick={() => setAnswers((a) => ({ ...a, [q.id]: i }))}
                    className={cn("rounded-xl border px-4 py-3 text-left font-medium outline-hidden transition-colors focus-visible:ring-2 focus-visible:ring-ring",
                      picked === undefined ? "border-input hover:bg-accent" : i === q.correct_index ? "border-primary bg-primary text-primary-foreground" : picked === i ? "border-coral bg-coral-soft" : "border-border opacity-60")}>
                    {o}
                  </button>
                ))}
              </div>
              {picked !== undefined ? (
                <div className="mt-5 border-t border-border pt-5" role="status">
                  <p className="font-semibold">{picked === q.correct_index ? "That's right." : "Not quite."}</p>
                  <p className="mt-1 text-foreground/85">{q.explanation}</p>
                  <p className="mt-3 text-sm text-muted-foreground">
                    {q.source_url && q.source_label ? <>Source: <a href={q.source_url} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">{q.source_label}</a></> : "Source to be added at medical review."}
                    {q.reviewed ? "" : " · Awaiting medical review."}
                  </p>
                </div>
              ) : null}
            </section>
          );
        })}
        {done ? (
          <section className="rounded-xl bg-forest p-8 text-forest-foreground">
            <h2 className="text-3xl">You scored {score} out of {quiz.length}</h2>
            <div className="mt-5 flex flex-wrap items-center gap-3 text-foreground">
              <ShareButtons title={`I scored ${score}/${quiz.length} on Aidah Munzatsi's Myth vs Fact health quiz.`} />
              <Button variant="cream" size="sm" onClick={() => setAnswers({})}>Try again</Button>
            </div>
          </section>
        ) : null}
        <HealthDisclaimer />
      </div>
    </>
  );
}
