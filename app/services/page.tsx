import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { SplitHero } from "@/components/Heroes";
import { Section, SectionHead, CtaBand, ScopeNote } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { categories, servicesByCategory } from "@/lib/services";

export const metadata = buildMetadata({
  title: "Our Services — 20 Development & Management Services",
  description:
    "A directory of 20 services across consultancy, land and project development, design and construction coordination, management, tourism, branding and business growth.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <SplitHero
        theme="t-nature"
        scene="aerial"
        eyebrow="Our services"
        title={
          <>
            Twenty services. <span className="italic">One joined-up plan.</span>
          </>
        }
        lead="Use one service on its own, or combine them across the full journey from vision to growth. Every service has its own page with problems we address, what we provide and how we work."
        primary={{ href: "/contact", label: "Start Your Project" }}
        secondary={{ href: "#strategy", label: "Browse the directory" }}
      />

      <Section theme="t-sand" tight>
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="eyebrow">How we deliver</p>
            <h2 className="display-serif mt-4 text-3xl md:text-4xl">Direct, partner-based and future services are labelled honestly.</h2>
          </div>
          <ScopeNote title="Delivery model">
            Some services are delivered by our own team; others are coordinated with qualified partners on a project basis. Work that legally requires licensed architects, engineers, surveyors, lawyers or other regulated professionals is always carried out by them. We confirm the delivery arrangement in writing for each project.
          </ScopeNote>
        </div>
      </Section>

      {categories.map((cat, ci) => (
        <Section key={cat.id} id={cat.id} theme={ci % 2 === 0 ? "t-nature" : "t-light"}>
          <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
            <Reveal className="lg:sticky lg:top-28 lg:self-start">
              <p className="eyebrow">Category {String(ci + 1).padStart(2, "0")}</p>
              <h2 className="display-serif mt-4 text-4xl md:text-5xl">{cat.title}</h2>
              <p className="mt-5 max-w-sm text-lg text-fg/70">{cat.blurb}</p>
            </Reveal>
            <ul>
              {servicesByCategory(cat.id).map((s) => (
                <li key={s.slug} className="rule">
                  <Reveal>
                    <Link href={`/services/${s.slug}`} className="group grid grid-cols-[auto_1fr_auto] items-start gap-5 py-8">
                      <span className="w-10 pt-1.5 font-serif text-lg text-accent">{String(s.n).padStart(2, "0")}</span>
                      <span>
                        <span className="block font-serif text-2xl leading-snug transition-colors group-hover:text-moss md:text-[1.7rem]">{s.title}</span>
                        <span className="mt-2 block max-w-xl leading-relaxed text-fg/70">{s.summary}</span>
                      </span>
                      <span aria-hidden className="pt-2 text-xl transition-transform group-hover:translate-x-1">
                        →
                      </span>
                    </Link>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      ))}

      <CtaBand title="Not sure which services you need?" text="Start with a general consultation. We will help you work out what you need now and what can wait." />
    </>
  );
}
