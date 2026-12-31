import { createFileRoute } from "@tanstack/react-router";
import { ContactChannels, ProsePage } from "@/components/site/simple";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/verify")({
  head: () => seo("Verify With Aidah", "Aidah Munzatsi official channels, and how to spot and report impersonation."),
  component: Page,
});

function Page() {
  return (
    <ProsePage eyebrow="Verify With Aidah" title="Make sure it is really Aidah" lead="Fake accounts and fake health promotions cause real harm. Use this page to check what is genuine.">
      <h2>Confirmed contact channels</h2><ContactChannels />
      <h2>Official social accounts</h2><p>Account links will be listed here once each one has been confirmed by Aidah. Until then, treat any account not reachable from this page with caution.</p>
      <h2>How to spot a fake</h2>
      <ul><li>It asks you for money, M-Pesa payments, PINs or passwords.</li><li>It sells medicines, supplements or miracle cures in her name.</li><li>It contacts you first with urgent offers, prizes or jobs.</li><li>The username is slightly misspelt or the account is very new.</li><li>It is not listed on this page.</li></ul>
      <h2>Report something suspicious</h2><p>An online report form is being built. For now, please send the account name or link, the platform and a screenshot to the brand email above. Reports are reviewed privately by a person; nothing is labelled as fraudulent automatically.</p>
    </ProsePage>
  );
}
