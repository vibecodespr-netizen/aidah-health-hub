import { createFileRoute } from "@tanstack/react-router";
import { ContactChannels, ProsePage } from "@/components/site/simple";
import { Notice } from "@/components/site/parts";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => seo("About Aidah", "About Aidah Munzatsi, Kenyan health communicator, journalist and digital content creator."),
  component: Page,
});

function Page() {
  return (
    <ProsePage eyebrow="About Aidah" title="A health communicator, journalist and digital content creator" lead="Aidah Munzatsi makes health information clear, honest and free of shame for communities in Kenya.">
      <Notice title="Biography in progress">The sections below will be completed with details confirmed by Aidah. Nothing is published here until it has been verified.</Notice>
      <h2>Journey</h2><p>Personal and professional journey — to be supplied.</p>
      <h2>Journalism and media experience</h2><p>To be supplied.</p>
      <h2>Health communication work</h2><p>To be supplied.</p>
      <h2>Education and qualifications</h2><p>To be supplied.</p>
      <h2>Achievements and recognition</h2><p>To be supplied.</p>
      <h2>Media appearances</h2><p>To be supplied.</p>
      <h2>Professional biography</h2><p>A downloadable biography will be available here once approved.</p>
      <h2>Get in touch</h2><ContactChannels />
    </ProsePage>
  );
}
