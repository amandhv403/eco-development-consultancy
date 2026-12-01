import Link from "next/link";
import React from "react";
import { Reveal } from "./Reveal";
import { Landscape, type SceneVariant } from "./Landscape";

/** Standard width container. */
export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`mx-auto w-full max-w-site px-5 md:px-8 ${className}`}>{children}</div>;
}

/** Themed section wrapper. `theme` is one of the t-* classes. */
export function Section({
  theme = "t-nature",
  children,
  className = "",
  id,
  tight = false,
}: {
  theme?: string;
  children: React.ReactNode;
  className?: string;
  id?: string;
  tight?: boolean;
}) {
  return (
    <section id={id} className={`${theme} bg-bg text-fg ${tight ? "py-14 md:py-20" : "py-20 md:py-28"} ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHead({
  eyebrow,
  title,
  lead,
  align = "left",
  bold = false,
  className = "",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  align?: "left" | "center";
  bold?: boolean;
  className?: string;
}) {
  return (
    <Reveal className={`${align === "center" ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2
        className={`${bold ? "display-bold text-4xl md:text-6xl" : "display-serif text-4xl md:text-[3.4rem]"} ${
          eyebrow ? "mt-4" : ""
        }`}
      >
        {title}
      </h2>
      {lead && <p className="mt-6 text-lg leading-relaxed text-fg/75">{lead}</p>}
    </Reveal>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost" | "light" | "outline-light";
  className?: string;
}) {
  const cls = {
    primary: "btn-primary",
    ghost: "btn-ghost",
    light: "btn-light",
    "outline-light": "btn-outline-light",
  }[variant];
  return (
    <Link href={href} className={`${cls} ${className}`}>
      {children}
    </Link>
  );
}

/** Rows of titled items separated by hairlines. */
export function LineList({
  items,
  numbered = false,
  cols = 1,
}: {
  items: { title: string; text?: string }[];
  numbered?: boolean;
  cols?: 1 | 2;
}) {
  return (
    <ul className={`grid ${cols === 2 ? "md:grid-cols-2 md:gap-x-14" : ""}`}>
      {items.map((it, i) => (
        <li key={it.title} className="rule grid grid-cols-[auto_1fr] gap-5 py-6">
          <span className="w-8 pt-1 font-serif text-lg text-accent">{numbered ? String(i + 1).padStart(2, "0") : "—"}</span>
          <div>
            <h3 className="text-lg font-semibold">{it.title}</h3>
            {it.text && <p className="mt-1.5 leading-relaxed text-fg/70">{it.text}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Simple bordered feature grid. */
export function FeatureGrid({
  items,
  cols = 3,
}: {
  items: { title: string; text: string }[];
  cols?: 2 | 3 | 4;
}) {
  const colCls = cols === 2 ? "md:grid-cols-2" : cols === 4 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-2 lg:grid-cols-3";
  return (
    <div className={`grid gap-px border border-fg/15 bg-fg/15 ${colCls}`}>
      {items.map((it, i) => (
        <Reveal key={it.title} delay={(i % 3) * 80} className="bg-bg">
          <div className="h-full p-7 md:p-8">
            <span className="font-serif text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-3 text-lg font-semibold leading-snug">{it.title}</h3>
            <p className="mt-2.5 text-[0.95rem] leading-relaxed text-fg/70">{it.text}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

/** Vertical timeline for process steps. */
export function ProcessTimeline({
  steps,
}: {
  steps: { n?: string; title: string; text: string }[];
}) {
  return (
    <ol className="relative">
      <span aria-hidden className="absolute bottom-0 left-[1.15rem] top-2 w-px bg-fg/20 md:left-[2.4rem]" />
      {steps.map((s, i) => (
        <li key={s.title}>
          <Reveal delay={60}>
            <div className="relative grid grid-cols-[2.3rem_1fr] gap-5 pb-10 md:grid-cols-[4.8rem_1fr] md:gap-8 md:pb-12">
              <span className="relative z-10 flex h-[2.3rem] w-[2.3rem] items-center justify-center rounded-full bg-accent text-xs font-bold text-onaccent md:h-[4.8rem] md:w-[4.8rem] md:text-xl md:font-serif">
                {s.n ?? String(i + 1).padStart(2, "0")}
              </span>
              <div className="pt-1 md:pt-5">
                <h3 className="font-serif text-2xl font-semibold md:text-3xl">{s.title}</h3>
                <p className="mt-2 max-w-2xl leading-relaxed text-fg/70">{s.text}</p>
              </div>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

/** Closing call-to-action band. */
export function CtaBand({
  title = "Let’s talk about your project.",
  text = "Tell us about your land, property or business. We will respond with sensible next steps — no obligation, and no invented promises.",
  href = "/contact",
  label = "Start Your Project",
  theme = "t-forest",
  scene = "forest",
}: {
  title?: string;
  text?: string;
  href?: string;
  label?: string;
  theme?: string;
  scene?: SceneVariant;
}) {
  return (
    <section className={`${theme} relative overflow-hidden bg-bg text-fg`}>
      <div className="absolute inset-0 opacity-30" aria-hidden>
        <Landscape variant={scene} sizes="100vw" />
      </div>
      <div className="absolute inset-0 bg-bg/75" aria-hidden />
      <Container className="relative py-24 md:py-32">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">Project enquiry</p>
          <h2 className={`mt-4 ${theme.includes("dark") || theme.includes("charcoal") ? "display-bold text-4xl md:text-6xl" : "display-serif text-4xl md:text-6xl"}`}>
            {title}
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg/80">{text}</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link href={href} className="btn-primary">
              {label}
            </Link>
            <Link href="/services" className="btn-ghost">
              Explore Our Services
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

/** Honest scope note box. */
export function ScopeNote({ children, title = "Scope note" }: { children: React.ReactNode; title?: string }) {
  return (
    <aside className="border-l-2 border-accent bg-card/70 p-5 text-[0.92rem] leading-relaxed text-fg/80">
      <p className="mb-1 text-[0.7rem] font-bold uppercase tracking-[0.18em] text-accent">{title}</p>
      {children}
    </aside>
  );
}

/** Pill-shaped label (very small usage only). */
export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block border border-fg/30 px-2.5 py-1 text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-fg/80">
      {children}
    </span>
  );
}
