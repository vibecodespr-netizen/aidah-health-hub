import { createFileRoute } from "@tanstack/react-router";
import { ContactChannels, ProsePage } from "@/components/site/simple";
import { Notice } from "@/components/site/parts";
import { ContactForm } from "@/components/site/forms";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () => seo("Contact", "Confirmed contact details for Aidah Munzatsi."),
  component: Page,
});

function Page() {
  return (
    <ProsePage
      eyebrow="Contact"
      title="Reach Aidah through her confirmed channels"
      lead="Use the form below or the confirmed contact details. For partnerships and speaking, the Work With Aidah page has a fuller brief."
    >
      <ContactForm />
      <h2>Confirmed contact details</h2>
      <ContactChannels />
      <Notice tone="warn" title="Not for medical emergencies">
        Aidah cannot give personal medical advice. If you are unwell, please visit a health
        facility.
      </Notice>
    </ProsePage>
  );
}
