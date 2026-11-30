# Brand Name — Development & Management Consultancy Website

A premium, nature-inspired business website for a development, hospitality, tourism, property and business-management consultancy (initial market: Bangladesh).

Built with **Next.js (App Router) · TypeScript · Tailwind CSS**, deployed on **Vercel**.

> The brand name, logo, domain and contact details are **not final**. They are centralised so they can be changed in minutes. No company history, projects, clients, team members or testimonials have been invented — placeholders are clearly labelled.

---

## How to update things later (no coding experience needed)

| I want to change… | Edit this file |
| --- | --- |
| Brand name, tagline, logo, phone, email, WhatsApp, address, social links | `lib/brand.ts` |
| The 20 services (text, problems, process, related services) | `lib/services.ts` |
| Industries, FAQ, process steps, “why us”, inspiration gallery, Knowledge Hub articles | `lib/content.ts` |
| Menu and footer links | `lib/nav.ts` |
| Enquiry form types and conditional fields | `lib/enquiry.ts` |
| Colours and themes | `tailwind.config.ts` and `app/globals.css` |

You can edit files directly on GitHub (pencil icon → *Commit changes*). Vercel automatically rebuilds and publishes within a minute or two.

### Adding a logo
1. Upload `logo.svg` (or `.png`) into the `public/` folder.
2. In `lib/brand.ts` set `logoSrc: "/logo.svg"`.

### Replacing illustrations with real photography
All current visuals are generic, clearly-labelled illustrations (`components/Landscape.tsx`). Do **not** present them as real projects. When genuine photographs exist, add them to `public/` and use them in place of `<ConceptFrame />` / `<Landscape />` (use Next.js `<Image />`).

---

## Activating the enquiry forms (required)

The forms are fully built, validated and protected by a honeypot. **Submissions are not delivered until a destination is configured** — until then the form clearly tells visitors their message was *not* sent (it never fakes success).

1. Create a free form endpoint, e.g. [Formspree](https://formspree.io) (gives a URL like `https://formspree.io/f/abcd1234`) or [Web3Forms](https://web3forms.com) (gives an access key).
2. In Vercel → Project → **Settings → Environment Variables** add:
   - `ENQUIRY_FORM_ENDPOINT` — the endpoint URL (Web3Forms: `https://api.web3forms.com/submit`)
   - `ENQUIRY_ACCESS_KEY` — only for Web3Forms
3. Redeploy. Send a test enquiry and confirm it arrives.

Optional: `NEXT_PUBLIC_SITE_URL` — your final domain, e.g. `https://yourbrand.com` (used for sitemap, canonical links and social previews).

See `.env.example`.

---

## Local development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Structure

```
app/                 Pages (App Router), API route, sitemap, robots, OG image
components/          Header, Footer, heroes, UI blocks, enquiry form, illustrations
lib/                 Brand config, services, content, navigation, enquiry config, SEO helper
```

## Honesty rules built into the site

- Past / ongoing projects, case studies, testimonials, team and partners are **empty or placeholder** until real, verified information is supplied.
- Every concept image is labelled “Concept”, “Inspiration” or “Illustrative”.
- No invented statistics, revenue claims or guarantees. Charts are labelled “Illustrative”.
- Licensed architectural, engineering, legal and specialist agricultural work is described as performed by licensed professionals; the company coordinates.
- No fake booking platform: booking services describe coordination of established third-party tools.
