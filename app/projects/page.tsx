import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { NatureHero } from "@/components/Heroes";
import { Section, SectionHead, CtaBand, ButtonLink, Tag } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { ConceptFrame } from "@/components/Landscape";
import { inspirations } from "@/lib/content";

export const metadata = buildMetadata({
  title: "Projects & Portfolio",
  description:
    "Past, ongoing and upcoming projects, an inspiration gallery of concepts, case studies, before-and-after transformations and project opportunities. Concepts are always clearly labelled.",
  path: "/projects",
});

function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="border border-dashed border-fg/30 p-8 md:p-10">
      <Tag>Not yet published</Tag>
      <h3 className="mt-4 font-serif text-2xl">{title}</h3>
      <p className="mt-2 max-w-2xl leading-relaxed text-fg/70">{text}</p>
    </div>
  );
}

const opportunities = [
  "Lake or pond resort on privately owned land",
  "Farm-stay and agro-tourism conversion of an existing farm",
  "Village homestay cluster with shared brand and booking",
  "Renovation and repositioning of an existing resort or hotel",
  "Riverside or forest retreat on suitable land",
  "Destination or event venue development",
];

export default function ProjectsPage() {
  return (
    <>
      <NatureHero
        scene="mountain"
        eyebrow="Projects & portfolio"
        title={
          <>
            Honest about <span className="italic text-beige">what is real.</span>
          </>
        }
        lead="We keep real projects, planned projects and inspiration strictly separate — so you always know what you are looking at."
      />

      <Section theme="t-sand" tight>
        <div className="grid gap-px border border-fg/15 bg-fg/15 md:grid-cols-4">
          {[
            ["Past projects", "Real, verified, completed work only."],
            ["Ongoing projects", "Genuine active projects only."],
            ["Upcoming", "Clearly labelled as proposed or planned."],
            ["Inspiration", "Concepts, never completed work."],
          ].map(([t, d]) => (
            <div key={t} className="bg-bg p-6">
              <h2 className="font-serif text-2xl">{t}</h2>
              <p className="mt-1.5 text-sm text-fg/70">{d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section theme="t-nature" id="past">
        <SectionHead eyebrow="A · Past projects" title="Completed projects" />
        <div className="mt-10">
          <EmptyState
            title="No completed projects published yet."
            text="This section will list real, verified completed projects only — with genuine photography and what we actually did. We would rather show nothing than show something untrue."
          />
        </div>
      </Section>

      <Section theme="t-sand" id="ongoing">
        <SectionHead eyebrow="B · Ongoing projects" title="Projects in progress" />
        <div className="mt-10">
          <EmptyState title="No ongoing projects published yet." text="Active, genuine engagements will appear here with the client’s permission." />
        </div>
      </Section>

      <Section theme="t-nature" id="upcoming">
        <SectionHead
          eyebrow="C · Upcoming projects"
          title="Proposed & planned opportunities"
          lead="These are the kinds of projects we are looking to take on. They are proposed opportunities, not started or completed work."
        />
        <ul className="mt-10 grid gap-px border border-fg/15 bg-fg/15 md:grid-cols-2 lg:grid-cols-3">
          {opportunities.map((o) => (
            <li key={o} className="bg-bg p-6">
              <Tag>Proposed · Not started</Tag>
              <p className="mt-4 font-serif text-xl leading-snug">{o}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section theme="t-sand" id="gallery">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHead
            eyebrow="D · Project inspiration gallery"
            title="Fifteen concepts to spark ideas."
            lead="Every image is labelled Concept, Inspiration or Illustrative Design. None are our completed projects."
          />
          <ButtonLink href="/projects/inspiration-gallery" variant="ghost">
            Open the full gallery
          </ButtonLink>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {inspirations.slice(0, 8).map((i, idx) => (
            <Reveal key={i.title} delay={(idx % 4) * 70}>
              <ConceptFrame variant={i.scene} label={i.label} seed={i.title} className="aspect-[4/5]" />
              <p className="mt-3 font-serif text-xl">{i.title}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section theme="t-nature">
        <div className="grid gap-px border border-fg/15 bg-fg/15 md:grid-cols-2">
          <div className="bg-bg p-8 md:p-10">
            <p className="eyebrow">E · Project case studies</p>
            <h2 className="display-serif mt-4 text-3xl md:text-4xl">A reusable, professional case-study layout.</h2>
            <p className="mt-4 text-fg/70">See exactly how real projects will be presented — challenge, role, approach and outcome.</p>
            <Link href="/case-studies" className="link-arrow mt-6">
              View layout <span aria-hidden>→</span>
            </Link>
          </div>
          <div className="bg-bg p-8 md:p-10">
            <p className="eyebrow">F · Before &amp; after</p>
            <h2 className="display-serif mt-4 text-3xl md:text-4xl">Genuine transformation photographs only.</h2>
            <p className="mt-4 text-fg/70">Explore the comparison slider with an illustrative example while genuine photographs are collected.</p>
            <Link href="/before-after" className="link-arrow mt-6">
              Open before &amp; after <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </Section>

      <CtaBand
        title="G · Project opportunities"
        text="Landowners, farm owners, property owners and hospitality businesses are invited to discuss their projects with us. Early conversations are how every project begins."
      />
    </>
  );
}
