import { createFileRoute } from "@tanstack/react-router";
import { ProsePage } from "@/components/site/simple";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/disclaimer")({
  head: () => seo("Health information disclaimer", "Health content on this site is educational and does not replace professional medical advice."),
  component: Page,
});

function Page() {
  return (
    <ProsePage eyebrow="Legal" title="Health information disclaimer" lead="Please read this before relying on anything on this website.">
      <p>All health content on this website is for general education and awareness. It is not medical advice, diagnosis or treatment, and it does not create a patient relationship with Aidah Munzatsi.</p>
      <p>Always speak to a qualified health professional about your own situation. Never ignore or delay seeking care because of something you read or watched here. In an emergency, go to the nearest health facility immediately.</p>
      <p>Articles show their sources, publication date and review date so you can judge how current they are.</p>
    </ProsePage>
  );
}
