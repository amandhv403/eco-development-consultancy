import { buildMetadata } from "@/lib/seo";
import { SplitHero } from "@/components/Heroes";
import { Section, SectionHead, CtaBand, ScopeNote, LineList } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

export const metadata = buildMetadata({
  title: "Design, Architecture & Construction Coordination",
  description:
    "Architectural planning coordination, construction planning, contractor coordination, interior planning, facility development and project execution coordination.",
  path: "/design-architecture-construction",
});

const coordination = [
  { title: "Architectural planning coordination", text: "Turning your business brief into a design brief and managing the design conversation." },
  { title: "Construction planning", text: "Sequencing, packaging and programme thinking before the first contractor is appointed." },
  { title: "Contractor coordination", text: "Tender comparison support, clarification and day-to-day coordination." },
  { title: "Interior planning", text: "Interior direction, furniture and fittings planned with operations in mind." },
  { title: "Facility development", text: "Kitchens, wellness, events and service facilities planned as part of the whole." },
  { title: "Project execution coordination", text: "Progress, cost and change tracking, with plain-language updates." },
];

const timeline = [
  ["Brief", "Goals, scope and budget framework"],
  ["Concept", "Concept design by licensed designers"],
  ["Develop", "Drawings, specifications, approvals"],
  ["Tender", "Contractor selection"],
  ["Build", "Construction coordination"],
  ["Handover", "Snagging, documents, readiness"],
];

export default function DesignCoordinationPage() {
  return (
    <>
      <SplitHero
        theme="t-white"
        scene="blueprint"
        eyebrow="Design, architecture & construction coordination"
        title={
          <>
            Design and build, <span className="italic">kept in step.</span>
          </>
        }
        lead="An architectural-studio level of care for how your project is briefed, coordinated and delivered — with licensed professionals doing the licensed work."
        primary={{ href: "/contact?type=resort-development", label: "Discuss Your Project" }}
        secondary={{ href: "/services/design-architecture-construction-coordination", label: "Service details" }}
        caption="Concept · schematic"
      />

      <Section theme="t-light">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead eyebrow="What we coordinate" title="Six disciplines. One conversation." />
          </div>
          <LineList items={coordination} numbered />
        </div>
      </Section>

      <Section theme="t-white">
        <SectionHead eyebrow="Be clear about roles" title="Coordination is not licensed design." />
        <div className="mt-12 grid gap-px border border-fg/15 bg-fg/15 md:grid-cols-2">
          <Reveal className="bg-bg">
            <div className="p-8 md:p-10">
              <p className="eyebrow">We provide</p>
              <ul className="mt-5 space-y-3 text-fg/80">
                {[
                  "Business-led design briefs",
                  "Coordination between owner, designers and contractors",
                  "Programme, cost and decision tracking",
                  "Quality, snagging and handover coordination",
                  "Operational input into design",
                ].map((i) => (
                  <li key={i} className="flex gap-3">
                    <span className="text-accent">✓</span> {i}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal className="bg-bg" delay={100}>
            <div className="p-8 md:p-10">
              <p className="eyebrow">Carried out by licensed professionals</p>
              <ul className="mt-5 space-y-3 text-fg/80">
                {[
                  "Architectural design and drawings",
                  "Structural and services engineering",
                  "Surveys and statutory approvals",
                  "Legal and title matters",
                  "Construction works",
                ].map((i) => (
                  <li key={i} className="flex gap-3">
                    <span className="text-fg/50">→</span> {i}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
        <div className="mt-8 max-w-3xl">
          <ScopeNote>We help you appoint the right professionals and keep them aligned, but responsibility for licensed work always rests with the appointed licensed professional or contractor.</ScopeNote>
        </div>
      </Section>

      <Section theme="t-light">
        <SectionHead eyebrow="Development timeline" title="A typical sequence, adapted to your project." />
        <ol className="mt-12 grid border-l border-t border-fg/20 md:grid-cols-6">
          {timeline.map(([t, d], i) => (
            <li key={t} className="border-b border-r border-fg/20">
              <Reveal delay={i * 60}>
                <div className="p-6">
                  <span className="text-xs font-bold tracking-[0.2em] text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-4 font-serif text-2xl">{t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg/70">{d}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-xs text-fg/60">Timelines depend on feasibility, permissions, professional requirements and agreed contracts.</p>
      </Section>

      <CtaBand scene="blueprint" title="Planning to build or upgrade?" text="Tell us about the project and where you are in the process. We can help brief designers, compare contractors and keep the project on track." href="/contact?type=resort-development" />
    </>
  );
}
