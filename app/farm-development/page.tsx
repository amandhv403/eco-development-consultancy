import { buildMetadata } from "@/lib/seo";
import { SplitHero } from "@/components/Heroes";
import { Section, SectionHead, CtaBand, ScopeNote, LineList } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { ConceptFrame } from "@/components/Landscape";

export const metadata = buildMetadata({
  title: "Farm Development",
  description:
    "Farm planning, layout, integrated farming concepts, agro-tourism, facilities and farm business planning for farm owners in Bangladesh.",
  path: "/farm-development",
});

const enterprises = [
  { title: "Agriculture", text: "Crop and horticulture planning in the context of the land, water and local market." },
  { title: "Dairy", text: "Planning dairy as a business — facilities, flow and operating routines." },
  { title: "Poultry", text: "Poultry enterprise planning with attention to space, hygiene and management." },
  { title: "Fisheries", text: "Pond and water-based enterprise planning, including combined and integrated models." },
  { title: "Agro-tourism", text: "Farm stays, farm tours and food experiences that add income without disrupting production." },
  { title: "Integrated farming", text: "Combining activities so that outputs from one support another, where it makes sense." },
];

export default function FarmPage() {
  return (
    <>
      <SplitHero
        theme="t-sand"
        scene="farm"
        eyebrow="Farm development"
        title={
          <>
            Build a farm that works <span className="italic">as a business.</span>
          </>
        }
        lead="Planning, layout and business thinking for farm owners — from empty land to a well-organised farm, with agro-tourism as an option."
        primary={{ href: "/contact?type=farm-development", label: "Discuss Your Farm" }}
        secondary={{ href: "/services/farm-development-establishment", label: "Service details" }}
        caption="Illustrative design"
      />

      <Section theme="t-nature">
        <SectionHead eyebrow="Farm enterprises we plan around" title="Six directions — used alone or together." />
        <div className="mt-12 grid gap-px border border-fg/15 bg-fg/15 md:grid-cols-2 lg:grid-cols-3">
          {enterprises.map((e, i) => (
            <Reveal key={e.title} delay={(i % 3) * 80} className="bg-bg">
              <div className="h-full p-8">
                <div className="mb-6 h-1 w-10 bg-accent" />
                <h3 className="font-serif text-3xl">{e.title}</h3>
                <p className="mt-3 leading-relaxed text-fg/70">{e.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section theme="t-forest">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <ConceptFrame variant="farm" label="Concept" className="aspect-[4/3]" />
          </Reveal>
          <div>
            <SectionHead eyebrow="Planning & operations" title="Everything the farm needs, in the right place." />
            <div className="mt-6">
              <LineList
                items={[
                  { title: "Farm planning", text: "Goals, land, water and resources turned into a practical farm concept." },
                  { title: "Farm layout", text: "Fields, ponds, sheds, storage, access and visitor areas arranged to work together." },
                  { title: "Farm facilities", text: "Facility needs planned and briefed to qualified specialists." },
                  { title: "Farm business planning", text: "Revenue sources, phasing and basic operating model." },
                  { title: "Operational development", text: "Routines, roles and records so the farm can run reliably." },
                ]}
              />
            </div>
          </div>
        </div>
      </Section>

      <Section theme="t-nature" tight>
        <div className="max-w-3xl">
          <ScopeNote title="What we do — and don’t claim">
            We provide farm business planning, layout planning and project coordination. We do not claim to provide specialist agricultural, aquaculture or veterinary engineering. Where a project requires it, we involve qualified specialists and coordinate their work with the overall plan.
          </ScopeNote>
        </div>
      </Section>

      <CtaBand scene="farm" title="Starting or reshaping a farm?" text="Tell us about your land, water and goals. We will outline what a sensible first phase could look like." href="/contact?type=farm-development" />
    </>
  );
}
