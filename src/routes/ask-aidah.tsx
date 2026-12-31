import { createFileRoute } from "@tanstack/react-router";
import { ProsePage } from "@/components/site/simple";
import { Notice } from "@/components/site/parts";
import { QuestionForm } from "@/components/site/forms";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/ask-aidah")({
  head: () => seo("Ask Aidah", "Send a health education question to Aidah Munzatsi."),
  component: Page,
});

function Page() {
  return (
    <ProsePage
      eyebrow="Ask Aidah"
      title="Questions that deserve honest answers"
      lead="Community questions help decide which topics are covered next. You can ask anonymously."
    >
      <Notice tone="warn" title="This is not a medical consultation">
        Aidah cannot diagnose or advise on personal medical situations. For urgent or personal
        health concerns, please see a health professional.
      </Notice>
      <QuestionForm />
      <p className="text-sm text-muted-foreground">
        Questions are reviewed privately and are never published automatically.
      </p>
    </ProsePage>
  );
}
