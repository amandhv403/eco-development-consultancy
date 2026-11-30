import { buildMetadata } from "@/lib/seo";
import { NatureHero } from "@/components/Heroes";
import { Section, SectionHead, LineList, CtaBand } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { whyUs } from "@/lib/content";

export const metadata = buildMetadata({
  title: "Why Choose Us",
  description:
    "Six principles behind how we work: one partner across the journey, business first, honest scope, rooted in the landscape, phased investment and no invented promises.",
  path: "/why-choose-us",
});

export default function WhyPage() {
  return (
    <>
      <NatureHero
        scene="forest"
        eyebrow="Why choose us"
        title={
          <>
            Principles you can <span className="italic text-beige">hold us to.</span>
          </>
        }
        lead="We are a new brand, so we will not ask you to take our history on trust. Instead, here is how we promise to work."
      />

      <Section theme="t-nature">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead eyebrow="Six commitments" title="What working with us looks like." />
          </div>
          <LineList items={whyUs} numbered />
        </div>
      </Section>

      <Section theme="t-sand">
        <SectionHead eyebrow="What we will never do" title="Five promises of restraint." />
        <div className="mt-12 grid gap-px border border-fg/15 bg-fg/15 md:grid-cols-2 lg:grid-cols-5">
          {[
            "Invent projects, clients or testimonials",
            "Present concept images as completed work",
            "Guarantee revenue, occupancy or returns",
            "Claim licences or qualifications we do not hold",
            "Hide who delivers which part of the work",
          ].map((t, i) => (
            <Reveal key={t} delay={i * 60} className="bg-bg">
              <div className="h-full p-7">
                <span className="font-serif text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-5 font-serif text-xl leading-snug">{t}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <CtaBand scene="forest" />
    </>
  );
}
