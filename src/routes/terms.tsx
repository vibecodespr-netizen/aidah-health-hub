import { createFileRoute } from "@tanstack/react-router";
import { ProsePage } from "@/components/site/simple";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  head: () => seo("Terms and conditions", "Terms for using this website."),
  component: Page,
});

function Page() {
  return (
    <ProsePage eyebrow="Legal" title="Terms and conditions" lead="Draft — to be reviewed by a legal professional before launch.">
      <p>Content on this website is provided for general education. You may share links to it freely. Please do not copy or republish it as your own, or use Aidah Munzatsi’s name or image to promote products or services without written permission.</p>
      <p>Sponsored content is always clearly labelled.</p>
    </ProsePage>
  );
}
