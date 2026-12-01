import { buildMetadata } from "@/lib/seo";
import { NatureHero } from "@/components/Heroes";
import { Section, SectionHead, CtaBand, ProcessTimeline } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { ConceptFrame, type SceneVariant } from "@/components/Landscape";

export const metadata = buildMetadata({
  title: "Resort & Homestay Development",
  description:
    "Concept-to-establishment support for eco-resorts, luxury resorts, nature retreats, treehouses, riverside resorts, village homestays, farm stays, guest houses, cottages and wellness retreats.",
  path: "/resort-homestay-development",
});

const types: { title: string; scene: SceneVariant; text: string; label: "Concept" | "Inspiration" | "Illustrative Design" }[] = [
  { title: "Eco-resorts", scene: "forest", text: "Low-impact stays led by landscape, local materials and honest sustainability.", label: "Concept" },
  { title: "Luxury resorts", scene: "resort", text: "High-service destinations with strong design and refined operations.", label: "Illustrative Design" },
  { title: "Nature retreats", scene: "mountain", text: "Quiet places to disconnect: forest, hill or open landscape.", label: "Inspiration" },
  { title: "Treehouses", scene: "treehouse", text: "Elevated cabins that touch the canopy lightly.", label: "Concept" },
  { title: "Riverside resorts", scene: "river", text: "River-facing stays, designed for monsoon and boat arrival.", label: "Concept" },
  { title: "Village homestays", scene: "treehouse", text: "Family-hosted stays with local food, crafts and stories.", label: "Inspiration" },
  { title: "Farm stays", scene: "farm", text: "Working-farm accommodation and agro-tourism experiences.", label: "Illustrative Design" },
  { title: "Guest houses & cottages", scene: "lake", text: "Smaller-scale stays with simple, dependable service.", label: "Inspiration" },
  { title: "Wellness retreats", scene: "forest", text: "Yoga, spa and slow-living programmes in quiet surroundings.", label: "Concept" },
];

export default function ResortHomestayPage() {
  return (
    <>
      <NatureHero
        tall
        scene="resort"
        eyebrow="Resort & Homestay Development"
        title={
          <>
            From a quiet piece of land <span className="italic text-beige">to a place guests remember.</span>
          </>
        }
        lead="Premium hospitality development support — from the first concept to a property that is ready to operate."
        primary={{ href: "/contact?type=resort-development", label: "Discuss a Resort Project" }}
        secondary={{ href: "/contact?type=homestay-development", label: "Discuss a Homestay" }}
      />

      <Section theme="t-nature">
        <SectionHead
          eyebrow="Accommodation concepts"
          title="Every kind of stay, planned as a business."
          lead="Concepts we regularly help owners explore. All images are illustrative and are not completed projects."
        />
        <div className="mt-14 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {types.map((t, i) => (
            <Reveal key={t.title} delay={(i % 3) * 80}>
              <ConceptFrame variant={t.scene} label={t.label} seed={t.title} className="aspect-[4/3]" />
              <h3 className="mt-5 font-serif text-2xl">{t.title}</h3>
              <p className="mt-1.5 text-[0.95rem] leading-relaxed text-fg/70">{t.text}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section theme="t-forest">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead eyebrow="Concept to establishment" title="How we support a project from idea to opening." />
            <p className="mt-6 max-w-sm text-fg/75">
              Hospitality projects succeed when design, construction, operations and marketing are planned together — not one after another.
            </p>
          </div>
          <ProcessTimeline
            steps={[
              { title: "Concept & positioning", text: "Who the guests are, what the experience is and how the property is different." },
              { title: "Site & facilities plan", text: "Accommodation mix, public spaces, services and phasing arranged on the site." },
              { title: "Design & build coordination", text: "Licensed designers and contractors briefed and coordinated against one plan." },
              { title: "Interior & facility readiness", text: "Furniture, fittings, kitchens and guest facilities specified and installed to standard." },
              { title: "Team, systems & bookings", text: "Staff structure, training, SOPs and booking routines prepared before opening." },
              { title: "Brand & launch", text: "Identity, website, photography and launch marketing ready for the first guests." },
            ]}
          />
        </div>
      </Section>

      <CtaBand scene="resort" title="Planning a resort, retreat or homestay?" text="Share your site and your idea. We will help you shape the concept and decide the sensible first phase." href="/contact?type=resort-development" />
    </>
  );
}
