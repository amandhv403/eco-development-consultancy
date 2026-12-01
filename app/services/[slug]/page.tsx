import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { SplitHero } from "@/components/Heroes";
import { Section, SectionHead, CtaBand, ScopeNote, LineList, ProcessTimeline } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { ConceptFrame, type SceneVariant } from "@/components/Landscape";
import { categories, getService, services } from "@/lib/services";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return buildMetadata({ title: s.title, description: s.summary, path: `/services/${s.slug}` });
}

const themeByCategory: Record<string, { hero: string; body: string; alt: string }> = {
  strategy: { hero: "t-light", body: "t-white", alt: "t-light" },
  development: { hero: "t-nature", body: "t-nature", alt: "t-sand" },
  design: { hero: "t-dark", body: "t-charcoal", alt: "t-dark" },
  management: { hero: "t-sand", body: "t-nature", alt: "t-sand" },
  tourism: { hero: "t-nature", body: "t-nature", alt: "t-forest" },
  growth: { hero: "t-dark", body: "t-charcoal", alt: "t-dark" },
};

const exampleScenes: Record<string, SceneVariant[]> = {
  strategy: ["aerial", "forest", "lake"],
  development: ["aerial", "resort", "farm"],
  design: ["blueprint", "resort", "dusk"],
  management: ["resort", "lake", "treehouse"],
  tourism: ["river", "lake", "forest"],
  growth: ["dusk", "mountain", "resort"],
};

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const t = themeByCategory[s.category] ?? themeByCategory.development;
  const cat = categories.find((c) => c.id === s.category);
  const related = s.related.map((r) => getService(r)).filter((x): x is NonNullable<typeof x> => Boolean(x));
  const dark = t.body.includes("charcoal") || t.body.includes("dark");

  return (
    <>
      <SplitHero
        theme={t.hero}
        scene={s.scene}
        seed={s.slug}
        bold={dark}
        eyebrow={`Service ${String(s.n).padStart(2, "0")} · ${cat?.title ?? ""}`}
        title={s.title}
        lead={s.summary}
        primary={{ href: `/contact?type=${s.enquiry}`, label: "Enquire about this service" }}
        secondary={{ href: "/services", label: "All services" }}
      />

      <Section theme={t.body}>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
          <Reveal>
            <p className="eyebrow">Overview</p>
            <h2 className={`mt-5 ${dark ? "display-bold text-3xl md:text-5xl" : "display-serif text-4xl md:text-5xl"}`}>{s.headline}</h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="text-lg leading-relaxed text-fg/80">{s.intro}</p>
            {s.scopeNote && (
              <div className="mt-8">
                <ScopeNote>{s.scopeNote}</ScopeNote>
              </div>
            )}
            {s.featuredPage && (
              <p className="mt-8">
                <Link href={s.featuredPage.href} className="link-arrow">
                  Explore the full {s.featuredPage.label} page <span aria-hidden>→</span>
                </Link>
              </p>
            )}
          </Reveal>
        </div>
      </Section>

      <Section theme={t.alt}>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-24">
          <div>
            <SectionHead eyebrow="Problems we address" title="Where owners usually need help." />
            <div className="mt-8">
              <LineList items={s.problems.map((p) => ({ title: p }))} />
            </div>
          </div>
          <div>
            <SectionHead eyebrow="What we provide" title="What you can expect from us." />
            <div className="mt-8">
              <LineList items={s.provides.map((p) => ({ title: p }))} numbered />
            </div>
          </div>
        </div>
      </Section>

      <Section theme={t.body}>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead eyebrow="Development process" title="How the work unfolds." />
          </div>
          <ProcessTimeline steps={s.process} />
        </div>
      </Section>

      <Section theme={t.alt} tight>
        <SectionHead eyebrow="Visual examples" title="What this can look like." lead="Stock photography for inspiration only. These are not completed projects." />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {(exampleScenes[s.category] ?? exampleScenes.development).map((v, i) => (
            <Reveal key={v + i} delay={i * 90}>
              <ConceptFrame variant={v} label="Illustrative" seed={s.slug + i} className="aspect-[4/3]" />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section theme={t.body} tight>
        <SectionHead eyebrow="Related services" title="Often combined with" />
        <div className="mt-10 grid gap-px border border-fg/15 bg-fg/15 md:grid-cols-3">
          {related.map((r) => (
            <Link key={r.slug} href={`/services/${r.slug}`} className="group bg-bg p-7 transition-colors hover:bg-card">
              <span className="font-serif text-sm text-accent">{String(r.n).padStart(2, "0")}</span>
              <h3 className="mt-3 font-serif text-2xl leading-snug">{r.title}</h3>
              <p className="mt-2 text-[0.92rem] text-fg/70">{r.summary}</p>
              <span className="link-arrow mt-5 group-hover:underline">
                View service <span aria-hidden>→</span>
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <CtaBand
        theme={dark ? "t-dark" : "t-forest"}
        scene={s.scene}
        href={`/contact?type=${s.enquiry}`}
        title={`Interested in ${s.title}?`}
        text="Send a short enquiry. We will come back with sensible next steps and be clear about what is delivered by us, and what is coordinated with partners."
      />
    </>
  );
}
