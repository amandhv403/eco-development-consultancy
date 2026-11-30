import { buildMetadata } from "@/lib/seo";
import { Container } from "@/components/ui";
import { EnquiryForm } from "@/components/EnquiryForm";
import { brand } from "@/lib/brand";

export const metadata = buildMetadata({
  title: "Contact & Project Enquiry",
  description:
    "Start your project: send an enquiry about land development, farm development, resort or homestay development, renovation, management, branding or professional partnerships.",
  path: "/contact",
});

type Props = { searchParams: Promise<{ type?: string | string[] }> };

export default async function ContactPage({ searchParams }: Props) {
  const sp = await searchParams;
  const type = Array.isArray(sp.type) ? sp.type[0] : sp.type;
  const c = brand.contact;
  const hasContact = c.email || c.phone || c.whatsapp || c.address;

  return (
    <div className="t-nature bg-bg text-fg">
      <Container className="grid gap-14 py-16 md:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <p className="eyebrow">Contact &amp; project enquiry</p>
          <h1 className="display-serif mt-4 text-5xl md:text-6xl">Start your project.</h1>
          <p className="mt-6 text-lg leading-relaxed text-fg/75">
            Tell us about your land, property or business. A few details are enough to begin — we will come back with sensible next steps.
          </p>

          <ol className="mt-10 space-y-5">
            {[
              ["You send an enquiry", "Choose the type of project and share the basics."],
              ["We review it", "We read every enquiry and consider how we can help."],
              ["We reply with a first step", "Often a call, a site visit or a short scoping conversation."],
            ].map(([t, d], i) => (
              <li key={t} className="grid grid-cols-[2.2rem_1fr] gap-3">
                <span className="font-serif text-xl text-accent">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="block font-semibold">{t}</span>
                  <span className="text-fg/70">{d}</span>
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-12 border-t border-fg/15 pt-8">
            <h2 className="eyebrow">Direct contact</h2>
            <div className="mt-4 space-y-2 text-fg/80">
              {hasContact ? (
                <>
                  {c.email && (
                    <p>
                      <a className="underline underline-offset-4" href={`mailto:${c.email}`}>
                        {c.email}
                      </a>
                    </p>
                  )}
                  {c.phone && (
                    <p>
                      <a className="underline underline-offset-4" href={`tel:${c.phone.replace(/\s/g, "")}`}>
                        {c.phone}
                      </a>
                    </p>
                  )}
                  {c.whatsapp && (
                    <p>
                      <a className="underline underline-offset-4" href={`https://wa.me/${c.whatsapp}`} target="_blank" rel="noopener noreferrer">
                        WhatsApp
                      </a>
                    </p>
                  )}
                  {c.address && <p>{c.address}</p>}
                  {c.hours && <p className="text-sm text-fg/60">{c.hours}</p>}
                </>
              ) : (
                <p>Official phone, email and address are not published yet. Please use the enquiry form.</p>
              )}
            </div>
          </div>
        </div>

        <div className="border border-fg/15 bg-card p-6 md:p-10">
          <EnquiryForm defaultType={type} />
        </div>
      </Container>
    </div>
  );
}
