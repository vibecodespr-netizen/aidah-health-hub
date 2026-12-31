import { createFileRoute } from "@tanstack/react-router";
import { ContactChannels, ProsePage } from "@/components/site/simple";
import { Notice } from "@/components/site/parts";
import { bio } from "@/content/bio";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    seo(
      "About Aidah",
      "About Aidah Munzatsi, Kenyan health communicator, journalist and digital content creator.",
    ),
  component: Page,
});

function Page() {
  return (
    <ProsePage
      eyebrow="About Aidah"
      title="A health communicator, journalist and digital content creator"
      lead={bio.intro}
    >
      <Notice title="Biography awaiting approval">
        The details below are structured as proposed content. Nothing is presented as a confirmed
        credential, affiliation, award or statistic until Aidah approves it.
      </Notice>

      <p className="font-display text-2xl text-primary">{bio.headline}</p>

      <h2>Professional roles (proposed)</h2>
      <ul>
        {bio.roles.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>

      {bio.sections.map((section) => (
        <section key={section.title}>
          <h2>{section.title}</h2>
          <p className="text-sm text-muted-foreground">Status: pending Aidah approval</p>
          <dl className="mt-4 space-y-4">
            {section.items.map((item) => (
              <div key={item.label} className="rounded-xl border border-border bg-card p-4">
                <dt className="text-sm font-semibold text-primary">{item.label}</dt>
                <dd className="mt-1 text-base text-foreground/90">{item.value}</dd>
                {item.note ? (
                  <p className="mt-2 text-sm text-muted-foreground">{item.note}</p>
                ) : null}
              </div>
            ))}
          </dl>
        </section>
      ))}

      <h2>Professional biography</h2>
      <p>
        A downloadable approved biography will be made available here once supplied and confirmed.
        No file is published until approved.
      </p>

      <h2>Get in touch</h2>
      <ContactChannels />
    </ProsePage>
  );
}
