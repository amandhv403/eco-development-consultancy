import { buildMetadata } from "@/lib/seo";
import { SplitHero } from "@/components/Heroes";
import { Section, SectionHead, CtaBand, ScopeNote, FeatureGrid } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

export const metadata = buildMetadata({
  title: "Master Planning & Site Development",
  description:
    "Land-use planning, site zoning, resort and farm layouts, space utilisation, landscape and infrastructure planning coordination.",
  path: "/master-planning-site-development",
});

const topics = [
  { title: "Land-use planning", text: "Deciding what each part of the land is for, based on terrain, access, water and business needs." },
  { title: "Site zoning", text: "Grouping arrival, accommodation, food, activity, service and conservation zones sensibly." },
  { title: "Resort layouts", text: "Arranging rooms, public areas and back-of-house for guest comfort and efficient service." },
  { title: "Farm layouts", text: "Fields, ponds, sheds and visitor areas that work together and stay safe." },
  { title: "Space utilisation", text: "Ensuring areas earn their place and leaving room for phased growth." },
  { title: "Landscape planning", text: "Planting, water, paths and views arranged to feel natural and be maintainable." },
  { title: "Infrastructure planning", text: "Roads, utilities, drainage and waste considered early so they don’t constrain design later." },
];

/** A schematic site-zoning diagram. Concept only. */
function ZoningDiagram() {
  return (
    <figure className="relative border border-fg/20 bg-card p-4">
      <svg viewBox="0 0 600 420" className="w-full" role="img" aria-label="Schematic site-zoning diagram: arrival, accommodation, activity, service, water and landscape zones. Concept only.">
        <rect x="10" y="10" width="580" height="400" fill="none" stroke="currentColor" strokeOpacity="0.5" strokeDasharray="6 5" />
        <rect x="30" y="300" width="130" height="90" className="fill-fg/10" stroke="currentColor" strokeOpacity="0.5" />
        <text x="95" y="350" textAnchor="middle" fontSize="13" className="fill-fg">Arrival</text>
        <rect x="190" y="40" width="230" height="140" className="fill-accent/25" stroke="currentColor" strokeOpacity="0.5" />
        <text x="305" y="115" textAnchor="middle" fontSize="13" className="fill-fg">Accommodation</text>
        <rect x="190" y="210" width="150" height="100" className="fill-fg/10" stroke="currentColor" strokeOpacity="0.5" />
        <text x="265" y="265" textAnchor="middle" fontSize="13" className="fill-fg">Food &amp; social</text>
        <rect x="450" y="40" width="120" height="110" className="fill-fg/10" stroke="currentColor" strokeOpacity="0.5" />
        <text x="510" y="100" textAnchor="middle" fontSize="13" className="fill-fg">Activities</text>
        <rect x="370" y="250" width="200" height="140" className="fill-accent/15" stroke="currentColor" strokeOpacity="0.5" />
        <text x="470" y="325" textAnchor="middle" fontSize="13" className="fill-fg">Water / landscape</text>
        <rect x="30" y="40" width="130" height="90" className="fill-fg/5" stroke="currentColor" strokeOpacity="0.5" />
        <text x="95" y="90" textAnchor="middle" fontSize="13" className="fill-fg">Services</text>
        <path d="M30 345 L 180 345 L 180 200 L 300 200 L 300 180" fill="none" className="stroke-accent" strokeWidth="3" strokeDasharray="2 6" strokeLinecap="round" />
        <text x="300" y="400" textAnchor="middle" fontSize="11" className="fill-fg" fillOpacity="0.6">Illustrative zoning — not a real site</text>
      </svg>
      <figcaption className="mt-2 text-xs text-fg/60">Schematic only. Real plans are prepared from your survey data with licensed professionals.</figcaption>
    </figure>
  );
}

export default function MasterPlanningPage() {
  return (
    <>
      <section className="t-light bg-bg text-fg">
        <SplitHero
          theme="t-light"
          scene="aerial"
          eyebrow="Master planning & site development"
          title={
            <>
              Give every part of the site <span className="italic">a purpose.</span>
            </>
          }
          lead="Coordinated planning that links land, buildings, landscape and infrastructure into one workable site."
          primary={{ href: "/contact?type=land-development", label: "Discuss Your Site" }}
          secondary={{ href: "/services/master-planning-site-development", label: "Service details" }}
          caption="Concept · aerial illustration"
        />
      </section>

      <Section theme="t-white">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <Reveal>
            <SectionHead eyebrow="What a master plan decides" title="The layout that makes the business possible." />
            <p className="mt-6 text-lg leading-relaxed text-fg/75">
              A master plan connects every decision — where guests arrive, where they sleep, where they eat, where services run and where nature is left alone. Good planning prevents expensive rework and gives you a clear order for building.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <ZoningDiagram />
          </Reveal>
        </div>
      </Section>

      <Section theme="t-light">
        <SectionHead eyebrow="Planning scope" title="Seven areas we coordinate." />
        <div className="mt-12">
          <FeatureGrid items={topics} cols={3} />
        </div>
        <div className="mt-10 max-w-3xl">
          <ScopeNote>
            We coordinate master planning and prepare the brief. Statutory site plans, surveys, engineering drawings and approvals are prepared by licensed professionals.
          </ScopeNote>
        </div>
      </Section>

      <CtaBand scene="aerial" title="Have a site that needs a plan?" text="Send us the location and what you hope to build. We will outline how a master plan could proceed." href="/contact?type=land-development" />
    </>
  );
}
