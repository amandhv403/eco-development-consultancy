import { buildMetadata } from "@/lib/seo";
import { SplitHero } from "@/components/Heroes";
import { Section, CtaBand } from "@/components/ui";
import { faqs } from "@/lib/content";

export const metadata = buildMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about our services, scope, licensed professionals, pricing, management, booking systems and how to get started.",
  path: "/faq",
});

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SplitHero
        theme="t-sand"
        scene="lake"
        eyebrow="FAQ"
        title={
          <>
            Questions, <span className="italic">answered plainly.</span>
          </>
        }
        lead="If your question is not here, please send us an enquiry."
        primary={{ href: "/contact", label: "Ask a question" }}
        caption="Illustrative"
      />

      <Section theme="t-nature">
        <div className="mx-auto max-w-3xl">
          {faqs.map((f) => (
            <details key={f.q} className="group border-t border-fg/15 last:border-b">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-serif text-2xl leading-snug">
                {f.q}
                <span className="faq-plus shrink-0 text-3xl text-accent transition-transform" aria-hidden>
                  +
                </span>
              </summary>
              <p className="max-w-2xl pb-7 leading-relaxed text-fg/75">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
