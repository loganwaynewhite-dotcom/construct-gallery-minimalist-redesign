import { createFileRoute } from "@tanstack/react-router";
import { meta, PageHeader } from "@/components/site-shell";

export const Route = createFileRoute("/visit")({
  head: () => meta("Visit — Construct Gallery", "Visit Construct Gallery at 1200 Menlo Dr NW, Atlanta."),
  component: Visit,
});

function Visit() {
  return (
    <>
      <PageHeader eyebrow="Visit" title="Plan a Visit" />
      <section className="grid gap-px bg-border md:grid-cols-3">
        {[
          { h: "Address", lines: ["1200 Menlo Dr NW", "Atlanta, GA"] },
          { h: "Hours", lines: ["By appointment"] },
          { h: "Viewings", lines: ["Book a private viewing", "through the contact page"] },
        ].map((c) => (
          <div key={c.h} className="bg-background p-5 md:p-10 lg:p-16">
            <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">{c.h}</p>
            <div className="mt-4 text-2xl font-light">{c.lines.map((l) => <p key={l}>{l}</p>)}</div>
          </div>
        ))}
      </section>
      <iframe
        title="Map to Construct Gallery"
        src="https://www.google.com/maps?q=1200+Menlo+Dr+NW+Atlanta+GA&output=embed"
        className="h-[480px] w-full border-y border-border grayscale"
        loading="lazy"
      />
    </>
  );
}
