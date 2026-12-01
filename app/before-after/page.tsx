import { buildMetadata } from "@/lib/seo";
import { DarkHero } from "@/components/Heroes";
import { Section, SectionHead, CtaBand, ScopeNote } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { Landscape } from "@/components/Landscape";
import { BeforeAfter } from "@/components/BeforeAfter";

export const metadata = buildMetadata({
  title: "Before & After",
  description:
    "An interactive before-and-after comparison. Currently an illustrative design; genuine transformation photographs will be added once real projects are completed.",
  path: "/before-after",
});

export default function BeforeAfterPage() {
  return (
    <>
      <DarkHero
        scene="blueprint"
        eyebrow="Before & after"
        title={
          <>
            See the <span className="text-lime">difference.</span>
          </>
        }
        lead="Transformation is easier to understand when you can see it. Below is an interactive comparison — currently an illustration, until genuine photographs are available."
        primary={{ href: "/renovation-business-transformation", label: "Renovation & transformation" }}
        secondary={{ href: "/contact?type=renovation", label: "Discuss a renovation" }}
      />

      <Section theme="t-charcoal">
        <SectionHead bold eyebrow="Illustrative comparison" title="Drag the handle." />
        <Reveal className="mt-10 max-w-5xl">
          <BeforeAfter
            before={<Landscape variant="treehouse" worn label="Illustrative: tired retreat before" />}
            after={<Landscape variant="treehouse" label="Illustrative: reimagined retreat after" />}
            note="Illustrative — one stock photograph shown in two colour treatments. Not a real project or client."
          />
        </Reveal>
        <Reveal className="mt-12 max-w-5xl">
          <BeforeAfter
            before={<Landscape variant="resort" worn label="Illustrative: tired resort before" />}
            after={<Landscape variant="resort" label="Illustrative: reimagined resort after" />}
            note="Illustrative — one stock photograph shown in two colour treatments. Not a real project or client."
          />
        </Reveal>
      </Section>

      <Section theme="t-light" tight>
        <div className="max-w-3xl">
          <ScopeNote title="Our rule for before & after">
            We only use genuine transformation photographs of real projects, with the owner’s permission. Until those exist, this page shows clearly labelled illustrative examples and nothing else.
          </ScopeNote>
        </div>
      </Section>

      <CtaBand theme="t-dark" scene="blueprint" href="/contact?type=renovation" title="Imagine your property reimagined." text="Tell us about the property and what you would like to change." />
    </>
  );
}
