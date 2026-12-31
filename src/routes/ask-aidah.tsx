import { createFileRoute } from "@tanstack/react-router";
import { ProsePage } from "@/components/site/simple";
import { Notice } from "@/components/site/parts";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/ask-aidah")({
  head: () => seo("Ask Aidah", "Send a health education question to Aidah Munzatsi."),
  component: Page,
});

function Page() {
  return (
    <ProsePage eyebrow="Ask Aidah" title="Questions that deserve honest answers" lead="Community questions help decide which topics are covered next.">
      <Notice tone="warn" title="This is not a medical consultation">Aidah cannot diagnose or advise on personal medical situations. For urgent or personal health concerns, please see a health professional.</Notice>
      <p>The anonymous question form is still being built and is not yet accepting submissions. Questions will always be reviewed privately and never published automatically.</p>
    </ProsePage>
  );
}
