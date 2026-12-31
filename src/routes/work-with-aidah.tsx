import { createFileRoute } from "@tanstack/react-router";
import { ContactChannels, ProsePage } from "@/components/site/simple";
import { Notice } from "@/components/site/parts";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/work-with-aidah")({
  head: () => seo("Work With Aidah", "Speaking, moderation, health campaigns, media training and health communication consultancy with Aidah Munzatsi."),
  component: Page,
});

function Page() {
  return (
    <ProsePage eyebrow="Work With Aidah" title="Partner on health communication that reaches people" lead="Public speaking and keynotes, panel moderation, health awareness campaigns, digital health communication, media training, public health communications consultancy, and brand and NGO partnerships.">
      <Notice title="How to enquire today">The online enquiry form is still being built. For now, please email or call using the confirmed details below and include your organisation, the service you need, proposed date, location and any budget guidance.</Notice>
      <ContactChannels />
      <h2>Media kit</h2><p>An approved biography, audience demographics, verified platform statistics, services and case studies will be available to download here once confirmed.</p>
      <h2>Sponsored work</h2><p>All sponsored content is clearly disclosed, and health-related partners are vetted before any collaboration.</p>
    </ProsePage>
  );
}
