import { Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/exhibitions", label: "Exhibitions" },
  { to: "/about", label: "About" },
  { to: "/visit", label: "Visit" },
  { to: "/contact", label: "Contact" },
] as const;

const SOCIAL = [
  { href: "https://www.instagram.com/constructgallery/", label: "Instagram" },
  { href: "https://www.linkedin.com/company/constructgallery/", label: "LinkedIn" },
  { href: "https://www.youtube.com/@ConstructGallery", label: "YouTube" },
  { href: "https://www.tiktok.com/@constructgallery", label: "TikTok" },
];

export function SiteShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-border bg-background">
        <div className="flex h-16 items-center justify-between px-5 md:px-10">
          <Link to="/" className="text-lg font-semibold tracking-[0.35em]">CONSTRUCT</Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="relative h-8 w-8"
          >
            <span className={`absolute left-1 right-1 h-px bg-foreground transition-transform duration-300 ${open ? "top-1/2 rotate-45" : "top-[11px]"}`} />
            <span className={`absolute left-1 right-1 h-px bg-foreground transition-transform duration-300 ${open ? "top-1/2 -rotate-45" : "top-[20px]"}`} />
          </button>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-30 bg-background pt-16 transition-opacity duration-300 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
        aria-hidden={!open}
      >
        <nav className="flex h-full flex-col justify-between px-5 py-10 md:px-10">
          <ul className="space-y-1">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link
                  to={n.to}
                  onClick={() => setOpen(false)}
                  tabIndex={open ? 0 : -1}
                  className="block text-5xl font-light tracking-tight transition-opacity hover:opacity-50 md:text-7xl"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-6 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            {SOCIAL.map((s) => (
              <a key={s.href} href={s.href} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1} className="hover:text-foreground">{s.label}</a>
            ))}
          </div>
        </nav>
      </div>

      <main className="pt-16">{children}</main>

      <footer className="border-t border-border px-5 py-12 md:px-10">
        <div className="grid gap-10 text-sm md:grid-cols-4">
          <div>
            <p className="font-semibold tracking-[0.35em]">CONSTRUCT</p>
          </div>
          <div className="text-muted-foreground">
            <p>1200 Menlo Dr NW</p>
            <p>Atlanta, GA</p>
          </div>
          <div className="flex flex-col gap-1 text-muted-foreground">
            {NAV.slice(1).map((n) => (
              <Link key={n.to} to={n.to} className="hover:text-foreground">{n.label}</Link>
            ))}
          </div>
          <div className="flex flex-col gap-1 text-muted-foreground">
            {SOCIAL.map((s) => (
              <a key={s.href} href={s.href} target="_blank" rel="noreferrer" className="hover:text-foreground">{s.label}</a>
            ))}
          </div>
        </div>
        <p className="mt-12 text-xs text-muted-foreground">© {new Date().getFullYear()} Construct Gallery</p>
      </footer>
    </div>
  );
}

export function PageHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <section className="border-b border-border px-5 pb-12 pt-20 md:px-10 md:pt-28">
      <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">{eyebrow}</p>
      <h1 className="mt-4 text-5xl font-light tracking-tight md:text-8xl">{title}</h1>
    </section>
  );
}

export const IMG = {
  renewal: "https://static.wixstatic.com/media/573023_70bb96a231484ba78742ef8eaf5ad9f3~mv2.jpg/v1/fill/w_1270,h_1666,al_c,q_85,enc_avif,quality_auto/DSCF6996%20copy.jpg",
  fair: "https://static.wixstatic.com/media/573023_7da6262dd51946a4b9e8fdadcd173a17~mv2.jpg/v1/fill/w_1270,h_1666,fp_0.51_0.50,q_85,enc_avif,quality_auto/DSCF4560-Edit.jpg",
  soon: "https://static.wixstatic.com/media/573023_df9adee33ebd458eaaccb93cb6fe218a~mv2.jpg/v1/fill/w_1270,h_1666,fp_0.50_0.50,q_85,enc_avif,quality_auto/Screen%20Shot%202026-09-13%20at%208_13_edited.jpg",
};

export function meta(title: string, description: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
