import { createFileRoute, Link } from "@tanstack/react-router";
import { IMG, meta } from "@/components/site-shell";

export const Route = createFileRoute("/")({
  head: () => meta("Construct Gallery — Atlanta", "Construct is a contemporary art gallery at 1200 Menlo Dr NW, Atlanta."),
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
      <section className="border-b border-border px-5 py-20 md:px-10 md:py-32">
        <h1 className="text-[18vw] font-light leading-none tracking-tight md:text-[12vw]">Construct</h1>
        <div className="mt-10 grid gap-6 text-sm text-muted-foreground md:grid-cols-2 md:text-base">
          <p><span className="italic text-foreground">verb</span> [to construct] — to build something or put together different parts to make something whole.</p>
          <p><span className="italic text-foreground">noun</span> [a construct] — an idea or theory containing various conceptual elements, typically not one based on empirical evidence but agreed upon by people.</p>
        </div>
      </section>

      {WALL.map((w, i) => (
        <article key={w.title} className="grid border-b border-border md:grid-cols-2">
          <Link to={w.to} className={`group block overflow-hidden ${i % 2 ? "md:order-2" : ""}`}>
            <img
              src={w.img}
              alt={w.title}
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : "auto"}
              className="aspect-[4/5] w-full object-cover grayscale transition duration-700 group-hover:scale-[1.02] group-hover:grayscale-0"
            />
          </Link>
          <div className="flex flex-col justify-end gap-4 p-5 md:p-10">
            <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">{w.tag}</p>
            <h2 className="text-4xl font-light tracking-tight md:text-6xl">{w.title}</h2>
            <div className="text-sm uppercase tracking-[0.15em]">
              {w.lines.map((l) => <p key={l}>{l}</p>)}
            </div>
            <Link to={w.to} className="mt-4 w-fit border-b border-foreground pb-1 text-sm hover:opacity-50">View more</Link>
          </div>
        </article>
      ))}

      <section className="grid gap-px border-b border-border bg-border md:grid-cols-3">
        {[
          { h: "Visit", p: "1200 Menlo Dr NW, Atlanta. Viewings by appointment.", to: "/visit" as const },
          { h: "About", p: "A space for putting different parts together to make something whole.", to: "/about" as const },
          { h: "Contact", p: "Inquiries, sales, press and private viewings.", to: "/contact" as const },
        ].map((c) => (
          <Link key={c.h} to={c.to} className="block bg-background p-5 transition-colors hover:bg-muted md:p-10">
            <h3 className="text-2xl font-light">{c.h}</h3>
            <p className="mt-3 text-sm text-muted-foreground">{c.p}</p>
          </Link>
        ))}
      </section>
    </>
  );
}
