import { buildMetadata } from "@/lib/seo";
import { DarkHero } from "@/components/Heroes";
import { Section, SectionHead, CtaBand, ScopeNote } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

export const metadata = buildMetadata({
  title: "Booking & Reservation Management",
  description:
    "Online booking set-up, website reservation integration, OTA listing coordination, guest communication workflows and reservation operations for hospitality businesses.",
  path: "/booking-reservation-management",
});

const blocks = [
  { t: "Online booking setup", d: "Selecting and configuring established booking tools suited to your size and budget." },
  { t: "Website reservation integration", d: "Connecting your website to a booking or enquiry flow that guests find easy." },
  { t: "OTA listing coordination", d: "Setting up and aligning listings on online travel agencies: photos, descriptions, rates and rules." },
  { t: "Guest communication workflows", d: "Templates and routines for enquiry replies, confirmations, pre-arrival and follow-up." },
  { t: "Reservation operations", d: "Who handles what, when — including back-up procedures when someone is away." },
];

const flow = ["Enquiry", "Availability check", "Quote", "Confirmation", "Pre-arrival", "Stay", "Follow-up"];

export default function BookingPage() {
  return (
    <>
      <DarkHero
        scene="blueprint"
        eyebrow="Booking & reservation management"
        title={
          <>
            Make it easy <span className="text-lime">to say yes.</span>
          </>
        }
        lead="From the first message to the final review, we help you organise how guests find you, book and hear back."
        primary={{ href: "/contact?type=resort-management", label: "Discuss your booking set-up" }}
        secondary={{ href: "/services/booking-reservation-management", label: "Service details" }}
        ticker={["Booking tools", "Website", "OTA listings", "Guest messages", "Operations"]}
      />

      <Section theme="t-charcoal">
        <SectionHead bold eyebrow="What we coordinate" title="Five parts of a calm reservation process." />
        <div className="mt-12 grid gap-px border border-fg/15 bg-fg/15 md:grid-cols-2 lg:grid-cols-5">
          {blocks.map((b, i) => (
            <Reveal key={b.t} delay={(i % 5) * 60} className="bg-bg">
              <div className="h-full p-6">
                <span className="text-xs font-bold tracking-[0.2em] text-lime">0{i + 1}</span>
                <h3 className="mt-8 font-bold uppercase leading-tight">{b.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-fg/70">{b.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section theme="t-dark">
        <SectionHead bold eyebrow="A typical reservation flow" title="Seven moments guests notice." />
        <ol className="mt-12 flex flex-col gap-0 md:flex-row">
          {flow.map((f, i) => (
            <li key={f} className="relative flex-1 border-t border-fg/20 pt-5 md:pr-3">
              <span className="absolute -top-[5px] left-0 h-[9px] w-[9px] bg-lime" aria-hidden />
              <span className="text-xs font-bold tracking-[0.2em] text-lime">0{i + 1}</span>
              <p className="mt-2 pb-6 font-semibold md:pb-0">{f}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section theme="t-light" tight>
        <div className="max-w-3xl">
          <ScopeNote title="What this is — and isn’t">
            We do not build or operate a custom booking platform and we do not present a fake booking system. We help you choose, configure and run established, third-party tools, and train your team to use them.
          </ScopeNote>
        </div>
      </Section>

      <CtaBand theme="t-dark" scene="blueprint" href="/contact?type=resort-management" title="Tired of scattered enquiries?" text="Tell us how guests book with you today. We will suggest a simple, dependable set-up." />
    </>
  );
}
