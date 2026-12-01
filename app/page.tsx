import Link from "next/link";
import type { Metadata } from "next";
import { NatureHero } from "@/components/Heroes";
import { Section, SectionHead, ButtonLink, ProcessTimeline, CtaBand } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { ConceptFrame, Landscape } from "@/components/Landscape";
import { BeforeAfter } from "@/components/BeforeAfter";
import { categories, servicesByCategory } from "@/lib/services";
import { articles, industries, inspirations, journey, processDisclaimer, processSteps, whyUs } from "@/lib/content";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: { absolute: `${brand.name} — Land, Farm, Resort & Homestay Development Consultancy in ${brand.country}` },
  description:
    "From vision to reality, from development to growth. We help landowners, farm owners, homestay owners and resort and hotel owners turn land, farms, homes and hospitality ideas into established, professionally managed, market-ready businesses.",
  alternates: { canonical: "/" },
};

const workWith = ["landowners", "farm-owners", "homestay-owners", "resort-owners"];

export default function HomePage() {
  const who = industries.filter((i) => workWith.includes(i.slug));
  const concepts = inspirations.filter((i) => ["Lake & Pond Resorts", "Treehouse Resorts", "Farm Tourism", "Riverside Retreats"].includes(i.title));

  return (
    <>
      {/* 1 — HERO */}
      <NatureHero
        tall
        scrollCue
        scene="forest"
        eyebrow={`${brand.tagline} · ${brand.country}`}
        title={
          <>
            From Vision to Reality.
            <br />
            <span className="italic text-beige">From Development to Growth.</span>
          </>
        }
        lead="We help transform land, properties, farms, and hospitality ideas into established, professionally managed and market-ready businesses."
        primary={{ href: "/services", label: "Explore Our Services" }}
        secondary={{ href: "/contact", label: "Start Your Project" }}
      />

      {/* 2 — INTRODUCTION */}
      <Section theme="t-nature">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
          <Reveal>
            <p className="eyebrow">Introduction</p>
            <h2 className="display-serif mt-5 text-4xl md:text-6xl">
              One partner for the whole journey — from the first idea to a business that runs well.
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="text-lg leading-relaxed text-fg/80">
              We are a professional development, hospitality, tourism, property and business management consultancy. We help owners of land, farms,
              homes and hospitality businesses plan what to build, coordinate how it is designed and built, prepare it to operate — and then brand,
              market and grow it.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-fg/80">
              We are not simply a construction company, a travel agency, a resort operator or a digital marketing agency. We connect all of these roles
              around one clear plan, with honest scope at every step.
            </p>
            <div className="mt-8">
              <Link href="/about" className="link-arrow">
                More about our approach <span aria-hidden>→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* 3 — WHO WE WORK WITH */}
      <Section theme="t-sand">
        <SectionHead
          eyebrow="Who we work with"
          title="Built around the people who own the land and the dream."
          lead="Four groups we are especially set up to support."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {who.map((i, idx) => (
            <Reveal key={i.slug} delay={idx * 90}>
              <Link href={`/industries#${i.slug}`} className="group block">
                <ConceptFrame variant={i.scene} label="Illustrative" seed={i.slug} className="aspect-[4/5]" />
                <h3 className="mt-5 font-serif text-3xl transition-colors group-hover:text-moss">{i.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-fg/70">{i.short}</p>
                <span className="link-arrow mt-4">
                  How we help <span aria-hidden>→</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 4 — CORE SERVICES */}
      <Section theme="t-nature">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHead eyebrow="Our core services" title="Twenty services, one coordinated approach." />
          <ButtonLink href="/services" variant="ghost">
            View all services
          </ButtonLink>
        </div>
        <div className="mt-14 grid border-l border-t border-fg/15 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => (
            <Reveal key={c.id} delay={(i % 3) * 80} className="border-b border-r border-fg/15">
              <Link href={`/services#${c.id}`} className="group flex h-full flex-col p-8 transition-colors hover:bg-card">
                <span className="font-serif text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-serif text-3xl leading-tight">{c.title}</h3>
                <p className="mt-3 text-[0.95rem] text-fg/70">{c.blurb}</p>
                <ul className="mt-5 space-y-1.5 text-sm text-fg/80">
                  {servicesByCategory(c.id).map((s) => (
                    <li key={s.slug} className="flex gap-2">
                      <span className="text-accent">—</span> {s.title}
                    </li>
                  ))}
                </ul>
                <span className="link-arrow mt-6 pt-2 group-hover:underline">
                  Explore <span aria-hidden>→</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 5 — VISION TO REALITY JOURNEY */}
      <Section theme="t-forest">
        <SectionHead
          eyebrow="From vision to reality"
          title="Our development journey"
          lead="Ten stages that connect an idea to a thriving, well-managed business. You can join at any stage."
        />
        <ol className="mt-14 grid grid-cols-2 border-l border-t border-fg/20 md:grid-cols-5">
          {journey.map((step, i) => (
            <li key={step} className="border-b border-r border-fg/20">
              <Reveal delay={i * 50}>
                <div className="p-6 md:p-8">
                  <span className="font-serif text-lg text-beige">{String(i + 1).padStart(2, "0")}</span>
                  <p className="mt-6 font-serif text-2xl md:text-[1.7rem]">{step}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      {/* 6 — FEATURED PROJECT CONCEPTS */}
      <Section theme="t-nature">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHead
            eyebrow="Featured project concepts"
            title="Ideas worth exploring."
            lead="Clearly labelled concepts that show what is possible. These are not completed projects."
          />
          <ButtonLink href="/projects/inspiration-gallery" variant="ghost">
            Open the gallery
          </ButtonLink>
        </div>
        <div className="mt-14 grid gap-x-6 gap-y-12 md:grid-cols-2">
          {concepts.map((c, i) => (
            <Reveal key={c.title} delay={(i % 2) * 100}>
              <ConceptFrame variant={c.scene} label={c.label} seed={c.title} className="aspect-[16/10]" />
              <h3 className="mt-5 font-serif text-3xl">{c.title}</h3>
              <p className="mt-2 max-w-md text-[0.95rem] leading-relaxed text-fg/70">{c.text}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 7 — DEVELOPMENT PROCESS */}
      <Section theme="t-sand">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead eyebrow="Our development process" title="Seven steps. Clear decisions. No surprises." />
            <p className="mt-8 max-w-md border-l-2 border-accent pl-5 text-[0.95rem] leading-relaxed text-fg/75">{processDisclaimer}</p>
          </div>
          <ProcessTimeline steps={processSteps.map((s) => ({ n: s.n, title: s.title, text: s.text }))} />
        </div>
      </Section>

      {/* 8 — WHY WORK WITH US */}
      <Section theme="t-nature">
        <SectionHead eyebrow="Why work with us" title="Principles you can hold us to." />
        <div className="mt-14 grid gap-x-16 gap-y-2 md:grid-cols-2">
          {whyUs.map((w, i) => (
            <Reveal key={w.title} delay={(i % 2) * 90}>
              <div className="rule py-7">
                <h3 className="font-serif text-2xl">{w.title}</h3>
                <p className="mt-2.5 leading-relaxed text-fg/70">{w.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-8">
          <Link href="/why-choose-us" className="link-arrow">
            Why choose us <span aria-hidden>→</span>
          </Link>
        </div>
      </Section>

      {/* 9 — INDUSTRIES */}
      <Section theme="t-charcoal">
        <SectionHead bold eyebrow="Industries we serve" title="Eight kinds of owners. One joined-up partner." />
        <ul className="mt-14 grid border-t border-fg/15 md:grid-cols-2">
          {industries.map((i, idx) => (
            <li key={i.slug} className="border-b border-fg/15 md:odd:border-r md:odd:pr-10 md:even:pl-10">
              <Link href={`/industries#${i.slug}`} className="group flex items-center justify-between gap-6 py-6">
                <span>
                  <span className="text-xs font-bold tracking-[0.2em] text-lime">{String(idx + 1).padStart(2, "0")}</span>
                  <span className="mt-1 block text-xl font-bold uppercase tracking-tight md:text-2xl">{i.title}</span>
                  <span className="mt-1 block text-sm text-fg/60">{i.short}</span>
                </span>
                <span aria-hidden className="text-2xl text-lime transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* 10 — TRANSFORMATION SHOWCASE */}
      <Section theme="t-dark">
        <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow">Project transformation showcase</p>
            <h2 className="display-bold mt-5 text-4xl md:text-6xl">
              Reimagine. <span className="text-lime">Rebuild.</span> Transform.
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-fg/70">
              Drag the slider to compare a tired property with a reimagined one. This is an <strong className="text-fg">illustrative example</strong> using a stock photograph —
              genuine before-and-after photographs will appear here once real projects are completed.
            </p>
            <div className="mt-8">
              <ButtonLink href="/renovation-business-transformation">See renovation &amp; transformation</ButtonLink>
            </div>
          </div>
          <Reveal>
            <BeforeAfter
              before={<Landscape variant="resort" worn label="Illustrative: a run-down resort before renovation" />}
              after={<Landscape variant="resort" label="Illustrative: the same resort after reimagining" />}
              note="Illustrative — one stock photograph shown in two colour treatments. Not a real project or client."
            />
          </Reveal>
        </div>
      </Section>

      {/* 11 — KNOWLEDGE HUB PREVIEW */}
      <Section theme="t-nature">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHead eyebrow="Knowledge hub" title="Practical guidance, in plain language." />
          <ButtonLink href="/knowledge-hub" variant="ghost">
            All articles
          </ButtonLink>
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {articles.slice(0, 3).map((a, i) => (
            <Reveal key={a.slug} delay={i * 90}>
              <Link href={`/knowledge-hub/${a.slug}`} className="group block">
                <ConceptFrame variant={a.scene} label="Illustrative" seed={a.slug} className="aspect-[4/3]" />
                <p className="eyebrow mt-5">{a.category}</p>
                <h3 className="mt-2 font-serif text-2xl leading-snug transition-colors group-hover:text-moss">{a.title}</h3>
                <p className="mt-2 text-sm text-fg/60">{a.readTime}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 12 — FINAL CTA */}
      <CtaBand
        title="Have land, a property or a hospitality idea?"
        text="Tell us about it. We will listen, ask sensible questions and propose a clear first step — with honest scope and no invented promises."
      />
    </>
  );
}
