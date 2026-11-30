import { buildMetadata } from "@/lib/seo";
import { DarkHero } from "@/components/Heroes";
import { Section, SectionHead, CtaBand } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { ConceptFrame } from "@/components/Landscape";

export const metadata = buildMetadata({
  title: "Branding & Digital Marketing",
  description:
    "Brand identity, resort and homestay branding, logo coordination, website development, content strategy, social media and tourism destination marketing.",
  path: "/branding-digital-marketing",
});

const tiles = [
  { n: "01", t: "Business branding", d: "Positioning, voice and a brand story rooted in the place.", s: "dusk" as const },
  { n: "02", t: "Resort branding", d: "Names, identity and guest-facing touchpoints for resorts and retreats.", s: "resort" as const },
  { n: "03", t: "Homestay branding", d: "Warm, trustworthy identities for homestays and guest houses.", s: "treehouse" as const },
  { n: "04", t: "Brand identity", d: "Logo, colour, type and imagery directions — coordinated with designers.", s: "blueprint" as const },
  { n: "05", t: "Website development", d: "Fast, mobile-first, search-friendly websites with clear enquiry routes.", s: "mountain" as const },
  { n: "06", t: "Photography & content", d: "Content strategy and shot lists that show the real property honestly.", s: "lake" as const },
  { n: "07", t: "Social media marketing", d: "Channel plans, content calendars and community routines.", s: "forest" as const },
  { n: "08", t: "Digital campaigns", d: "Seasonal and event campaigns with simple tracking.", s: "river" as const },
  { n: "09", t: "Destination marketing", d: "Stories and partnerships that put a place on the map.", s: "farm" as const },
];

export default function BrandingPage() {
  return (
    <>
      <DarkHero
        scene="dusk"
        eyebrow="Branding & Digital Marketing"
        title={
          <>
            Build a brand <span className="text-lime">people remember.</span>
          </>
        }
        lead="Identity, content and digital presence for resorts, homestays, farms and destinations — built from what makes the place genuinely different."
        primary={{ href: "/contact?type=branding-marketing", label: "Start a brand project" }}
        secondary={{ href: "#capabilities", label: "See capabilities" }}
        ticker={["Identity", "Website", "Content", "Social", "Campaigns", "Destinations"]}
      />

      <Section theme="t-charcoal" id="capabilities">
        <SectionHead bold eyebrow="Capabilities" title="Nine ways we build the brand." />
        <div className="mt-14 grid gap-px border border-fg/15 bg-fg/15 md:grid-cols-2 lg:grid-cols-3">
          {tiles.map((t, i) => (
            <Reveal key={t.t} delay={(i % 3) * 80} className="bg-bg">
              <div className="group relative h-full overflow-hidden p-7">
                <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-25">
                  <ConceptFrame variant={t.s} label="Illustrative" className="h-full" />
                </div>
                <div className="relative">
                  <span className="text-sm font-extrabold tracking-[0.18em] text-lime">{t.n}</span>
                  <h3 className="mt-10 text-xl font-bold uppercase tracking-tight">{t.t}</h3>
                  <p className="mt-3 leading-relaxed text-fg/70">{t.d}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section theme="t-light">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHead eyebrow="How we work" title="Brand first. Channels second. Always honest." />
            <div className="mt-8 space-y-5 leading-relaxed text-fg/75">
              <p>
                Guests increasingly decide where to stay from photos, stories and reviews. We help you present the property truthfully and beautifully, so that guests who arrive find what they were promised.
              </p>
              <p>
                We coordinate with specialist designers, photographers and developers on a project basis. The brand and website you receive belong to you.
              </p>
            </div>
          </div>
          <Reveal>
            <div className="grid grid-cols-2 gap-4">
              <ConceptFrame variant="dusk" label="Illustrative" className="aspect-[3/4]" />
              <ConceptFrame variant="forest" label="Illustrative" className="mt-10 aspect-[3/4]" />
            </div>
          </Reveal>
        </div>
      </Section>

      <Section theme="t-dark" tight>
        <div className="grid gap-px border border-fg/15 bg-fg/15 md:grid-cols-4">
          {[
            ["Discover", "Place, people and audience"],
            ["Define", "Positioning and visual direction"],
            ["Create", "Identity, website and content"],
            ["Launch", "Campaigns and measurement"],
          ].map(([t, d], i) => (
            <div key={t} className="bg-bg p-7">
              <span className="text-xs font-bold tracking-[0.2em] text-lime">0{i + 1}</span>
              <h3 className="mt-6 text-lg font-bold uppercase">{t}</h3>
              <p className="mt-2 text-sm text-fg/70">{d}</p>
            </div>
          ))}
        </div>
      </Section>

      <CtaBand
        theme="t-dark"
        scene="dusk"
        href="/contact?type=branding-marketing"
        title="Let’s build your brand."
        text="Tell us about the property or project and the guests you want to welcome. We will propose a sensible starting point."
      />
    </>
  );
}
