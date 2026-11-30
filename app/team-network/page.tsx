import { buildMetadata } from "@/lib/seo";
import { SplitHero } from "@/components/Heroes";
import { Section, SectionHead, CtaBand, ScopeNote, Tag } from "@/components/ui";

export const metadata = buildMetadata({
  title: "Our Team & Network",
  description:
    "How our team and professional partner network is structured. Team and partner details will be published once supplied and verified.",
  path: "/team-network",
});

const roles = [
  "Founder / Managing Director",
  "Development & Planning Lead",
  "Hospitality Operations Lead",
  "Branding & Marketing Lead",
];

const network = [
  "Architects & landscape designers",
  "Structural & services engineers",
  "Contractors & builders",
  "Interior designers & craftspeople",
  "Agricultural & aquaculture specialists",
  "Hospitality trainers",
  "Photographers & content creators",
  "Legal & financial advisers",
];

export default function TeamPage() {
  return (
    <>
      <SplitHero
        theme="t-nature"
        scene="lake"
        eyebrow="Team & network"
        title={
          <>
            The people <span className="italic">behind the plan.</span>
          </>
        }
        lead="Team and partner profiles are not published yet. This page shows how they will be organised — nothing below is a real person or partner."
        primary={{ href: "/work-with-us", label: "Work with us" }}
        caption="Illustrative"
      />

      <Section theme="t-sand">
        <SectionHead eyebrow="Core team" title="Roles we are building." />
        <div className="mt-12 grid gap-px border border-fg/15 bg-fg/15 md:grid-cols-2 lg:grid-cols-4">
          {roles.map((r) => (
            <div key={r} className="bg-bg p-6">
              <div className="flex aspect-[4/5] items-center justify-center border border-dashed border-fg/30 text-sm text-fg/50">[Photo]</div>
              <h3 className="mt-5 font-serif text-xl">[Name to be supplied]</h3>
              <p className="mt-1 text-sm text-fg/70">{r}</p>
              <div className="mt-3">
                <Tag>Placeholder</Tag>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section theme="t-nature">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <SectionHead eyebrow="Professional network" title="Specialists we coordinate on a project basis." />
            <div className="mt-8">
              <ScopeNote>
                These are categories of professionals we expect to work with. No partner is named or implied until a real, confirmed relationship exists.
              </ScopeNote>
            </div>
          </div>
          <ul className="grid gap-px border border-fg/15 bg-fg/15 sm:grid-cols-2">
            {network.map((n) => (
              <li key={n} className="bg-bg p-6">
                <p className="font-serif text-xl leading-snug">{n}</p>
                <div className="mt-3">
                  <Tag>Partners to be confirmed</Tag>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <CtaBand title="Are you a professional who would like to collaborate?" text="We are building a network of qualified partners across design, construction, agriculture, hospitality and marketing." href="/contact?type=professional-partnership" label="Propose a partnership" />
    </>
  );
}
