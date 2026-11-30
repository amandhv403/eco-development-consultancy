import { buildMetadata } from "@/lib/seo";
import { SplitHero } from "@/components/Heroes";
import { Section, SectionHead, FeatureGrid, Container } from "@/components/ui";
import { EnquiryForm } from "@/components/EnquiryForm";

export const metadata = buildMetadata({
  title: "Work With Us",
  description:
    "Professional partnerships and collaboration: architects, engineers, hospitality specialists, agricultural experts, marketers and other professionals who share our standards.",
  path: "/work-with-us",
});

export default function WorkWithUsPage() {
  return (
    <>
      <SplitHero
        theme="t-light"
        scene="mountain"
        eyebrow="Work with us"
        title={
          <>
            Build the network <span className="italic">with us.</span>
          </>
        }
        lead="We coordinate qualified professionals on a project basis. If you share our standards — honest scope, respect for place, good delivery — we would like to hear from you."
        primary={{ href: "#partner-form", label: "Propose a partnership" }}
        caption="Illustrative"
      />

      <Section theme="t-white">
        <SectionHead eyebrow="Who we would like to work with" title="Six kinds of collaboration." />
        <div className="mt-12">
          <FeatureGrid
            cols={3}
            items={[
              { title: "Design & engineering professionals", text: "Licensed architects, landscape architects and engineers for project-based design work." },
              { title: "Construction & craft", text: "Reliable contractors and local craftspeople who value quality and timelines." },
              { title: "Agriculture & aquaculture specialists", text: "Qualified specialists for farm and pond projects." },
              { title: "Hospitality trainers & operators", text: "Practitioners who can train teams and strengthen operations." },
              { title: "Creative & marketing professionals", text: "Designers, photographers, writers and developers for brand and digital work." },
              { title: "Landowners & investors", text: "Owners seeking a development partner, or interested in co-development conversations." },
            ]}
          />
        </div>
      </Section>

      <section id="partner-form" className="t-light bg-bg text-fg">
        <Container className="grid gap-12 py-20 md:py-28 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="eyebrow">Professional partnerships</p>
            <h2 className="display-serif mt-4 text-4xl md:text-5xl">Introduce yourself.</h2>
            <p className="mt-5 text-fg/70">Tell us about your practice and how you would like to collaborate. We review every introduction.</p>
            <p className="mt-6 text-sm text-fg/60">We do not currently advertise job vacancies. Introductions are for project-based partnerships.</p>
          </div>
          <div className="border border-fg/15 bg-card p-6 md:p-10">
            <EnquiryForm defaultType="professional-partnership" />
          </div>
        </Container>
      </section>
    </>
  );
}
