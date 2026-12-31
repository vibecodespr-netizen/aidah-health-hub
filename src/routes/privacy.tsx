import { createFileRoute } from "@tanstack/react-router";
import { ContactChannels, ProsePage } from "@/components/site/simple";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () => seo("Privacy policy", "How this website handles personal information."),
  component: Page,
});

function Page() {
  return (
    <ProsePage eyebrow="Legal" title="Privacy policy" lead="Draft — to be reviewed by a legal professional before launch.">
      <p>This website collects personal information only when you choose to send it, for example by contacting Aidah. It is used only to respond to you and is never sold.</p>
      <p>Visit statistics, when enabled, record only which pages are viewed, without names or advertising trackers.</p>
      <p>To ask for your information to be corrected or deleted, use the contact details below.</p><ContactChannels />
    </ProsePage>
  );
}
