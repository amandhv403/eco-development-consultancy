import React from "react";
import Link from "next/link";
import { Container, ButtonLink } from "./ui";
import { Landscape, ConceptFrame, type SceneVariant } from "./Landscape";

type Cta = { href: string; label: string };

function Ctas({ primary, secondary, dark = false }: { primary?: Cta; secondary?: Cta; dark?: boolean }) {
  if (!primary && !secondary) return null;
  return (
    <div className="mt-10 flex flex-wrap gap-4">
      {primary && (
        <Link href={primary.href} className={dark ? "btn-primary" : "btn-light"}>
          {primary.label}
        </Link>
      )}
      {secondary && (
        <Link href={secondary.href} className={dark ? "btn-ghost" : "btn-outline-light"}>
          {secondary.label}
        </Link>
      )}
    </div>
  );
}

/** Cinematic nature hero: full-bleed illustrated landscape with elegant serif type. */
export function NatureHero({
  eyebrow,
  title,
  lead,
  scene = "forest",
  primary,
  secondary,
  tall = false,
  scrollCue = false,
  seed,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  scene?: SceneVariant;
  primary?: Cta;
  secondary?: Cta;
  tall?: boolean;
  scrollCue?: boolean;
  seed?: string | number;
}) {
  return (
    <section className="t-forest relative isolate overflow-hidden bg-bg text-fg">
      <div className="absolute -inset-y-6 inset-x-0 -z-20 animate-drift">
        <Landscape variant={scene} seed={seed} priority sizes="100vw" />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest/90 via-forest/45 to-forest/15" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest/55 via-transparent to-transparent" />
      <Container
        className={`flex flex-col justify-end pb-16 pt-28 md:pb-24 ${tall ? "min-h-[calc(100svh-76px)]" : "min-h-[62svh]"}`}
      >
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="display-serif mt-5 max-w-4xl text-[2.7rem] sm:text-6xl md:text-7xl lg:text-[5.4rem]">{title}</h1>
        {lead && <p className="mt-7 max-w-2xl text-lg leading-relaxed text-fg/85 md:text-xl">{lead}</p>}
        <Ctas primary={primary} secondary={secondary} />
        <div className="mt-10 flex items-end justify-between gap-6">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-fg/60">Stock photography · Illustrative</p>
          {scrollCue && (
            <div className="hidden items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-fg/80 md:flex" aria-hidden>
              Scroll
              <span className="relative block h-12 w-px overflow-hidden bg-fg/30">
                <span className="absolute inset-x-0 top-0 h-6 animate-scrollcue bg-fg" />
              </span>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

/** Bold dark-mode hero: charcoal + electric lime. */
export function DarkHero({
  eyebrow,
  title,
  lead,
  scene = "blueprint",
  primary,
  secondary,
  ticker,
  seed,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  scene?: SceneVariant;
  primary?: Cta;
  secondary?: Cta;
  ticker?: string[];
  seed?: string | number;
}) {
  return (
    <section className="t-dark relative isolate overflow-hidden bg-bg text-fg">
      <div className="absolute inset-0 -z-10 opacity-60 md:left-[28%]">
        <Landscape variant={scene} seed={seed} priority sizes="100vw" />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-olive via-olive/85 to-olive/10" />
      <Container className="min-h-[78svh] pb-14 pt-24 md:pt-32">
        {eyebrow && (
          <p className="eyebrow flex items-center gap-3">
            <span className="inline-block h-[2px] w-10 bg-lime" /> {eyebrow}
          </p>
        )}
        <h1 className="display-bold mt-6 max-w-5xl text-[2.6rem] sm:text-6xl md:text-7xl lg:text-[6.2rem]">{title}</h1>
        {lead && <p className="mt-8 max-w-xl text-lg leading-relaxed text-fg/75 md:text-xl">{lead}</p>}
        <Ctas primary={primary} secondary={secondary} dark />
      </Container>
      {ticker && (
        <div className="border-t border-fg/15 bg-bg/90">
          <Container className="flex flex-wrap items-center gap-x-8 gap-y-2 py-4 text-[0.72rem] font-bold uppercase tracking-[0.22em] text-fg/60">
            {ticker.map((t, i) => (
              <span key={t} className="flex items-center gap-8">
                {t}
                {i < ticker.length - 1 && <span className="text-lime">●</span>}
              </span>
            ))}
          </Container>
        </div>
      )}
    </section>
  );
}

/** Clean light architectural hero: text left, framed concept art right. */
export function SplitHero({
  eyebrow,
  title,
  lead,
  scene = "aerial",
  theme = "t-light",
  primary,
  secondary,
  bold = false,
  caption = "Concept · Illustrative",
  seed,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  scene?: SceneVariant;
  theme?: string;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string };
  bold?: boolean;
  caption?: string;
  seed?: string | number;
}) {
  return (
    <section className={`${theme} bg-bg text-fg`}>
      <Container className="grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.05fr_1fr]">
        <div>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1
            className={`mt-5 ${
              bold ? "display-bold text-4xl sm:text-5xl md:text-6xl" : "display-serif text-[2.6rem] sm:text-6xl md:text-[4.4rem]"
            }`}
          >
            {title}
          </h1>
          {lead && <p className="mt-7 max-w-xl text-lg leading-relaxed text-fg/75">{lead}</p>}
          <div className="mt-9 flex flex-wrap gap-4">
            {primary && <ButtonLink href={primary.href}>{primary.label}</ButtonLink>}
            {secondary && (
              <ButtonLink href={secondary.href} variant="ghost">
                {secondary.label}
              </ButtonLink>
            )}
          </div>
        </div>
        <ConceptFrame variant={scene} label={caption} seed={seed} sizes="(min-width: 1024px) 45vw, 100vw" className="aspect-[4/3] w-full lg:aspect-[5/5]" />
      </Container>
    </section>
  );
}
