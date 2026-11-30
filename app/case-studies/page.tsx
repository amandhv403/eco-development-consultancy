import { buildMetadata } from "@/lib/seo";
import { SplitHero } from "@/components/Heroes";
import { Section, SectionHead, CtaBand, ScopeNote } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

export const metadata = buildMetadata({
  title: "Project Case Studies",
  description:
    "How we will present real projects: challenge, our role, approach, outcome and photography. No case studies are published until genuine projects are completed.",
  path: "/case-studies",
});

const placeholder = "text-fg/40";

export default function CaseStudiesPage() {
  return (
    <>
      <SplitHero
        theme="t-light"
        scene="aerial"
        eyebrow="Case studies"
        title={
          <>
            Real projects. <span className="italic">Real detail.</span>
          </>
        }
        lead="No case studies have been published yet. Below is the layout every genuine case study will follow, so you can see what to expect."
        primary={{ href: "/contact", label: "Discuss your project" }}
        caption="Concept · Illustrative"
      />

      <Section theme="t-white">
        <div className="mb-10 max-w-3xl">
          <ScopeNote title="Template only">
            Everything in brackets below is a placeholder. No project, client, result or statistic on this page is real.
          </ScopeNote>
        </div>

        <Reveal>
          <article className="border border-fg/20">
            <header className="border-b border-fg/20 bg-card p-8 md:p-12">
              <p className="eyebrow">[Project type] · [Location] · [Year]</p>
              <h2 className={`display-serif mt-4 text-4xl md:text-6xl ${placeholder}`}>[Project name]</h2>
              <p className={`mt-5 max-w-2xl text-lg ${placeholder}`}>[One-sentence summary of what the project was and what changed.]</p>
            </header>

            <div className="grid gap-px bg-fg/20 md:grid-cols-4">
              {[
                ["Client type", "[Landowner / farm / resort …]"],
                ["Our role", "[Directly delivered / coordinated]"],
                ["Services", "[Linked service pages]"],
                ["Status", "[Completed / ongoing]"],
              ].map(([k, v]) => (
                <div key={k} className="bg-bg p-6">
                  <p className="eyebrow">{k}</p>
                  <p className={`mt-2 ${placeholder}`}>{v}</p>
                </div>
              ))}
            </div>

            <div className="grid gap-12 p-8 md:grid-cols-[1fr_1.2fr] md:p-12">
              <div className="space-y-8">
                {[
                  ["The challenge", "[What the owner wanted and what stood in the way.]"],
                  ["The approach", "[Key decisions, phasing and how we worked with partners.]"],
                  ["The outcome", "[Verified outcomes only. No invented figures.]"],
                ].map(([k, v]) => (
                  <div key={k}>
                    <h3 className="font-serif text-2xl">{k}</h3>
                    <p className={`mt-2 ${placeholder}`}>{v}</p>
                  </div>
                ))}
              </div>
              <div className="grid gap-4">
                <div className="aspect-[16/10] border border-dashed border-fg/30 p-4 text-sm text-fg/50">[Hero photograph — real project only]</div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="aspect-square border border-dashed border-fg/30 p-4 text-sm text-fg/50">[Before photograph]</div>
                  <div className="aspect-square border border-dashed border-fg/30 p-4 text-sm text-fg/50">[After photograph]</div>
                </div>
              </div>
            </div>

            <footer className="border-t border-fg/20 bg-card p-8 md:p-12">
              <p className="eyebrow">Client comment</p>
              <p className={`mt-3 font-serif text-2xl ${placeholder}`}>“[Testimonial — only with the client’s written permission.]”</p>
            </footer>
          </article>
        </Reveal>
      </Section>

      <Section theme="t-light" tight>
        <SectionHead eyebrow="Our publishing rules" title="What will — and won’t — appear in a case study." />
        <div className="mt-10 grid gap-px border border-fg/15 bg-fg/15 md:grid-cols-3">
          {[
            ["Always", "Real projects, real photography, accurate description of our role."],
            ["With permission", "Client names, locations and comments are shared only with agreement."],
            ["Never", "Concept images presented as completed work, invented results or fake testimonials."],
          ].map(([t, d]) => (
            <div key={t} className="bg-bg p-7">
              <h3 className="font-serif text-2xl">{t}</h3>
              <p className="mt-2 text-fg/70">{d}</p>
            </div>
          ))}
        </div>
      </Section>

      <CtaBand title="Be part of our first case study." text="If you have a project that needs a development partner, start the conversation." />
    </>
  );
}
