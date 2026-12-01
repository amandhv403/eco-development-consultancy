import Link from "next/link";
import { brand } from "@/lib/brand";
import { footerCompany, serviceMenu } from "@/lib/nav";
import { Logo } from "./Logo";

const socials: { key: keyof typeof brand.social; label: string }[] = [
  { key: "facebook", label: "Facebook" },
  { key: "instagram", label: "Instagram" },
  { key: "linkedin", label: "LinkedIn" },
  { key: "youtube", label: "YouTube" },
];

export function Footer() {
  const c = brand.contact;
  const hasContact = c.email || c.phone || c.whatsapp || c.address;
  const activeSocials = socials.filter((s) => brand.social[s.key]);

  return (
    <footer className="t-forest bg-bg text-fg">
      <div className="mx-auto max-w-site px-5 pb-10 pt-20 md:px-8">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_1fr_1fr_1.1fr]">
          <div>
            <Logo light />
            <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-fg/75">
              From vision to reality — land, farm, homestay, resort and hotel projects developed, established and managed as market-ready businesses.
            </p>
            <p className="mt-6 font-serif text-xl italic text-beige">
              Vision → Consultation → Planning → Design → Construction → Establishment → Management → Branding → Marketing → Growth
            </p>
          </div>

          <div>
            <h2 className="eyebrow">Services</h2>
            <ul className="mt-5 space-y-3 text-[0.92rem]">
              {serviceMenu.slice(0, 9).map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-fg/80 transition-colors hover:text-fg">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services" className="font-semibold text-beige hover:underline">
                  View all 20 services →
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="eyebrow">Company</h2>
            <ul className="mt-5 space-y-3 text-[0.92rem]">
              {footerCompany.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-fg/80 transition-colors hover:text-fg">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/industries" className="text-fg/80 hover:text-fg">Industries We Serve</Link>
              </li>
              <li>
                <Link href="/projects" className="text-fg/80 hover:text-fg">Projects</Link>
              </li>
              <li>
                <Link href="/knowledge-hub" className="text-fg/80 hover:text-fg">Knowledge Hub</Link>
              </li>
              <li>
                <Link href="/photo-credits" className="text-fg/80 hover:text-fg">Photo Credits</Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="eyebrow">Start a conversation</h2>
            <div className="mt-5 space-y-3 text-[0.92rem] text-fg/80">
              {hasContact ? (
                <>
                  {c.email && (
                    <p>
                      <a className="hover:text-fg" href={`mailto:${c.email}`}>{c.email}</a>
                    </p>
                  )}
                  {c.phone && (
                    <p>
                      <a className="hover:text-fg" href={`tel:${c.phone.replace(/\s/g, "")}`}>{c.phone}</a>
                    </p>
                  )}
                  {c.whatsapp && (
                    <p>
                      <a className="hover:text-fg" href={`https://wa.me/${c.whatsapp}`} rel="noopener noreferrer" target="_blank">
                        WhatsApp
                      </a>
                    </p>
                  )}
                  {c.address && <p>{c.address}</p>}
                </>
              ) : (
                <p>Official contact details will be published here soon. For now, please use the project enquiry form.</p>
              )}
            </div>
            <Link href="/contact" className="btn-light mt-6 inline-flex">
              Start Your Project
            </Link>
            {activeSocials.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                {activeSocials.map((s) => (
                  <li key={s.key}>
                    <a href={brand.social[s.key]} target="_blank" rel="noopener noreferrer" className="text-fg/80 hover:text-fg">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-fg/15 pt-6 text-xs text-fg/60 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {brand.name}. All rights reserved. Serving {brand.country} with an international outlook.
          </p>
          <p className="max-w-xl md:text-right">
            Photographs are royalty-free stock images (see photo credits). Images marked “Concept”, “Inspiration” or “Illustrative” are not completed projects. Services involving licensed architectural, engineering, legal or specialist work are delivered by appropriately licensed professionals.
          </p>
        </div>
      </div>
    </footer>
  );
}
