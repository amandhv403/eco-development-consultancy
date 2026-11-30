import { buildMetadata } from "@/lib/seo";
import { SplitHero } from "@/components/Heroes";
import { Section, SectionHead, CtaBand, ScopeNote, LineList } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { BarChartIllustration, DonutIllustration, KpiTile, LineChartIllustration } from "@/components/Charts";

export const metadata = buildMetadata({
  title: "Revenue & Business Performance",
  description:
    "Revenue improvement planning, pricing strategy, occupancy improvement, performance assessment, cost-control recommendations and operational efficiency for hospitality businesses.",
  path: "/revenue-business-performance",
});

export default function RevenuePage() {
  return (
    <>
      <SplitHero
        theme="t-light"
        scene="lake"
        bold
        eyebrow="Revenue & business performance"
        title={
          <>
            Look at the numbers <span className="text-moss">behind the experience.</span>
          </>
        }
        lead="Practical, evidence-based review of pricing, occupancy, costs and operations — so you know where to focus."
        primary={{ href: "/contact?type=business-transformation", label: "Request a performance review" }}
        secondary={{ href: "/services/revenue-business-performance-consultancy", label: "Service details" }}
      />

      <Section theme="t-white">
        <SectionHead
          eyebrow="What we measure"
          title="The handful of numbers that matter."
          lead="Tiles below show the structure of the KPIs we typically track. They contain no real figures."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <KpiTile label="Occupancy" hint="Share of available rooms sold, by season and day type." />
          <KpiTile label="Average daily rate" hint="Typical price achieved per room per night." />
          <KpiTile label="Revenue per available room" hint="How well room inventory converts into income." />
          <KpiTile label="Cost to serve" hint="Key operating costs relative to guest numbers." />
        </div>
        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          <LineChartIllustration />
          <BarChartIllustration />
          <DonutIllustration />
        </div>
      </Section>

      <Section theme="t-light">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead eyebrow="What we do" title="Seven areas of improvement." />
            <div className="mt-8">
              <ScopeNote title="No guarantees">
                We do not display invented financial results or promise revenue growth. We provide reasoned recommendations, transparent assumptions and a plan to test them.
              </ScopeNote>
            </div>
          </div>
          <LineList
            numbered
            items={[
              { title: "Revenue improvement planning", text: "Identifying the largest realistic sources of additional income." },
              { title: "Pricing strategy", text: "Rate structures, packages and seasonal pricing logic." },
              { title: "Occupancy improvement", text: "Understanding gaps by day and season, and targeting them." },
              { title: "Business performance assessment", text: "A structured review of product, people, brand and finances." },
              { title: "Cost-control recommendations", text: "Where spend can be reduced without hurting the guest experience." },
              { title: "Business growth strategy", text: "Sequencing growth moves against what the business can support." },
              { title: "Operational efficiency", text: "Simpler routines and better coordination between teams." },
            ]}
          />
        </div>
      </Section>

      <Reveal>
        <Section theme="t-forest" tight>
          <p className="display-serif max-w-3xl text-3xl md:text-4xl">Good numbers start with good records. We help you collect only what you need and use it every month.</p>
        </Section>
      </Reveal>

      <CtaBand scene="lake" href="/contact?type=business-transformation" title="Want a clearer view of performance?" text="Share the basics of your business. We will explain what a review would involve." label="Request a review" />
    </>
  );
}
