import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { NatureHero } from "@/components/Heroes";
import { Section, SectionHead, LineList, CtaBand, ScopeNote } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { ConceptFrame } from "@/components/Landscape";
import { aboutBlocks, journey } from "@/lib/content";
import { brand } from "@/lib/brand";

export const metadata = buildMetadata({
  title: "About Us",
  description:
    "Our vision, mission and philosophy: a development, hospitality, tourism and property consultancy guiding owners from first idea to a professionally managed business.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <NatureHero
        scene="lake"
        eyebrow="About us"
        title={
          <>
            Consultants for the whole journey — <span className="italic text-beige">not just one step of it.</span>
          </>
        }
        lead="A development, hospitality, tourism, property and business management consultancy for owners who want their land and properties to become well-run businesses."
      />

      <Section theme="t-nature">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
          <Reveal>
            <p className="eyebrow">Company introduction</p>
            <h2 className="display-serif mt-5 text-4xl md:text-5xl">{brand.name} is a new brand, built to be a complete development and management partner.</h2>
          </Reveal>
          <Reveal delay={120} className="space-y-5 text-lg leading-relaxed text-fg/80">
            <p>
              We work with landowners, farm owners, homeowners, and resort and hotel owners who want to build or improve a business around land,
              property or hospitality — especially in nature-rich settings.
            </p>
            <p>
              Our starting market is Bangladesh. The way we work, and the way this brand is presented, is designed so that it can support projects
              beyond Bangladesh in the future.
            </p>
            <p className="text-base text-fg/60">
              This is a new brand. We do not claim a history, awards or a portfolio we have not yet earned — see our{" "}
              <Link className="underline underline-offset-4" href="/projects">
                Projects page
              </Link>{" "}
              for how we label real work, concepts and plans.
            </p>
          </Reveal>
        </div>
      </Section>

      <Section theme="t-forest" tight>
        <div className="grid gap-12 md:grid-cols-2 md:gap-20">
          <Reveal>
            <p className="eyebrow">Our vision</p>
            <p className="display-serif mt-5 text-3xl leading-snug md:text-4xl">{aboutBlocks.vision}</p>
          </Reveal>
          <Reveal delay={120}>
            <p className="eyebrow">Our mission</p>
            <p className="display-serif mt-5 text-3xl leading-snug md:text-4xl">{aboutBlocks.mission}</p>
          </Reveal>
        </div>
      </Section>

      <Section theme="t-sand">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHead eyebrow="Our philosophy" title="Four beliefs that shape every project." />
          <LineList items={aboutBlocks.philosophy} numbered />
        </div>
      </Section>

      <Section theme="t-nature">
        <SectionHead eyebrow="What we do" title="We connect the roles that usually work apart." />
        <div className="mt-12 grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="space-y-5 text-lg leading-relaxed text-fg/80">
            <p>
              On most projects an owner ends up juggling a consultant, an architect, a contractor, a manager and a marketing agency — each with a
              different idea of the goal. We bring these roles together around one plan.
            </p>
            <p>
              Sometimes that means doing the work ourselves; sometimes it means coordinating qualified partners and licensed professionals on a
              project basis. We always tell you which is which.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <ol className="grid grid-cols-2 border-l border-t border-fg/15 sm:grid-cols-5">
              {journey.map((j, i) => (
                <li key={j} className="border-b border-r border-fg/15 p-4">
                  <span className="font-serif text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <p className="mt-2 font-serif text-lg">{j}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </Section>

      <Section theme="t-sand">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionHead eyebrow="Our approach" title="Listen. Assess. Coordinate. Establish. Improve." />
            <div className="mt-8">
              <LineList items={aboutBlocks.approach} numbered />
            </div>
          </div>
          <Reveal>
            <ConceptFrame variant="forest" label="Illustrative" className="aspect-[4/5]" />
          </Reveal>
        </div>
      </Section>

      <Section theme="t-nature">
        <SectionHead eyebrow="Our development philosophy" title="Develop lightly. Operate well. Grow in stages." />
        <div className="mt-12 grid gap-px border border-fg/15 bg-fg/15 md:grid-cols-3">
          {[
            ["Respect the land", "Water, slopes, trees, soil and views shape the plan. Where a design fights the site, we question the design."],
            ["Design for operations", "Back-of-house, staffing, bookings and maintenance are planned alongside the guest-facing spaces."],
            ["Phase the investment", "Build what the business can support, learn from it, then expand. Staged growth reduces risk."],
          ].map(([t, d]) => (
            <Reveal key={t} className="bg-bg">
              <div className="h-full p-8">
                <h3 className="font-serif text-2xl">{t}</h3>
                <p className="mt-3 leading-relaxed text-fg/70">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 max-w-3xl">
          <ScopeNote title="Professional boundaries">
            Licensed architectural, engineering, legal, financial and specialist agricultural work is carried out by appropriately qualified professionals. We coordinate that work; we do not replace it.
          </ScopeNote>
        </div>
      </Section>

      <Section theme="t-forest">
        <SectionHead eyebrow="Our long-term vision" title="Where we want to go." lead={aboutBlocks.longTerm} />
      </Section>

      <CtaBand scene="lake" />
    </>
  );
}
