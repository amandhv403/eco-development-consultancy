import type { SceneVariant } from "@/components/Landscape";

/* ------------------------------------------------------------------
   Journey (homepage) and development process (7 steps)
   ------------------------------------------------------------------ */
export const journey = [
  "Vision",
  "Consultation",
  "Planning",
  "Design",
  "Construction",
  "Establishment",
  "Management",
  "Branding",
  "Marketing",
  "Growth",
];

export const processSteps = [
  {
    n: "01",
    title: "Initial Consultation",
    text: "We listen first — your goals, your land or property, your budget thinking and your timeline. No pressure, no templates.",
  },
  {
    n: "02",
    title: "Site & Business Assessment",
    text: "We review the site, surroundings, access, market context and your resources to understand what is realistically possible.",
  },
  {
    n: "03",
    title: "Planning & Proposal",
    text: "Options, phasing, indicative scope and budget framework are written into a clear proposal you can discuss with family, partners or lenders.",
  },
  {
    n: "04",
    title: "Design & Development",
    text: "We brief and coordinate licensed designers, engineers and specialists so design reflects both the land and the business plan.",
  },
  {
    n: "05",
    title: "Construction & Establishment",
    text: "Contractors, suppliers and timelines are coordinated, and the property is prepared to operate — people, systems and standards.",
  },
  {
    n: "06",
    title: "Management & Marketing",
    text: "Operations, brand and marketing launch together, with management arrangements agreed per project.",
  },
  {
    n: "07",
    title: "Growth & Expansion",
    text: "We review performance, improve what matters and plan the next phase when the business is ready.",
  },
];

export const processDisclaimer =
  "Project scope always depends on feasibility, local permissions, professional requirements and the contract agreed with you. We never promise outcomes that depend on factors outside our control.";

/* ------------------------------------------------------------------
   Who we work with (home) + industries (dedicated page)
   ------------------------------------------------------------------ */
export type Industry = {
  slug: string;
  title: string;
  short: string;
  scene: SceneVariant;
  situation: string;
  help: string[];
  services: { label: string; href: string }[];
  enquiry: string;
};

export const industries: Industry[] = [
  {
    slug: "landowners",
    title: "Landowners",
    short: "Turn unused or under-used land into a viable business or destination.",
    scene: "aerial",
    situation:
      "You own land that is idle, inherited, or producing little — and you suspect it could be worth far more, but you are unsure how to begin without making an expensive mistake.",
    help: [
      "Assess the land and compare realistic development directions",
      "Plan land use, phasing and business opportunities",
      "Coordinate the surveys, designers and approvals that will be needed",
      "Build a staged plan so you invest only as confidence grows",
    ],
    services: [
      { label: "Land & Property Development", href: "/land-property-development" },
      { label: "Master Planning & Site Development", href: "/master-planning-site-development" },
      { label: "Business Planning & Consultancy", href: "/business-planning-consultancy" },
    ],
    enquiry: "land-development",
  },
  {
    slug: "farm-owners",
    title: "Farm Owners",
    short: "Establish, modernise or diversify a farm into a stronger business.",
    scene: "farm",
    situation:
      "You run, or plan to start, a farm — and want clearer business planning, better facilities, or an extra income stream such as agro-tourism.",
    help: [
      "Plan farm layout, facilities and operations",
      "Develop integrated-farming and farm-stay concepts",
      "Prepare a farm business plan and phasing",
      "Coordinate specialist agricultural professionals when required",
    ],
    services: [
      { label: "Farm Development", href: "/farm-development" },
      { label: "Master Planning", href: "/master-planning-site-development" },
      { label: "Sustainability & Eco-Tourism", href: "/services/sustainability-eco-tourism-consultancy" },
    ],
    enquiry: "farm-development",
  },
  {
    slug: "resort-owners",
    title: "Resort Owners",
    short: "Develop, renovate, rebrand and professionally manage a resort.",
    scene: "resort",
    situation:
      "You own or are building a resort and need the concept, construction coordination, operations and marketing to work as one plan.",
    help: [
      "Shape concept, positioning and facilities",
      "Coordinate design, construction and interiors",
      "Prepare management, training and booking systems",
      "Brand and market the resort for the right guests",
    ],
    services: [
      { label: "Resort & Homestay Development", href: "/resort-homestay-development" },
      { label: "Resort & Hospitality Management", href: "/resort-hospitality-management" },
      { label: "Branding & Digital Marketing", href: "/branding-digital-marketing" },
    ],
    enquiry: "resort-development",
  },
  {
    slug: "hotel-owners",
    title: "Hotel Owners",
    short: "Improve performance, renovate and reposition an existing hotel.",
    scene: "blueprint",
    situation:
      "Your hotel is operating, but competition, ageing facilities or weak performance mean it is time to renovate, reposition or reorganise.",
    help: [
      "Review performance, pricing and costs",
      "Plan phased renovation with minimal disruption",
      "Strengthen management routines and staff standards",
      "Refresh brand, website and booking channels",
    ],
    services: [
      { label: "Renovation & Business Transformation", href: "/renovation-business-transformation" },
      { label: "Revenue & Business Performance", href: "/revenue-business-performance" },
      { label: "Booking & Reservation Management", href: "/booking-reservation-management" },
    ],
    enquiry: "business-transformation",
  },
  {
    slug: "homestay-owners",
    title: "Homestay Owners",
    short: "Create or improve a village homestay, farm stay or guest house.",
    scene: "treehouse",
    situation:
      "You have a home, rural property or spare buildings you would like to open to guests — and want to do it properly, without losing what makes the place special.",
    help: [
      "Review what can realistically be offered to guests",
      "Plan improvements by priority and cost",
      "Develop the stay concept, pricing and house standards",
      "Set up listings, photos and a simple booking routine",
    ],
    services: [
      { label: "Resort & Homestay Development", href: "/resort-homestay-development" },
      { label: "Branding & Digital Marketing", href: "/branding-digital-marketing" },
      { label: "Booking & Reservation Management", href: "/booking-reservation-management" },
    ],
    enquiry: "homestay-development",
  },
  {
    slug: "property-owners",
    title: "Property Owners",
    short: "Convert homes and buildings into hospitality or business use.",
    scene: "dusk",
    situation:
      "You own a building or property and are considering converting it into a guest house, retreat, small hotel or other revenue-generating use.",
    help: [
      "Test whether conversion is feasible and worthwhile",
      "Plan the scope and sequence of changes",
      "Coordinate design, interiors and contractors",
      "Prepare the business to open and operate",
    ],
    services: [
      { label: "Land & Property Development", href: "/land-property-development" },
      { label: "Design & Construction Coordination", href: "/design-architecture-construction" },
      { label: "Business Planning", href: "/business-planning-consultancy" },
    ],
    enquiry: "property-conversion",
  },
  {
    slug: "hospitality-businesses",
    title: "Hospitality Businesses",
    short: "Operational, management and marketing support for existing operators.",
    scene: "lake",
    situation:
      "You already operate hospitality or food-and-leisure facilities and want stronger management, better guest experience or growth.",
    help: [
      "Build management teams and written SOPs",
      "Improve guest experience and service consistency",
      "Set up booking and reservation workflows",
      "Plan expansion and new revenue streams",
    ],
    services: [
      { label: "Resort & Hospitality Management", href: "/resort-hospitality-management" },
      { label: "Revenue & Business Performance", href: "/revenue-business-performance" },
      { label: "Existing Business Improvement", href: "/services/existing-business-improvement-expansion" },
    ],
    enquiry: "resort-management",
  },
  {
    slug: "tourism-destination-projects",
    title: "Tourism & Destination Projects",
    short: "Plan, brand and market destination experiences with local character.",
    scene: "river",
    situation:
      "You are developing a tourism area, attraction or destination experience and need planning, partnerships and brand direction that respect the place.",
    help: [
      "Develop destination concepts and visitor experiences",
      "Plan events, itineraries and local partnerships",
      "Apply sustainability principles to planning",
      "Build destination brand and marketing direction",
    ],
    services: [
      { label: "Event & Destination Development", href: "/services/event-destination-development" },
      { label: "Sustainability & Eco-Tourism", href: "/services/sustainability-eco-tourism-consultancy" },
      { label: "Branding & Digital Marketing", href: "/branding-digital-marketing" },
    ],
    enquiry: "general",
  },
];

/* ------------------------------------------------------------------
   Why us / expertise / philosophy  — principles, NOT credentials
   ------------------------------------------------------------------ */
export const whyUs = [
  {
    title: "One partner across the whole journey",
    text: "From the first conversation to growth planning, one team keeps the plan, the people and the decisions connected — so nothing falls between consultant, designer, builder and operator.",
  },
  {
    title: "Business first, building second",
    text: "We start with how the property will earn and operate. Design and construction then serve the business, not the other way around.",
  },
  {
    title: "Honest about scope",
    text: "We say clearly what we deliver ourselves, what we coordinate with partners, and what must be done by licensed professionals.",
  },
  {
    title: "Rooted in the landscape",
    text: "We plan with the land, water, climate and community in mind. Nature is the asset — we aim to protect it.",
  },
  {
    title: "Phased, so you stay in control",
    text: "Projects are staged. You invest as confidence grows, with clear decision points along the way.",
  },
  {
    title: "No invented promises",
    text: "No fabricated results, no guaranteed returns. Our recommendations are explained, reasoned and open to challenge.",
  },
];

export const expertiseAreas = [
  {
    title: "Development planning",
    text: "Feasibility thinking, land-use options, phasing and roadmaps for land, farm, resort and homestay projects.",
  },
  {
    title: "Project coordination",
    text: "Briefing and coordinating designers, contractors and suppliers; keeping scope, cost and timeline visible.",
  },
  {
    title: "Hospitality operations",
    text: "SOPs, team structures, training plans, booking workflows and quality routines.",
  },
  {
    title: "Tourism & guest experience",
    text: "Guest journey design, destination experiences, events and sustainability principles.",
  },
  {
    title: "Brand & marketing",
    text: "Identity coordination, websites, content and digital campaigns for hospitality and tourism.",
  },
  {
    title: "Business performance",
    text: "Pricing, occupancy, cost-control and operating-efficiency reviews for existing businesses.",
  },
];

export const aboutBlocks = {
  vision:
    "A Bangladesh where beautiful land, farms and village properties become thoughtful, well-run businesses and destinations — good for owners, guests, local communities and the landscape.",
  mission:
    "To guide owners from first idea to a professionally established and managed business, with honest advice, coordinated delivery and a lasting respect for place.",
  philosophy: [
    { title: "Place before product", text: "Every site has its own character. We begin by understanding it rather than copying a formula." },
    { title: "Plan before you pour", text: "The cheapest changes are the ones made on paper. We plan carefully before construction begins." },
    { title: "Operate from day one", text: "A property is only successful if it can run well. We plan people, systems and bookings alongside buildings." },
    { title: "Grow in stages", text: "Phased development lets owners learn, adjust and invest with confidence." },
  ],
  approach: [
    { title: "Listen", text: "Your goals and constraints come first." },
    { title: "Assess", text: "We examine the land, the market and the numbers realistically." },
    { title: "Coordinate", text: "We bring the right specialists into one plan." },
    { title: "Establish", text: "We help you open with systems, people and brand ready." },
    { title: "Improve", text: "We review performance and refine." },
  ],
  longTerm:
    "Over time we aim to build a trusted network of specialist partners and a portfolio of verified, real projects that demonstrate what thoughtful development and management can achieve — and to extend this work beyond Bangladesh as the business matures.",
};

/* ------------------------------------------------------------------
   Inspiration gallery — ALL concept / inspiration, never presented as completed work
   ------------------------------------------------------------------ */
export type Inspiration = {
  title: string;
  scene: SceneVariant;
  label: "Concept" | "Inspiration" | "Illustrative Design";
  text: string;
};

export const inspirations: Inspiration[] = [
  { title: "Lake & Pond Resorts", scene: "lake", label: "Concept", text: "Cottages and decks arranged around a managed water body, with quiet shoreline walks." },
  { title: "Treehouse Resorts", scene: "treehouse", label: "Inspiration", text: "Elevated cabins that touch the canopy lightly and keep the forest floor intact." },
  { title: "Riverside Retreats", scene: "river", label: "Concept", text: "River-facing stays with boat arrival, open pavilions and monsoon-ready planning." },
  { title: "Farm Tourism", scene: "farm", label: "Illustrative Design", text: "Working-farm experiences — harvest, dairy, ponds — with simple farm-stay accommodation." },
  { title: "Village Homestays", scene: "treehouse", label: "Inspiration", text: "Courtyard homes with family hospitality, local food and craft experiences." },
  { title: "Forest Retreats", scene: "forest", label: "Concept", text: "Low-impact cabins and trails where silence and darkness are part of the design." },
  { title: "Camping & Adventure", scene: "mountain", label: "Inspiration", text: "Glamping, trails and outdoor activities supported by safe, simple facilities." },
  { title: "Cultural Tourism", scene: "dusk", label: "Illustrative Design", text: "Stays and programmes that connect guests with local arts, festivals and food." },
  { title: "Mountain Retreats", scene: "mountain", label: "Concept", text: "Hillside lodges that frame views and respect slopes, drainage and light." },
  { title: "Floating Resorts", scene: "lake", label: "Inspiration", text: "Water-based pavilions and decks — a concept requiring careful specialist engineering." },
  { title: "Wellness Retreats", scene: "forest", label: "Concept", text: "Quiet spaces for yoga, spa and slow living surrounded by planting and water." },
  { title: "Luxury Eco-Villas", scene: "resort", label: "Illustrative Design", text: "Private villas with natural materials, deep verandas and passive cooling." },
  { title: "Waterfront Restaurants", scene: "resort", label: "Inspiration", text: "Open dining over water, with local menus and evening light." },
  { title: "Wedding Destinations", scene: "dusk", label: "Concept", text: "Garden and lawn venues with guest accommodation for multi-day celebrations." },
  { title: "Wildlife & Birdwatching", scene: "river", label: "Inspiration", text: "Hides, trails and seasonal programmes built around local habitat." },
];

/* ------------------------------------------------------------------
   FAQ
   ------------------------------------------------------------------ */
export const faqs = [
  {
    q: "What kind of company are you?",
    a: "We are a development, hospitality, tourism, property and business management consultancy. We are not simply a construction company, travel agency, resort operator or digital marketing agency — we coordinate all of these roles around one project plan.",
  },
  {
    q: "Do you carry out architectural or engineering design yourselves?",
    a: "We provide planning and coordination. Architectural design, structural and engineering work, surveys and statutory approvals are performed by appropriately licensed professionals who are appointed for your project. We brief them, coordinate them and keep your project on track.",
  },
  {
    q: "Can you help if I only own land and have no business idea yet?",
    a: "Yes. That is a very common starting point. We review the land and compare realistic options — farm, homestay, resort, mixed use or a phased approach — before you commit to anything.",
  },
  {
    q: "Do you guarantee revenue or occupancy results?",
    a: "No. Results depend on many factors outside any consultant’s control. We provide reasoned recommendations and transparent planning assumptions, not guarantees.",
  },
  {
    q: "Which areas do you work in?",
    a: "Our initial focus is Bangladesh. The brand and service model are designed to be able to support projects internationally in the future.",
  },
  {
    q: "How does pricing work?",
    a: "Fees depend on the project scope and the services involved, and are agreed in writing before work starts. An initial conversation to understand your project is the first step.",
  },
  {
    q: "Can I use only one of your services?",
    a: "Absolutely. You can engage us for a single service such as a feasibility plan, a branding project or an operations review, or for the full journey from vision to growth.",
  },
  {
    q: "Do you manage resorts and guest houses after they open?",
    a: "Where it suits the project, yes — management support or operational management can be agreed per project. We also help owners build their own management teams.",
  },
  {
    q: "Do you build booking platforms?",
    a: "No. We coordinate the set-up of established booking, reservation and listing tools that suit your size and budget, and train your team to use them.",
  },
  {
    q: "Where can I see your completed projects?",
    a: "The Projects section lists real, verified completed projects only. Until those are published, we show clearly labelled concepts and inspiration — never presented as completed work.",
  },
  {
    q: "How do I get started?",
    a: "Send a project enquiry. Tell us about your land or property and what you hope to achieve, and we will propose a sensible first step.",
  },
];

/* ------------------------------------------------------------------
   Knowledge hub articles (original general guidance)
   ------------------------------------------------------------------ */
export type Article = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  readTime: string;
  scene: SceneVariant;
  sections: { heading: string; body: string[] }[];
};

export const articles: Article[] = [
  {
    slug: "questions-to-ask-before-developing-land-for-tourism",
    title: "Seven questions to ask before developing land for tourism",
    category: "Land & Property",
    excerpt: "Before design, before budgets: seven practical questions that reveal whether a piece of land is ready for a tourism project.",
    readTime: "5 min read",
    scene: "aerial",
    sections: [
      {
        heading: "Why start with questions",
        body: [
          "Most expensive development mistakes begin with a good idea applied to the wrong site. A short set of honest questions, answered early, can save months and significant money.",
        ],
      },
      {
        heading: "The questions",
        body: [
          "1. Access — how will guests, staff and supplies reach the site in every season, including the monsoon?",
          "2. Water and utilities — what is available for drinking water, power, drainage and waste, and what would need to be provided?",
          "3. Setting — what will guests see, hear and smell from the site? Is there a quality that sets it apart?",
          "4. Permissions — which approvals and local rules are likely to apply to the intended use? Always confirm with the relevant authorities and qualified professionals.",
          "5. Neighbours and community — how will the project fit with surrounding land and people?",
          "6. Market — who would travel here, from where, and why would they choose this place?",
          "7. Operations — who will run it day to day, and how will they be recruited and trained?",
        ],
      },
      {
        heading: "What to do next",
        body: [
          "If several answers are uncertain, that is normal. A feasibility assessment is designed to turn those uncertainties into a clear decision, before large sums are committed.",
        ],
      },
    ],
  },
  {
    slug: "from-family-home-to-homestay-first-steps",
    title: "From family home to homestay: first steps",
    category: "Homestay",
    excerpt: "A simple starting checklist for owners thinking of welcoming paying guests into a family home or village property.",
    readTime: "4 min read",
    scene: "treehouse",
    sections: [
      {
        heading: "Decide what kind of stay you offer",
        body: [
          "A homestay can range from a spare room in a family home to a set of cottages in a village compound. Your own comfort, privacy and available time should shape the choice.",
        ],
      },
      {
        heading: "Think about the guest’s first hour",
        body: [
          "Guests judge a stay early: how easy was arrival, how clean and comfortable is the room, how are they welcomed? Fix the basics — cleanliness, bedding, bathrooms, safety, lighting — before decorating.",
        ],
      },
      {
        heading: "Write simple house rules and routines",
        body: [
          "Meal times, check-in and check-out, noise, shared spaces and emergency contacts can be written on one page. It protects both you and your guests.",
        ],
      },
      {
        heading: "Present it honestly",
        body: [
          "Describe the place as it is. Honest photographs and clear descriptions reduce disappointment and lead to better reviews.",
        ],
      },
    ],
  },
  {
    slug: "why-hospitality-projects-need-an-operating-plan-before-construction",
    title: "Why hospitality projects need an operating plan before construction",
    category: "Resort & Hospitality",
    excerpt: "Buildings do not run themselves. How planning for operations early can shape better layouts, budgets and guest experience.",
    readTime: "5 min read",
    scene: "resort",
    sections: [
      {
        heading: "A beautiful building is not yet a business",
        body: [
          "Many projects focus on the design and finish, then discover late that kitchens are too small, service routes cross guest areas, or staff accommodation was forgotten.",
        ],
      },
      {
        heading: "What an operating plan covers",
        body: [
          "How many staff, and where do they work and rest? How are rooms cleaned, laundry handled and supplies delivered? How are bookings taken, and who responds at night?",
        ],
      },
      {
        heading: "Feeding the plan back into design",
        body: [
          "When operations are described early, designers can plan back-of-house areas, storage and circulation properly. The result is usually a smoother opening and lower running costs.",
        ],
      },
    ],
  },
  {
    slug: "what-makes-a-farm-stay-work",
    title: "What makes a farm stay work",
    category: "Farm & Agro-tourism",
    excerpt: "Agro-tourism can add income to a farm — if production, safety and the guest experience are planned together.",
    readTime: "4 min read",
    scene: "farm",
    sections: [
      {
        heading: "Protect the farm first",
        body: [
          "A farm stay should add to the farm, not disrupt it. Decide which areas guests may visit and which remain strictly for production, animals or equipment.",
        ],
      },
      {
        heading: "Offer real experiences",
        body: [
          "Guests value authentic activities — harvesting, feeding, pond-side walks, local meals — more than imitations. Choose activities that match your farm’s actual rhythms.",
        ],
      },
      {
        heading: "Plan for safety and comfort",
        body: [
          "Clear paths, supervision, sensible hygiene routines and comfortable simple accommodation help ensure guests have a good experience and your team can manage it.",
        ],
      },
    ],
  },
  {
    slug: "how-to-think-about-renovating-an-existing-resort",
    title: "How to think about renovating an existing resort",
    category: "Renovation",
    excerpt: "Renovation is a chance to improve the business, not just the building. A framework for deciding what to change first.",
    readTime: "5 min read",
    scene: "blueprint",
    sections: [
      {
        heading: "Start from the guest, not the paint",
        body: [
          "Read reviews, walk the property as a guest, and list the moments that disappoint. These are often more valuable than a general refresh.",
        ],
      },
      {
        heading: "Separate must-fix from nice-to-have",
        body: [
          "Safety, water, drainage, electrical reliability and cleanliness come before décor. Then address the rooms and spaces guests use and notice most.",
        ],
      },
      {
        heading: "Plan phases around operations",
        body: [
          "If the property stays open, phase works to limit disruption, and communicate openly with guests and staff.",
        ],
      },
    ],
  },
  {
    slug: "booking-basics-for-small-hospitality-businesses",
    title: "Booking basics for small hospitality businesses",
    category: "Booking & Marketing",
    excerpt: "A calm introduction to how small properties can organise enquiries, bookings and confirmations without complex systems.",
    readTime: "4 min read",
    scene: "dusk",
    sections: [
      {
        heading: "Keep one source of truth",
        body: [
          "Whether it is a shared calendar or a booking tool, bookings should live in one place. This prevents double bookings and missed confirmations.",
        ],
      },
      {
        heading: "Answer quickly and consistently",
        body: [
          "Prepare short reply templates for common questions — availability, prices, directions, check-in times — and agree who responds, and when.",
        ],
      },
      {
        heading: "Choose tools that fit your size",
        body: [
          "A small guest house does not need an enterprise system. Start simple, and add online listings and a website booking option as the business grows.",
        ],
      },
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}
