import { buildMetadata } from "@/lib/seo";
import { SplitHero } from "@/components/Heroes";
import { Section, SectionHead, FeatureGrid, ScopeNote, CtaBand } from "@/components/ui";
import { expertiseAreas } from "@/lib/content";

export const metadata = buildMetadata({
  title: "Our Expertise",
  description:
    "The areas we focus on — development planning, project coordination, hospitality operations, tourism, branding and business performance — and where specialist professionals are required.",
  path: "/expertise",
});

export default function ExpertisePage() {
  return (
    <>
      <SplitHero
        theme="t-light"
        scene="mountain"
        eyebrow="Our expertise"
        title={
          <>
            Where we focus. <span className="italic">And where we call in specialists.</span>
          </>
        }
        lead="We describe our areas of focus plainly. We do not list qualifications we have not yet verified and published."
        primary={{ href: "/services", label: "See our services" }}
      />

      <Section theme="t-white">
        <SectionHead eyebrow="Areas of focus" title="Six disciplines that come together on a project." />
        <div className="mt-12">
          <FeatureGrid items={expertiseAreas} cols={3} />
        </div>
      </Section>

      <Section theme="t-light" tight>
        <div className="grid gap-8 lg:grid-cols-2">
          <ScopeNote title="Credentials">
            Team qualifications, memberships and licences will be published on the Team &amp; Network page only once supplied and verified.
          </ScopeNote>
          <ScopeNote title="Specialist work">
            Architecture, engineering, surveying, legal, financial, agricultural and aquaculture specialist work is performed by appropriately licensed or qualified professionals appointed for the project.
          </ScopeNote>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
