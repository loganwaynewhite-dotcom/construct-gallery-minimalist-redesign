import { createFileRoute } from "@tanstack/react-router";
import { IMG, meta, PageHeader } from "@/components/site-shell";

export const Route = createFileRoute("/exhibitions")({
  head: () => meta("Exhibitions — Construct Gallery", "Current and upcoming exhibitions and art fairs at Construct Gallery."),
  component: Exhibitions,
});

const ITEMS = [
  { status: "Current — Closing in October", title: "Pieces of Renewal", where: "Construct Gallery, 1200 Menlo Dr NW", img: IMG.renewal },
  { status: "Art Fair", title: "ATL Art Fair", where: "October 1 – 4, 2026 · 206 Rogers St, Atlanta, GA 30317", img: IMG.fair },
  { status: "Upcoming", title: "Coming Soon", where: "Construct Gallery", img: IMG.soon },
];

function Exhibitions() {
  return (
    <>
      <PageHeader eyebrow="Program" title="Exhibitions" />
      <section className="grid gap-x-6 gap-y-14 px-5 py-16 md:grid-cols-3 md:px-10 lg:px-16">
        {ITEMS.map((x) => (
          <article key={x.title}>
            <img src={x.img} alt={x.title} loading="lazy" className="aspect-[4/5] w-full object-cover grayscale transition-transform duration-700 hover:scale-[1.01]" />
            <p className="mt-5 text-xs uppercase tracking-[0.2em] text-muted-foreground">{x.status}</p>
            <h2 className="mt-2 text-3xl font-light">{x.title}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{x.where}</p>
          </article>
        ))}
      </section>
    </>
  );
}
