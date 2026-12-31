import { createFileRoute } from "@tanstack/react-router";
import { ContactChannels, ProsePage } from "@/components/site/simple";
import { Notice } from "@/components/site/parts";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () => seo("Contact", "Confirmed contact details for Aidah Munzatsi."),
  component: Page,
});

function Page() {
  return (
    <ProsePage eyebrow="Contact" title="Reach Aidah through her confirmed channels" lead="These are the only contact details confirmed for professional enquiries.">
      <ContactChannels />
      <Notice tone="warn" title="Not for medical emergencies">Aidah cannot give personal medical advice. If you are unwell, please visit a health facility.</Notice>
    </ProsePage>
  );
}
