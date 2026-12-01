import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { NatureHero } from "@/components/Heroes";
import { Section, CtaBand, Container } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { ConceptFrame } from "@/components/Landscape";
import { industries } from "@/lib/content";

export const metadata = buildMetadata({
  title: "Industries We Serve",
  description:
    "How our services help landowners, farm owners, resort owners, hotel owners, homestay owners, property owners, hospitality businesses and tourism destination projects.",
  path: "/industries",
});

const themes = ["t-nature", "t-sand"];

export default function IndustriesPage() {
  return (
    <>
      <NatureHero
        scene="river"
        eyebrow="Industries we serve"
        title={
          <>
            Different owners. <span className="italic text-beige">Different starting points.</span>
          </>
        }
        lead="Eight groups we are set up to support — and what we do for each."
      />

      <div className="t-nature bg-bg text-fg">
        <Container className="flex flex-wrap gap-x-6 gap-y-3 py-6 text-sm font-semibold">
          {industries.map((i) => (
            <a key={i.slug} href={`#${i.slug}`} className="underline-offset-4 hover:underline">
              {i.title}
            </a>
          ))}
        </Container>
      </div>

      {industries.map((ind, idx) => (
        <Section key={ind.slug} id={ind.slug} theme={themes[idx % 2]}>
          <div className={`grid items-center gap-12 lg:grid-cols-2 lg:gap-20 ${idx % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
            <Reveal>
              <ConceptFrame variant={ind.scene} label="Illustrative" seed={ind.slug} className="aspect-[5/4]" />
            </Reveal>
            <Reveal delay={100}>
              <p className="eyebrow">For {ind.title.toLowerCase()}</p>
              <h2 className="display-serif mt-4 text-4xl md:text-5xl">{ind.title}</h2>
              <p className="mt-6 text-lg leading-relaxed text-fg/80">{ind.situation}</p>
              <h3 className="mt-8 text-sm font-bold uppercase tracking-[0.16em] text-accent">How we can help</h3>
              <ul className="mt-4 space-y-2.5">
                {ind.help.map((h) => (
                  <li key={h} className="flex gap-3 leading-relaxed text-fg/80">
                    <span className="text-accent">—</span> {h}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
                {ind.services.map((s) => (
                  <Link key={s.href} href={s.href} className="link-arrow">
                    {s.label} <span aria-hidden>→</span>
                  </Link>
                ))}
              </div>
              <div className="mt-8">
                <Link href={`/contact?type=${ind.enquiry}`} className="btn-primary">
                  Discuss your project
                </Link>
              </div>
            </Reveal>
          </div>
        </Section>
      ))}

      <CtaBand scene="river" />
    </>
  );
}
