import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { SplitHero } from "@/components/Heroes";
import { Section, CtaBand } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { ConceptFrame } from "@/components/Landscape";
import { articles } from "@/lib/content";

export const metadata = buildMetadata({
  title: "Knowledge Hub",
  description:
    "Practical guidance for landowners, farm owners, homestay owners and hospitality businesses: planning land, converting homes to homestays, operating resorts, farm stays, renovation and bookings.",
  path: "/knowledge-hub",
});

export default function KnowledgeHubPage() {
  return (
    <>
      <SplitHero
        theme="t-nature"
        scene="forest"
        eyebrow="Knowledge hub"
        title={
          <>
            Practical guidance, <span className="italic">in plain language.</span>
          </>
        }
        lead="Short, honest guides for owners thinking about land, farms, homestays and hospitality businesses."
        primary={{ href: "/contact", label: "Ask us a question" }}
        caption="Illustrative"
      />

      <Section theme="t-sand">
        <div className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((a, i) => (
            <Reveal key={a.slug} delay={(i % 3) * 80}>
              <Link href={`/knowledge-hub/${a.slug}`} className="group block">
                <ConceptFrame variant={a.scene} label="Illustrative" seed={a.slug} className="aspect-[4/3]" />
                <p className="eyebrow mt-5">
                  {a.category} · {a.readTime}
                </p>
                <h2 className="mt-2 font-serif text-2xl leading-snug transition-colors group-hover:text-moss">{a.title}</h2>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-fg/70">{a.excerpt}</p>
                <span className="link-arrow mt-4">
                  Read guide <span aria-hidden>→</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
        <p className="mt-14 max-w-2xl text-sm text-fg/60">
          These guides are general information for planning purposes. They are not legal, financial, engineering or regulatory advice — please confirm requirements with qualified professionals and the relevant authorities.
        </p>
      </Section>

      <CtaBand title="Have a question that isn’t answered here?" text="Send us an enquiry and we will do our best to point you in the right direction." />
    </>
  );
}
