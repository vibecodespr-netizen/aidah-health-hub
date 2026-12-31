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

      <figure className="not-prose overflow-hidden rounded-xl border border-border bg-card">
        <img
          src="/images/aidah/aidah-munzatsi-portrait.jpg"
          alt="Aidah Munzatsi, Kenyan health communicator and journalist"
          width={607}
          height={670}
          loading="lazy"
          decoding="async"
          className="aspect-[4/5] w-full object-cover object-[center_18%] sm:aspect-[5/4] sm:object-[center_20%]"
        />
        <figcaption className="px-4 py-3 text-xs text-muted-foreground">
          Temporary preview image — pending final sign-off.
        </figcaption>
      </figure>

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

      <h2>Media moments</h2>
      <p className="text-sm text-muted-foreground">Preview images — pending final sign-off.</p>
      <div className="not-prose mt-4 grid gap-4 sm:grid-cols-3">
        {[
          {
            src: "/images/aidah/aidah-media-1.jpg",
            alt: "Aidah Munzatsi portrait preview",
            w: 387,
            h: 516,
          },
          {
            src: "/images/aidah/aidah-media-2.jpg",
            alt: "Aidah Munzatsi portrait preview",
            w: 335,
            h: 597,
          },
          {
            src: "/images/aidah/aidah-media-3.jpg",
            alt: "Aidah Munzatsi portrait preview",
            w: 363,
            h: 550,
          },
        ].map((img) => (
          <figure key={img.src} className="overflow-hidden rounded-xl border border-border bg-card">
            <img
              src={img.src}
              alt={img.alt}
              width={img.w}
              height={img.h}
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full object-cover object-[center_20%]"
            />
          </figure>
        ))}
      </div>
      <p className="mt-2 text-xs text-muted-foreground">
        Temporary preview images — pending final sign-off.
      </p>

      <h2>Get in touch</h2>
      <ContactChannels />
    </ProsePage>
  );
}
