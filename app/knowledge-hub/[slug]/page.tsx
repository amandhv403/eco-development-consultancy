import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { Container, CtaBand } from "@/components/ui";
import { ConceptFrame } from "@/components/Landscape";
import { articles, getArticle } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return buildMetadata({ title: a.title, description: a.excerpt, path: `/knowledge-hub/${a.slug}` });
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();

  const more = articles.filter((x) => x.slug !== a.slug).slice(0, 2);

  return (
    <>
      <article className="t-nature bg-bg text-fg">
        <Container className="py-16 md:py-24">
          <Link href="/knowledge-hub" className="link-arrow">
            <span aria-hidden>←</span> Knowledge hub
          </Link>
          <p className="eyebrow mt-10">
            {a.category} · {a.readTime}
          </p>
          <h1 className="display-serif mt-4 max-w-4xl text-4xl sm:text-5xl md:text-6xl">{a.title}</h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-fg/75">{a.excerpt}</p>
          <ConceptFrame variant={a.scene} label="Illustrative" seed={a.slug} sizes="(min-width: 1280px) 1200px, 100vw" className="mt-12 aspect-[16/8] w-full" />
          <div className="mx-auto mt-14 max-w-2xl">
            {a.sections.map((s) => (
              <section key={s.heading} className="mb-10">
                <h2 className="font-serif text-3xl">{s.heading}</h2>
                {s.body.map((p) => (
                  <p key={p} className="mt-4 text-[1.05rem] leading-[1.8] text-fg/80">
                    {p}
                  </p>
                ))}
              </section>
            ))}
            <p className="mt-12 border-t border-fg/15 pt-6 text-sm text-fg/60">
              General information for planning purposes only — not legal, financial, engineering or regulatory advice.
            </p>
          </div>
        </Container>
      </article>

      <section className="t-sand bg-bg text-fg">
        <Container className="py-16">
          <h2 className="font-serif text-3xl">More guides</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {more.map((m) => (
              <Link key={m.slug} href={`/knowledge-hub/${m.slug}`} className="group border border-fg/15 bg-bg p-7 transition-colors hover:bg-card">
                <p className="eyebrow">{m.category}</p>
                <h3 className="mt-2 font-serif text-2xl leading-snug">{m.title}</h3>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
