import { createFileRoute } from "@tanstack/react-router";
import { IMG, meta, PageHeader } from "@/components/site-shell";

export const Route = createFileRoute("/about")({
  head: () => meta("About — Construct Gallery", "About Construct, a contemporary art gallery in Atlanta.", IMG.soon),
  component: About,
});

function About() {
  return (
    <>
      <PageHeader eyebrow="About" title="The Gallery" />
      <section className="grid gap-10 px-5 py-16 md:grid-cols-2 md:px-10 lg:px-16">
        <div className="space-y-6 text-lg font-light leading-relaxed">
          <p>Construct is a contemporary art gallery located at 1200 Menlo Dr NW in Atlanta, Georgia.</p>
          <p>Its name holds two meanings: to build something by putting different parts together to make something whole, and an idea agreed upon by people. The gallery exists between the two — a place where artists, collectors and the community come together around new work.</p>
        </div>
        <img src={IMG.soon} alt="Construct Gallery" loading="lazy" className="aspect-[4/5] w-full object-cover grayscale" />
      </section>
    </>
  );
}
