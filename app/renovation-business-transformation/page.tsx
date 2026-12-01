import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { DarkHero } from "@/components/Heroes";
import { Section, SectionHead, CtaBand, ProcessTimeline, Container } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { Landscape, ConceptFrame } from "@/components/Landscape";
import { BeforeAfter } from "@/components/BeforeAfter";

export const metadata = buildMetadata({
  title: "Renovation & Business Transformation",
  description:
    "Reimagine, rebuild and transform existing properties and hospitality businesses: renovation, interiors, facility upgrades, rebranding and operational improvement.",
  path: "/renovation-business-transformation",
});

const areas = [
  { t: "Existing property transformation", d: "Reading what a building can still become — and what is worth keeping." },
  { t: "Resort renovation", d: "Phased upgrades that protect operations while the property improves." },
  { t: "Hospitality modernisation", d: "Updating guest experience, systems and standards for today’s travellers." },
  { t: "Facility upgrades", d: "Kitchens, wellness, events and outdoor areas brought up to a consistent standard." },
  { t: "Interior transformation", d: "Rooms and public spaces reimagined with durable, locally appropriate materials." },
  { t: "Rebranding", d: "A refreshed identity that tells guests the property has changed." },
  { t: "Operational improvement", d: "Systems, SOPs and teams aligned so the new property runs as well as it looks." },
];

const roadmap = [
  { title: "Diagnose", text: "Walk the property as a guest, review feedback and performance, and list what truly holds it back." },
  { title: "Reposition", text: "Decide where the property should sit in the market and who it is for." },
  { title: "Design the transformation", text: "Scope, phasing and budget framework — briefed to licensed designers and contractors." },
  { title: "Renovate in phases", text: "Coordinated works designed to keep the business trading where possible." },
  { title: "Rebrand & relaunch", text: "New identity, content and sales approach introduced when the property is ready." },
  { title: "Operate & improve", text: "Management routines and performance reviews keep the improvement going." },
];

export default function RenovationPage() {
  return (
    <>
      <DarkHero
        scene="blueprint"
        eyebrow="Renovation & Business Transformation"
        title={
          <>
            Reimagine.
            <br />
            Rebuild. <span className="text-lime">Transform.</span>
          </>
        }
        lead="For owners of resorts, hotels and properties that deserve more. We transform the building, the brand and the business — together."
        primary={{ href: "/contact?type=renovation", label: "Book a consultation" }}
        secondary={{ href: "#compare", label: "See the transformation" }}
        ticker={["Renovation", "Interiors", "Facilities", "Rebranding", "Operations", "Growth"]}
      />

      {/* Before / after */}
      <Section theme="t-charcoal" id="compare">
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
          <SectionHead bold eyebrow="Before & after" title="Drag to transform." />
          <p className="max-w-sm text-sm text-fg/60">
            Illustrative example using a stock photograph — not a real project or client. Genuine before-and-after photography will be used here once available.
          </p>
        </div>
        <Reveal className="mt-10">
          <BeforeAfter
            before={<Landscape variant="resort" worn label="Illustrative: tired resort before renovation" />}
            after={<Landscape variant="resort" label="Illustrative: the same resort reimagined" />}
            note="Illustrative — one stock photograph shown in two colour treatments. Not a real project."
          />
        </Reveal>
      </Section>

      {/* Scroll storytelling — areas */}
      <Section theme="t-dark">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead bold eyebrow="What we transform" title="Seven ways a property can change." />
            <p className="mt-6 max-w-sm text-fg/70">Renovation works best when building, brand and business are redesigned together.</p>
          </div>
          <ul>
            {areas.map((a, i) => (
              <li key={a.t} className="border-t border-fg/15 last:border-b">
                <Reveal>
                  <div className="grid grid-cols-[auto_1fr] gap-6 py-8 md:gap-10">
                    <span className="text-4xl font-extrabold text-lime md:text-6xl">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="text-xl font-bold uppercase tracking-tight md:text-3xl">{a.t}</h3>
                      <p className="mt-2 max-w-lg leading-relaxed text-fg/70">{a.d}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Light break */}
      <Section theme="t-white">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHead eyebrow="Business transformation roadmap" title="A clear path from tired to transformed." />
            <div className="mt-10">
              <ProcessTimeline steps={roadmap} />
            </div>
          </div>
          <Reveal>
            <div className="grid gap-4">
              <ConceptFrame variant="blueprint" label="Concept · schematic" className="aspect-[16/10]" />
              <div className="grid grid-cols-2 gap-4">
                <ConceptFrame variant="resort" label="Illustrative" className="aspect-square" />
                <ConceptFrame variant="dusk" label="Illustrative" className="aspect-square" />
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Case study layout */}
      <Section theme="t-charcoal">
        <SectionHead bold eyebrow="Project case-study layout" title="How completed transformations will be shown." />
        <Reveal className="mt-10">
          <div className="grid gap-px border border-fg/15 bg-fg/15 md:grid-cols-[1.2fr_1fr]">
            <div className="bg-bg p-8 md:p-10">
              <p className="inline-block border border-lime px-2.5 py-1 text-[0.66rem] font-bold uppercase tracking-[0.16em] text-lime">
                Template — no project published yet
              </p>
              <h3 className="mt-5 text-2xl font-bold uppercase md:text-3xl">[Project name] — [Property type], [Location]</h3>
              <dl className="mt-6 grid gap-5 text-sm sm:grid-cols-2">
                {[
                  ["The challenge", "[Describe the starting situation]"],
                  ["Our role", "[What we delivered / coordinated]"],
                  ["The approach", "[Key decisions and phases]"],
                  ["The outcome", "[Verified outcomes only]"],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-lime">{k}</dt>
                    <dd className="mt-1 text-fg/60">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="bg-bg p-8 md:p-10">
              <p className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-lime">Before / after photography</p>
              <div className="mt-4 aspect-[4/3] border border-dashed border-fg/30" />
              <p className="mt-3 text-xs text-fg/60">Real photographs only. Placeholder until a genuine project is completed.</p>
            </div>
          </div>
        </Reveal>
        <p className="mt-6 text-sm text-fg/60">
          See the full{" "}
          <Link href="/case-studies" className="text-lime underline underline-offset-4">
            case-study layout
          </Link>{" "}
          and our{" "}
          <Link href="/before-after" className="text-lime underline underline-offset-4">
            before &amp; after page
          </Link>
          .
        </p>
      </Section>

      <section className="t-dark bg-bg text-fg">
        <Container className="py-10">
          <p className="text-xs text-fg/50">
            Renovation scope depends on feasibility, permissions, professional requirements and agreed contracts. Architectural and engineering work is carried out by licensed professionals.
          </p>
        </Container>
      </section>

      <CtaBand
        theme="t-dark"
        scene="blueprint"
        href="/contact?type=renovation"
        label="Book a consultation"
        title="Ready to transform your property?"
        text="Tell us about the property, what you want to change and how you operate today. We will suggest a sensible first step."
      />
    </>
  );
}
