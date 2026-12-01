import { buildMetadata } from "@/lib/seo";
import { SplitHero } from "@/components/Heroes";
import { Section, CtaBand, ScopeNote } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { ConceptFrame } from "@/components/Landscape";
import { inspirations } from "@/lib/content";

export const metadata = buildMetadata({
  title: "Project Inspiration Gallery",
  description:
    "Fifteen illustrated concepts for nature-based hospitality and tourism — lake resorts, treehouses, riverside retreats, farm tourism, village homestays and more. Concepts only, not completed projects.",
  path: "/projects/inspiration-gallery",
});

export default function GalleryPage() {
  return (
    <>
      <SplitHero
        theme="t-nature"
        scene="treehouse"
        eyebrow="Inspiration gallery"
        title={
          <>
            Fifteen ideas <span className="italic">worth exploring.</span>
          </>
        }
        lead="A visual collection of concepts for nature-based hospitality and tourism. They are here to inspire conversations — they are not our completed projects."
        primary={{ href: "/contact", label: "Discuss a concept" }}
        caption="Inspiration · Illustrative"
      />

      <Section theme="t-sand" tight>
        <div className="max-w-3xl">
          <ScopeNote title="How to read this gallery">
            Every image carries a label — <strong>Concept</strong>, <strong>Inspiration</strong> or <strong>Illustrative Design</strong>. Images are royalty-free stock photographs. They do not depict our projects, clients or specific locations. Some concepts, such as floating structures, require specialist engineering and approvals.
          </ScopeNote>
        </div>
      </Section>

      <Section theme="t-nature">
        <div className="grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {inspirations.map((i, idx) => (
            <Reveal key={i.title} delay={(idx % 3) * 80}>
              <ConceptFrame variant={i.scene} label={i.label} seed={i.title} className="aspect-[4/3]" />
              <h2 className="mt-5 font-serif text-2xl">
                <span className="mr-2 text-sm text-accent">{String(idx + 1).padStart(2, "0")}</span>
                {i.title}
              </h2>
              <p className="mt-1.5 text-[0.95rem] leading-relaxed text-fg/70">{i.text}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <CtaBand title="Inspired by one of these?" text="Tell us which concept interests you and about your land or property. We will help you test whether it could work." />
    </>
  );
}
