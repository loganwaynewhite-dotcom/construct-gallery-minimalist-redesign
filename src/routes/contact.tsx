import { createFileRoute } from "@tanstack/react-router";
import { meta, PageHeader } from "@/components/site-shell";

export const Route = createFileRoute("/contact")({
  head: () => meta("Contact — Construct Gallery", "Get in touch with Construct Gallery for inquiries, sales and viewings."),
  component: Contact,
});

function Contact() {
  return (
    <>
      <PageHeader eyebrow="Contact" title="Get in Touch" />
      <section className="grid gap-10 px-5 py-16 md:grid-cols-2 md:px-10 lg:px-16">
        <div className="space-y-8">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Gallery</p>
            <p className="mt-3 text-2xl font-light">1200 Menlo Dr NW<br />Atlanta, GA</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Follow</p>
            <a href="https://www.instagram.com/constructgallery/" target="_blank" rel="noreferrer" className="mt-3 block text-2xl font-light hover:opacity-50">@constructgallery</a>
          </div>
        </div>
        <p className="text-lg font-light leading-relaxed text-muted-foreground">
          For inquiries about artworks, private viewings, press or collaborations, reach out on Instagram or visit the gallery.
        </p>
      </section>
    </>
  );
}
