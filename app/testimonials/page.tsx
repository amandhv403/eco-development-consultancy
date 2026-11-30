import { buildMetadata } from "@/lib/seo";
import { NatureHero } from "@/components/Heroes";
import { Section, SectionHead, CtaBand, ScopeNote } from "@/components/ui";

export const metadata = buildMetadata({
  title: "Client Testimonials",
  description:
    "We publish only genuine client testimonials with permission. None have been published yet, as we have not yet completed client projects.",
  path: "/testimonials",
});

export default function TestimonialsPage() {
  return (
    <>
      <NatureHero
        scene="river"
        eyebrow="Client testimonials"
        title={
          <>
            Earned, <span className="italic text-beige">not invented.</span>
          </>
        }
        lead="We have not published any testimonials yet because we do not publish words we have not been given."
      />

      <Section theme="t-nature">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <SectionHead eyebrow="Our commitment" title="Only real words from real clients." />
            <div className="mt-8 space-y-4 leading-relaxed text-fg/75">
              <p>Each testimonial will be shown with the client’s written permission, their role and the project it refers to.</p>
              <p>We will never write, edit the meaning of, or purchase testimonials.</p>
            </div>
          </div>
          <figure className="border border-dashed border-fg/30 p-8 md:p-10">
            <p className="eyebrow">Layout preview · placeholder</p>
            <blockquote className="mt-5 font-serif text-3xl leading-snug text-fg/35">“[Client comment, only with written permission.]”</blockquote>
            <figcaption className="mt-5 text-sm text-fg/50">[Client name or role] · [Project type, location]</figcaption>
          </figure>
        </div>
        <div className="mt-12 max-w-3xl">
          <ScopeNote title="Template only">The quote above is a placeholder and not a real testimonial.</ScopeNote>
        </div>
      </Section>

      <CtaBand title="Start a project worth talking about." />
    </>
  );
}
