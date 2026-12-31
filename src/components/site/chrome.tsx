import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Facebook, Instagram, Menu, Music2, ShieldCheck, Twitter, Youtube, Globe } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { mainNav, site } from "@/config/site";
import { getSocialLinks } from "@/lib/content";
import { socialLinks as sampleLinks } from "@/content/sample";
import type { SocialLink } from "@/lib/types";

const icons: Record<string, typeof Globe> = { tiktok: Music2, facebook: Facebook, instagram: Instagram, youtube: Youtube, x: Twitter, twitter: Twitter };

export function useSocialLinks(): SocialLink[] {
  const { data } = useQuery({ queryKey: ["social-links"], queryFn: getSocialLinks, staleTime: 5 * 60_000 });
  return data ?? sampleLinks;
}

export function SocialIcons() {
  const confirmed = useSocialLinks().filter((l) => l.confirmed && l.url && /^https:\/\//.test(l.url));
  if (confirmed.length === 0) {
    return (
      <p className="text-sm opacity-80">
        Official social accounts are being confirmed.{" "}
        <Link to="/verify" className="font-semibold underline underline-offset-4">How to verify</Link>
      </p>
    );
  }
  return (
    <ul className="flex flex-wrap gap-2">
      {confirmed.map((l) => {
        const Icon = icons[l.platform.toLowerCase()] ?? Globe;
        return (
          <li key={l.id}>
            <a href={l.url ?? undefined} target="_blank" rel="noopener noreferrer me" aria-label={`Aidah on ${l.platform}`} className="flex size-11 items-center justify-center rounded-full border border-current/25 transition-colors hover:bg-current/10">
              <Icon className="size-5" aria-hidden />
            </a>
          </li>
        );
      })}
    </ul>
  );
}

function Wordmark() {
  return (
    <Link to="/" className="flex items-center gap-3 rounded-md outline-hidden focus-visible:ring-2 focus-visible:ring-ring" aria-label="Aidah Munzatsi — home">
      <img src="/favicon.svg" alt="" width={36} height={36} className="size-9" />
      <span className="leading-none">
        <span className="block font-display text-xl font-medium tracking-tight">{site.name}</span>
        <span className="mt-1 block text-[0.625rem] font-bold uppercase tracking-[0.18em] text-muted-foreground">Health Communicator</span>
      </span>
    </Link>
  );
}

const extraNav = [
  { to: "/verify", label: "Verify With Aidah" },
  { to: "/ask-aidah", label: "Ask Aidah" },
  { to: "/myth-vs-fact", label: "Myth vs Fact" },
  { to: "/directory", label: "Health Directory" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">
        Skip to content
      </a>
      <div className="bg-forest text-forest-foreground">
        <div className="shell flex items-center justify-between gap-4 py-2 text-xs sm:text-sm">
          <p className="flex min-w-0 items-center gap-2">
            <ShieldCheck className="size-4 shrink-0 text-coral" aria-hidden />
            <span className="truncate">The official website of Aidah Munzatsi</span>
          </p>
          <Link to="/verify" className="shrink-0 font-semibold underline underline-offset-4">Verify With Aidah</Link>
        </div>
      </div>
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="shell flex items-center justify-between gap-6 py-3.5">
          <Wordmark />
          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-1">
              {mainNav.filter((n) => n.to !== "/work-with-aidah").map((n) => (
                <li key={n.to}>
                  <Link to={n.to} activeOptions={{ exact: n.to === "/" }} className="rounded-full px-3 py-2 text-[0.95rem] font-medium text-foreground/80 outline-hidden transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring data-[status=active]:text-primary data-[status=active]:underline data-[status=active]:decoration-coral data-[status=active]:decoration-2 data-[status=active]:underline-offset-8">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild variant="forest" className="hidden sm:inline-flex"><Link to="/work-with-aidah">Work With Aidah</Link></Button>
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon-lg" className="xl:hidden" aria-label="Open menu"><Menu aria-hidden /></Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[88vw] max-w-sm overflow-y-auto bg-background">
                <SheetHeader>
                  <SheetTitle className="font-display text-2xl font-medium">Menu</SheetTitle>
                  <SheetDescription className="sr-only">Site navigation</SheetDescription>
                </SheetHeader>
                <nav aria-label="Mobile" className="px-4 pb-8">
                  <ul className="divide-y divide-border">
                    {[...mainNav, ...extraNav].map((n) => (
                      <li key={n.to}>
                        <Link to={n.to} onClick={() => setOpen(false)} activeOptions={{ exact: n.to === "/" }} className="block py-3.5 font-display text-xl data-[status=active]:text-primary">
                          {n.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </>
  );
}

const footerCols = [
  { title: "Explore", links: [{ to: "/about", label: "About Aidah" }, { to: "/health-hub", label: "Health Hub" }, { to: "/watch-and-learn", label: "Watch & Learn" }, { to: "/resources", label: "Resources" }] },
  { title: "Community", links: [{ to: "/ask-aidah", label: "Ask Aidah" }, { to: "/myth-vs-fact", label: "Myth vs Fact" }, { to: "/directory", label: "Health Directory" }, { to: "/verify", label: "Verify With Aidah" }] },
  { title: "Work together", links: [{ to: "/work-with-aidah", label: "Work With Aidah" }, { to: "/contact", label: "Contact" }] },
  { title: "Legal", links: [{ to: "/privacy", label: "Privacy policy" }, { to: "/terms", label: "Terms and conditions" }, { to: "/disclaimer", label: "Health information disclaimer" }] },
] as const;

export function SiteFooter() {
  return (
    <footer className="bg-forest text-forest-foreground">
      <div className="shell py-14 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <p className="font-display text-3xl">{site.name}</p>
            <p className="mt-4 max-w-sm text-forest-foreground/75">
              Making health information accessible, understandable and meaningful — one conversation at a time.
            </p>
            <div className="mt-6"><SocialIcons /></div>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {footerCols.map((col) => (
              <div key={col.title}>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-coral">{col.title}</p>
                <ul className="mt-4 space-y-2.5 text-[0.95rem]">
                  {col.links.map((l) => (
                    <li key={l.to}><Link to={l.to} className="text-forest-foreground/85 underline-offset-4 hover:text-forest-foreground hover:underline">{l.label}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-14 border-t border-forest-foreground/15 pt-6 text-sm text-forest-foreground/70">
          <p>Health content on this site is for education only and does not replace professional medical advice.</p>
          <p className="mt-2">© {new Date().getUTCFullYear()} {site.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
