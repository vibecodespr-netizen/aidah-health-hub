import type { ReactNode } from "react";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { site } from "@/config/site";
import { PageHeader } from "./parts";

export function ProsePage({ eyebrow, title, lead, children }: { eyebrow: string; title: string; lead?: string; children: ReactNode }) {
  return (
    <>
      <PageHeader eyebrow={eyebrow} title={title} {...(lead ? { lead } : {})} />
      <div className="shell max-w-3xl space-y-6 py-12 text-lg sm:py-16 [&_h2]:pt-6 [&_h2]:text-3xl [&_li]:mt-2 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:marker:text-coral">{children}</div>
    </>
  );
}

export function ContactChannels() {
  const c = site.contacts;
  const item = "flex items-start gap-4 rounded-xl border border-border bg-card p-5";
  return (
    <ul className="grid gap-3 text-base">
      <li className={item}><Mail className="mt-1 size-5 shrink-0 text-primary" aria-hidden /><div className="min-w-0"><p className="font-semibold">Brand and creator enquiries</p><a className="break-all text-primary underline underline-offset-4" href={`mailto:${c.brandEmail}`}>{c.brandEmail}</a></div></li>
      <li className={item}><Mail className="mt-1 size-5 shrink-0 text-primary" aria-hidden /><div className="min-w-0"><p className="font-semibold">Health show and media</p><a className="break-all text-primary underline underline-offset-4" href={`mailto:${c.mediaEmail}`}>{c.mediaEmail}</a></div></li>
      <li className={item}><Phone className="mt-1 size-5 shrink-0 text-primary" aria-hidden /><div><p className="font-semibold">Business phone</p><a className="text-primary underline underline-offset-4" href={`tel:${c.phoneE164}`}>{c.phoneDisplay}</a></div></li>
      <li className={item}><MessageCircle className="mt-1 size-5 shrink-0 text-primary" aria-hidden /><div><p className="font-semibold">WhatsApp (business)</p><a className="text-primary underline underline-offset-4" href={c.whatsapp} target="_blank" rel="noopener noreferrer">Message {c.phoneDisplay}</a></div></li>
    </ul>
  );
}
