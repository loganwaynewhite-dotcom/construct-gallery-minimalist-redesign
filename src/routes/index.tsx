import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { IMG, meta } from "@/components/site-shell";

export const Route = createFileRoute("/")({
  head: () => meta("Construct Gallery — Atlanta", "Contemporary art, exhibitions and new perspectives at Construct Gallery in Atlanta.", IMG.renewal),
  component: Index,
});

const WALL = [
  { tag: "Closing Soon", title: "Pieces of Renewal", lines: ["Closing in October", "Book a viewing before it's gone"], img: IMG.renewal, to: "/exhibitions" as const },
  { tag: "Art Fair", title: "ATL Art Fair", lines: ["October 1 – 4, 2026", "206 Rogers St, Atlanta, GA 30317"], img: IMG.fair, to: "/exhibitions" as const },
  { tag: "Exhibitions", title: "Coming Soon", lines: ["Construct Gallery", "1200 Menlo Dr NW"], img: IMG.soon, to: "/exhibitions" as const },
];

function Index() {
  return (
    <>
      <section className="gallery-intro px-5 pb-12 pt-14 md:px-10 md:pb-16 md:pt-20 lg:px-16">
        <div className="flex items-center justify-between text-xs uppercase">
          <p>Contemporary art · Atlanta</p>
          <span className="hidden text-muted-foreground sm:block">Independent perspectives</span>
        </div>
        <h1 className="gallery-title mt-7 font-light leading-none">Construct</h1>
        <div className="mt-9 grid gap-7 border-t border-border pt-6 md:grid-cols-[1fr_1fr_auto] md:gap-12">
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground"><span className="mr-2 font-serif italic text-foreground">verb.</span> To build something or put together different parts to make something whole.</p>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground"><span className="mr-2 font-serif italic text-foreground">noun.</span> An idea containing various conceptual elements, agreed upon by people.</p>
          <a href="#program" aria-label="Explore the exhibitions" className="flex size-10 items-center justify-center self-end transition-transform hover:translate-y-1"><ArrowDown size={22} strokeWidth={1} /></a>
        </div>
      </section>

      <section id="program" className="scroll-mt-24">
        {WALL.map((w, i) => (
          <article key={w.title} className={`exhibition-wall border-b border-border px-5 pb-14 md:px-10 md:pb-20 lg:px-16 ${i > 0 ? "pt-14 md:pt-20" : ""}`}>
            <div className="mb-5 flex items-center justify-between text-xs uppercase">
              <p>{w.tag}</p>
              <span className="text-muted-foreground">0{i + 1} / 03</span>
            </div>
            <Link to={w.to} aria-label={`View ${w.title}`} className="group block overflow-hidden bg-muted">
              <img src={w.img} alt={w.title} loading={i === 0 ? "eager" : "lazy"} fetchPriority={i === 0 ? "high" : "auto"} className="gallery-photo w-full object-cover grayscale transition-transform duration-700 group-hover:scale-[1.015]" />
            </Link>
            <div className="mt-6 grid items-start gap-5 md:mt-8 md:grid-cols-[1.4fr_1fr_auto] md:gap-10">
              <h2 className="text-3xl font-light leading-tight md:text-5xl"><Link to={w.to} className="transition-opacity hover:opacity-60">{w.title}</Link></h2>
              <div className="space-y-1 text-sm leading-relaxed text-muted-foreground md:pt-2">{w.lines.map(l => <p key={l}>{l}</p>)}</div>
              <Link to={w.to} className="group flex w-fit items-center gap-5 border-b border-foreground pb-2 text-xs uppercase md:mt-2">View exhibition<ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.25} /></Link>
            </div>
          </article>
        ))}
      </section>

      <section className="px-5 py-16 md:px-10 md:py-24 lg:px-16">
        <p className="mb-9 text-xs uppercase text-muted-foreground">The gallery</p>
        <div className="grid gap-10 md:grid-cols-3 md:gap-16">
          {[
            { h: "Visit", p: "1200 Menlo Dr NW, Atlanta. Viewings by appointment.", to: "/visit" as const },
            { h: "About", p: "A space for putting different parts together to make something whole.", to: "/about" as const },
            { h: "Contact", p: "Inquiries, sales, press and private viewings.", to: "/contact" as const },
          ].map(c => (
            <Link key={c.h} to={c.to} className="group border-t border-border pt-5">
              <div className="flex items-center justify-between"><h3 className="text-3xl font-light">{c.h}</h3><ArrowUpRight className="size-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" strokeWidth={1} /></div>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">{c.p}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
