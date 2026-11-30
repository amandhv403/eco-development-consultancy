import { buildMetadata } from "@/lib/seo";
import { SplitHero } from "@/components/Heroes";
import { Section, SectionHead, CtaBand, ProcessTimeline, ScopeNote } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

export const metadata = buildMetadata({
  title: "Business Planning & Consultancy",
  description:
    "Initial consultation, feasibility assessment, business model planning, project development planning, budget and scope planning, roadmap and project proposal.",
  path: "/business-planning-consultancy",
});

const deliverables = [
  { t: "Initial consultation", d: "A structured conversation about your goals, land or property, and constraints." },
  { t: "Feasibility assessment", d: "A planning-level view of whether the idea can work on this site, with this market." },
  { t: "Business model planning", d: "How the project earns money, who it serves and what it needs to run." },
  { t: "Project development planning", d: "Sequence of design, build, set-up and launch." },
  { t: "Budget & scope planning", d: "An indicative scope and budget framework to guide decisions." },
  { t: "Development roadmap", d: "Phases, decisions and dependencies on a single page." },
  { t: "Project proposal", d: "A written document suitable for partners, family or lenders." },
];

export default function BusinessPlanningPage() {
  return (
    <>
      <SplitHero
        theme="t-light"
        scene="forest"
        bold
        eyebrow="Business planning & consultancy"
        title={
          <>
            Every great project <span className="text-moss">starts with a plan.</span>
          </>
        }
        lead="Test the idea, shape the business and leave with a roadmap — before significant money is committed."
        primary={{ href: "/contact?type=general", label: "Book an initial consultation" }}
        secondary={{ href: "/services/business-planning-consultancy", label: "Service details" }}
      />

      <Section theme="t-white">
        <SectionHead eyebrow="What you receive" title="Seven building blocks of a sound plan." />
        <div className="mt-12 grid gap-px border border-fg/15 bg-fg/15 md:grid-cols-2 lg:grid-cols-4">
          {deliverables.map((d, i) => (
            <Reveal key={d.t} delay={(i % 4) * 70} className="bg-bg">
              <div className="h-full p-7">
                <span className="text-xs font-bold tracking-[0.2em] text-accent">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-6 font-serif text-2xl leading-snug">{d.t}</h3>
                <p className="mt-2 text-[0.93rem] leading-relaxed text-fg/70">{d.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section theme="t-light">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead eyebrow="How planning works" title="From conversation to roadmap." />
            <div className="mt-8">
              <ScopeNote>
                Planning-level assessments are not substitutes for legal, financial, engineering or regulatory advice. We tell you which specialist checks your project will need.
              </ScopeNote>
            </div>
          </div>
          <ProcessTimeline
            steps={[
              { title: "Initial consultation", text: "We listen first. No pressure and no obligation." },
              { title: "Assess", text: "Site, market and resources reviewed against the idea." },
              { title: "Model", text: "Business model options compared honestly." },
              { title: "Plan", text: "Scope, budget framework and phasing drafted with you." },
              { title: "Propose", text: "A written proposal and a recommended first step." },
            ]}
          />
        </div>
      </Section>

      <CtaBand scene="forest" href="/contact?type=general" label="Book an initial consultation" title="Have an idea that needs shaping?" text="Tell us what you have in mind. We will help turn it into a plan you can act on." />
    </>
  );
}
