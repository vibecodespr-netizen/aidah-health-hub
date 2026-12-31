import { createFileRoute } from "@tanstack/react-router";
import { ContactChannels, ProsePage } from "@/components/site/simple";
import { EnquiryForm } from "@/components/site/forms";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/work-with-aidah")({
  head: () =>
    seo(
      "Work With Aidah",
      "Speaking, moderation, health campaigns, media training and health communication consultancy with Aidah Munzatsi.",
    ),
  component: Page,
});

function Page() {
  return (
    <ProsePage
      eyebrow="Work With Aidah"
      title="Partner on health communication that reaches people"
      lead="Public speaking and keynotes, panel moderation, health awareness campaigns, digital health communication, media training, public health communications consultancy, and brand and NGO partnerships."
    >
      <h2>Send an enquiry</h2>
      <p>
        Share a few details and Aidah will get back to you using the contact information you
        provide.
      </p>
      <EnquiryForm />
      <h2>Prefer email or phone?</h2>
      <ContactChannels />
      <h2>Media kit</h2>
      <p>
        An approved biography, audience demographics, verified platform statistics, services and
        case studies will be available to download here once confirmed.
      </p>
      <h2>Sponsored work</h2>
      <p>
        All sponsored content is clearly disclosed, and health-related partners are vetted before
        any collaboration.
      </p>
    </ProsePage>
  );
}
