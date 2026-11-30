import { buildMetadata } from "@/lib/seo";
import { DarkHero } from "@/components/Heroes";
import { Section, SectionHead, CtaBand, ScopeNote, ProcessTimeline } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { ConceptFrame } from "@/components/Landscape";

export const metadata = buildMetadata({
  title: "Resort & Hospitality Management",
  description:
    "Resort operations, hospitality management, management team development, recruitment coordination, staff training, SOPs, guest experience, booking management and operational improvement.",
  path: "/resort-hospitality-management",
});

const pillars = [
  { t: "Resort operations", d: "Daily operating routines for rooms, food, maintenance and guest care." },
  { t: "Hospitality management", d: "Oversight, reporting to owners and quality control." },
  { t: "Management team development", d: "Role design and handover so managers can lead confidently." },
  { t: "Recruitment coordination", d: "Role profiles, shortlisting support and onboarding." },
  { t: "Staff training", d: "Practical, on-site training sessions with follow-up." },
  { t: "SOP development", d: "Short, clear procedures in plain language for every key task." },
  { t: "Guest experience", d: "Welcome, service moments and feedback routines." },
  { t: "Booking management", d: "Enquiries, confirmations and communication handled consistently." },
  { t: "Reservation workflows", d: "Clear steps from first message to checkout." },
  { t: "Operational improvement", d: "Regular reviews that turn feedback into change." },
];

export default function HospitalityManagementPage() {
  return (
    <>
      <DarkHero
        scene="resort"
        eyebrow="Resort & Hospitality Management"
        title={
          <>
            Better management. <span className="text-lime">Better experiences.</span>
          </>
        }
        lead="Systems, teams and routines that keep a property running beautifully — on an ordinary Tuesday as well as an opening weekend."
        primary={{ href: "/contact?type=resort-management", label: "Discuss management support" }}
        secondary={{ href: "/services/resort-hospitality-management", label: "Service details" }}
        ticker={["Operations", "Teams", "Training", "SOPs", "Guests", "Bookings"]}
      />

      <Section theme="t-light">
        <SectionHead eyebrow="What we cover" title="Ten parts of running a property well." />
        <div className="mt-12 grid gap-px border border-fg/15 bg-fg/15 md:grid-cols-2 lg:grid-cols-5">
          {pillars.map((p, i) => (
            <Reveal key={p.t} delay={(i % 5) * 60} className="bg-bg">
              <div className="h-full p-6">
                <span className="text-xs font-bold tracking-[0.2em] text-accent">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-6 font-semibold leading-snug">{p.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg/70">{p.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section theme="t-charcoal">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <SectionHead bold eyebrow="Management arrangements" title="You decide how involved we are." />
            <div className="mt-8 space-y-4 text-fg/75">
              <p>
                Some owners want a team of their own with training and systems. Others want operational management for a period. Others want an ongoing review role. We agree the arrangement per project in writing.
              </p>
            </div>
            <div className="mt-8">
              <ScopeNote title="Per-project agreement">
                Management scope, responsibilities, reporting and fees are agreed in a written contract for each project. We do not claim management of any properties until real engagements exist.
              </ScopeNote>
            </div>
          </div>
          <Reveal>
            <ConceptFrame variant="lake" label="Illustrative" className="aspect-[4/3]" />
          </Reveal>
        </div>
      </Section>

      <Section theme="t-white">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead eyebrow="How it works" title="From set-up to steady operation." />
          </div>
          <ProcessTimeline
            steps={[
              { title: "Scope & structure", text: "Agree what we manage or support and draw the organisation chart." },
              { title: "Build the team", text: "Define roles, support recruitment and onboard managers." },
              { title: "Write the SOPs", text: "Key procedures written, trained and tested on-site." },
              { title: "Set up bookings", text: "Booking, communication and reservation routines established." },
              { title: "Run & report", text: "Regular reports and owner reviews." },
              { title: "Improve", text: "Guest feedback and performance data drive refinements." },
            ]}
          />
        </div>
      </Section>

      <CtaBand theme="t-dark" scene="resort" href="/contact?type=resort-management" title="Need a better-run property?" text="Tell us about your property and team. We will explain what management support could look like." />
    </>
  );
}
