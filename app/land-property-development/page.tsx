import { buildMetadata } from "@/lib/seo";
import { NatureHero } from "@/components/Heroes";
import { Section, SectionHead, LineList, CtaBand, ScopeNote, ProcessTimeline } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { ConceptFrame } from "@/components/Landscape";

export const metadata = buildMetadata({
  title: "Land & Property Development",
  description:
    "Land assessment, development consultation, land-use planning, master planning, infrastructure and landscape coordination, and business opportunity planning for landowners.",
  path: "/land-property-development",
});

const offerings = [
  { title: "Land assessment", text: "Access, terrain, water, surroundings and constraints, documented in plain language." },
  { title: "Development consultation", text: "Honest discussion of what the land could responsibly become — and what it should not." },
  { title: "Land-use planning", text: "Matching uses to the land: stay, farm, activity, service and conservation areas." },
  { title: "Master planning", text: "A coordinated layout for arrival, accommodation, activities and services." },
  { title: "Site utilisation", text: "Making sure each part of the site earns its place — and nothing is wasted." },
  { title: "Infrastructure planning", text: "Roads, water, power, drainage and waste coordinated at planning level." },
  { title: "Landscape development coordination", text: "Planting, water features and paths that make the site feel intentional." },
  { title: "Business opportunity planning", text: "Linking the preferred land use to a workable business model and phasing." },
];

export default function LandPage() {
  return (
    <>
      <NatureHero
        tall
        scene="aerial"
        eyebrow="Land & Property Development"
        title={
          <>
            See what your land <span className="italic text-beige">can become.</span>
          </>
        }
        lead="Unused land is only an opportunity once it has a plan. We help you read your site, compare realistic directions and move forward in confident stages."
        primary={{ href: "/contact?type=land-development", label: "Discuss Your Land" }}
        secondary={{ href: "/services/land-property-development-consultancy", label: "Service details" }}
      />

      <Section theme="t-nature">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead eyebrow="What we do" title="From a plot on paper to a plan you can act on." />
          </div>
          <LineList items={offerings} numbered />
        </div>
      </Section>

      <Section theme="t-sand">
        <SectionHead
          eyebrow="Opportunity paths"
          title="One plot, several possible futures."
          lead="The right direction depends on the site, the market and your goals. These illustrate the kinds of options we help you compare."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            { t: "Farm & agro-tourism", s: "farm" as const, d: "Productive land with a welcoming visitor layer." },
            { t: "Resort or retreat", s: "lake" as const, d: "Nature-led accommodation and experiences." },
            { t: "Mixed-use, phased", s: "aerial" as const, d: "Start small, learn, and add stages as the business grows." },
          ].map((o, i) => (
            <Reveal key={o.t} delay={i * 90}>
              <ConceptFrame variant={o.s} label="Concept" className="aspect-[4/3]" />
              <h3 className="mt-4 font-serif text-2xl">{o.t}</h3>
              <p className="mt-1.5 text-fg/70">{o.d}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section theme="t-nature">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead eyebrow="How it works" title="A staged path from land to business." />
            <div className="mt-8">
              <ScopeNote>
                We coordinate assessment and planning. Surveys, legal title checks, zoning and environmental approvals must be completed by qualified professionals and the relevant authorities, and may affect what is possible.
              </ScopeNote>
            </div>
          </div>
          <ProcessTimeline
            steps={[
              { title: "Visit & listen", text: "We walk the land with you and hear your goals and constraints." },
              { title: "Assess", text: "We document strengths, risks and unknowns, and list which professional checks will be needed." },
              { title: "Compare options", text: "Two or three realistic directions are outlined with effort, risk and potential." },
              { title: "Plan the first phase", text: "A first stage is defined that tests the idea without overcommitting." },
              { title: "Coordinate delivery", text: "Designers, surveyors and contractors are briefed and coordinated against the plan." },
            ]}
          />
        </div>
      </Section>

      <CtaBand scene="aerial" title="Own land and not sure where to begin?" text="Send us a few details about the site. We will suggest a sensible first step — often just a conversation and a site visit." href="/contact?type=land-development" />
    </>
  );
}
