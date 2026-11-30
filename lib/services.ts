import type { SceneVariant } from "@/components/Landscape";

export type Step = { title: string; text: string };

export type Service = {
  slug: string;
  n: number;
  title: string;
  category: string;
  summary: string;
  headline: string;
  intro: string;
  problems: string[];
  provides: string[];
  process: Step[];
  related: string[];
  scene: SceneVariant;
  /** Deeper, specially designed page for this service area (if any). */
  featuredPage?: { href: string; label: string };
  /** Enquiry type id (see lib/enquiry.ts) */
  enquiry: string;
  scopeNote?: string;
};

export const categories = [
  { id: "strategy", title: "Consultancy & Business Strategy", blurb: "Clear thinking before capital is committed." },
  { id: "development", title: "Land & Project Development", blurb: "Turning land and ideas into sites that can operate." },
  { id: "design", title: "Design & Construction", blurb: "Coordinated design, build and transformation." },
  { id: "management", title: "Establishment & Management", blurb: "People, systems and day-to-day operations." },
  { id: "tourism", title: "Tourism & Experience", blurb: "Guest journeys, destinations and sustainability." },
  { id: "growth", title: "Branding & Business Growth", blurb: "Brand, marketing and improving what already exists." },
] as const;

export const services: Service[] = [
  /* ---------------- Consultancy & Business Strategy ---------------- */
  {
    slug: "business-planning-consultancy",
    n: 1,
    title: "Business Planning & Consultancy",
    category: "strategy",
    summary: "Feasibility, business model and roadmap — worked out before significant investment is committed.",
    headline: "Every great project starts with a plan.",
    intro:
      "Many promising ideas stall because the business behind them was never properly defined. We help you test the idea, shape the business model, set a realistic scope and budget framework, and leave with a roadmap you can actually follow.",
    problems: [
      "An exciting idea with no clear business model, budget or sequence of steps.",
      "Uncertainty about whether a site or property can support the business you imagine.",
      "Conflicting advice from contractors, agents, relatives and friends.",
    ],
    provides: [
      "Initial consultation and goal-setting workshop",
      "Feasibility assessment at planning level",
      "Business model options and positioning",
      "Budget and scope planning framework",
      "Phased development roadmap",
      "Written project proposal you can share with partners or lenders",
    ],
    process: [
      { title: "Listen", text: "We start with your goals, constraints, timeline and appetite for risk." },
      { title: "Assess", text: "Site, market and resource realities are reviewed against the idea." },
      { title: "Model", text: "Practical business-model options are compared, not just one favoured answer." },
      { title: "Roadmap", text: "You receive a phased plan with decisions, dependencies and next steps." },
    ],
    related: ["land-property-development-consultancy", "revenue-business-performance-consultancy", "master-planning-site-development"],
    scene: "forest",
    featuredPage: { href: "/business-planning-consultancy", label: "Business Planning & Consultancy" },
    enquiry: "general",
  },
  {
    slug: "land-property-development-consultancy",
    n: 2,
    title: "Land & Property Development Consultancy",
    category: "strategy",
    summary: "Understand what your land or property can responsibly become — and what it should not.",
    headline: "See what your land can become.",
    intro:
      "Unused or under-used land is an opportunity only if the right use is chosen. We review the land, its setting and its constraints, then help you compare realistic development directions before design or construction begins.",
    problems: [
      "Land lying idle, or used far below its potential.",
      "No clarity on which uses fit the location, access and surroundings.",
      "Fear of choosing the wrong project and locking in expensive mistakes.",
    ],
    provides: [
      "Land and site assessment (access, water, terrain, surroundings)",
      "Development option studies and comparison",
      "Land-use direction and phasing logic",
      "Identification of permissions and professional input likely to be required",
      "Business opportunity planning for the preferred option",
    ],
    process: [
      { title: "Site visit & brief", text: "We walk the land, understand ownership context and hear your priorities." },
      { title: "Assessment", text: "Constraints and strengths are documented in plain language." },
      { title: "Options", text: "Two or three realistic uses are outlined with pros, cons and likely effort." },
      { title: "Direction", text: "We agree a preferred route and the next professional steps." },
    ],
    related: ["master-planning-site-development", "business-planning-consultancy", "farm-development-establishment"],
    scene: "aerial",
    featuredPage: { href: "/land-property-development", label: "Land & Property Development" },
    enquiry: "land-development",
    scopeNote:
      "We coordinate assessment and planning. Land surveys, legal title checks, zoning approvals and environmental clearances must be handled by qualified professionals and the relevant authorities.",
  },
  {
    slug: "revenue-business-performance-consultancy",
    n: 3,
    title: "Revenue & Business Performance Consultancy",
    category: "strategy",
    summary: "Practical review of pricing, occupancy, costs and operations for an existing hospitality business.",
    headline: "Look at the numbers behind the experience.",
    intro:
      "A well-loved property can still under-perform. We look at how rooms, rates, channels, costs and operations fit together, then recommend measured improvements. We do not promise specific revenue results — we help you decide where to focus.",
    problems: [
      "Occupancy that swings sharply between seasons or weekdays and weekends.",
      "Prices set by guesswork or by copying neighbours.",
      "Rising costs with no clear view of where money is leaking.",
    ],
    provides: [
      "Business performance assessment",
      "Pricing and package strategy",
      "Occupancy improvement planning",
      "Cost-control recommendations",
      "Simple performance dashboard design (KPI definitions)",
      "Growth priorities for the next 6–12 months",
    ],
    process: [
      { title: "Collect", text: "We gather the records you already have — bookings, rates, major costs." },
      { title: "Diagnose", text: "Patterns and gaps are separated from one-off events." },
      { title: "Recommend", text: "Ranked actions with effort and expected impact described honestly." },
      { title: "Review", text: "Agreed measures are revisited after a trial period." },
    ],
    related: ["existing-business-improvement-expansion", "resort-hospitality-management", "booking-reservation-management"],
    scene: "lake",
    featuredPage: { href: "/revenue-business-performance", label: "Revenue & Business Performance" },
    enquiry: "business-transformation",
  },

  /* ---------------- Land & Project Development ---------------- */
  {
    slug: "master-planning-site-development",
    n: 4,
    title: "Master Planning & Site Development",
    category: "development",
    summary: "Zoning, layouts and phasing that make good use of every part of the site.",
    headline: "Give every part of the site a purpose.",
    intro:
      "A master plan connects arrival, accommodation, activities, services and landscape into one coherent site. We coordinate the planning process so the layout supports your business, respects the land and can be built in sensible phases.",
    problems: [
      "Buildings placed ad hoc, leaving awkward leftover space.",
      "Poor circulation between reception, rooms, food areas and services.",
      "Phasing that forces expensive rework when the project grows.",
    ],
    provides: [
      "Site zoning and land-use planning",
      "Resort and farm layout coordination",
      "Space-utilisation studies",
      "Landscape planning coordination",
      "Infrastructure planning coordination (access, water, power, waste)",
      "Phased development plan",
    ],
    process: [
      { title: "Brief & survey", text: "Business needs are paired with survey information from your site." },
      { title: "Zoning concepts", text: "Alternative arrangements are explored at concept level." },
      { title: "Refine", text: "The preferred layout is tested for flow, phasing and practicality." },
      { title: "Hand-over", text: "A clear plan is prepared for licensed designers to develop further." },
    ],
    related: ["design-architecture-construction-coordination", "resort-eco-resort-development", "farm-development-establishment"],
    scene: "aerial",
    featuredPage: { href: "/master-planning-site-development", label: "Master Planning & Site Development" },
    enquiry: "land-development",
    scopeNote:
      "We coordinate master planning. Statutory site plans, engineering drawings and approvals are prepared by licensed professionals.",
  },
  {
    slug: "farm-development-establishment",
    n: 5,
    title: "Farm Development & Establishment",
    category: "development",
    summary: "From farm concept and layout to a workable business — including agro-tourism options.",
    headline: "Build a farm that works as a business.",
    intro:
      "Whether you are starting from empty land or modernising an existing farm, we help plan the activities, layout, facilities and business model so the farm can sustain itself — and, where suitable, welcome visitors.",
    problems: [
      "A farm idea without a business plan or realistic operating model.",
      "Facilities added piece by piece without a clear layout.",
      "Wanting to add farm-stay or agro-tourism without disrupting production.",
    ],
    provides: [
      "Farm concept and business planning",
      "Farm layout and facilities planning",
      "Integrated-farming concept development (crops, dairy, poultry, fisheries)",
      "Agro-tourism and farm-stay opportunity planning",
      "Operational set-up planning",
    ],
    process: [
      { title: "Understand", text: "Land, water, markets, skills and capital are reviewed together." },
      { title: "Concept", text: "A farm model and layout concept is prepared." },
      { title: "Plan", text: "Business plan and phasing are agreed with you." },
      { title: "Establish", text: "We coordinate specialists and suppliers to bring the plan to life." },
    ],
    related: ["master-planning-site-development", "homestay-guest-house-development", "sustainability-eco-tourism-consultancy"],
    scene: "farm",
    featuredPage: { href: "/farm-development", label: "Farm Development" },
    enquiry: "farm-development",
    scopeNote:
      "We provide planning and coordination. Specialist agricultural, aquaculture or veterinary engineering is brought in from qualified professionals when a project requires it.",
  },
  {
    slug: "resort-eco-resort-development",
    n: 6,
    title: "Resort & Eco-Resort Development",
    category: "development",
    summary: "Concept-to-establishment support for resorts, retreats and nature-based accommodation.",
    headline: "From a quiet piece of land to a destination.",
    intro:
      "A resort is a design project, a construction project and a hospitality business at the same time. We guide the concept, positioning and planning, and coordinate the right professionals so the property is ready to operate — not just ready to photograph.",
    problems: [
      "A concept that looks beautiful but has no operating model behind it.",
      "Budgets that grow because decisions were made in the wrong order.",
      "No plan for staffing, bookings and guest experience before opening.",
    ],
    provides: [
      "Resort concept, positioning and guest profile",
      "Accommodation mix and facilities planning",
      "Eco-resort principles and nature-sensitive planning",
      "Coordination of design, construction and interior teams",
      "Pre-opening readiness planning",
    ],
    process: [
      { title: "Concept", text: "Experience, setting, scale and audience are defined." },
      { title: "Plan", text: "Facilities, phasing and indicative budget framework are set." },
      { title: "Coordinate", text: "Design and build partners are aligned to one plan." },
      { title: "Prepare", text: "Operations, team and market readiness are planned before opening." },
    ],
    related: ["homestay-guest-house-development", "design-architecture-construction-coordination", "resort-hospitality-management"],
    scene: "resort",
    featuredPage: { href: "/resort-homestay-development", label: "Resort & Homestay Development" },
    enquiry: "resort-development",
  },
  {
    slug: "homestay-guest-house-development",
    n: 7,
    title: "Homestay & Guest House Development",
    category: "development",
    summary: "Turn a family home, village property or spare buildings into a welcoming homestay or guest house.",
    headline: "Open your doors — thoughtfully.",
    intro:
      "A good homestay feels personal but runs professionally. We help owners decide what to convert, how to improve comfort and safety, how to price and present the stay, and how to welcome guests without losing the character of the place.",
    problems: [
      "Unsure which rooms and spaces can realistically host guests.",
      "No idea how to price, describe or photograph the property.",
      "Worry about guest expectations, hygiene and day-to-day workload.",
    ],
    provides: [
      "Property suitability review",
      "Guest-room and common-area improvement planning",
      "Homestay concept and house-rule framework",
      "Pricing and package guidance",
      "Guest welcome and service routines",
    ],
    process: [
      { title: "Walk-through", text: "We review the property with you, room by room." },
      { title: "Plan upgrades", text: "Priority improvements are listed by impact and cost." },
      { title: "Shape the stay", text: "Story, services and house rules are written down." },
      { title: "Prepare to host", text: "Listing, photos and booking approach are prepared." },
    ],
    related: ["resort-eco-resort-development", "branding-marketing", "booking-reservation-management"],
    scene: "treehouse",
    featuredPage: { href: "/resort-homestay-development", label: "Resort & Homestay Development" },
    enquiry: "homestay-development",
  },

  /* ---------------- Design & Construction ---------------- */
  {
    slug: "design-architecture-construction-coordination",
    n: 8,
    title: "Design, Architecture & Construction Coordination",
    category: "design",
    summary: "One coordinated line between your brief, licensed designers and contractors.",
    headline: "Design and build, kept in step.",
    intro:
      "Projects drift when designers, engineers and builders each hear a slightly different brief. We act as your development coordinator — translating business needs into design briefs, tracking decisions and keeping the programme and scope visible.",
    problems: [
      "Designers who don't understand how the property will operate.",
      "Contractor quotations that cannot be compared like-for-like.",
      "Decisions, changes and costs that nobody is tracking.",
    ],
    provides: [
      "Architectural planning coordination",
      "Construction planning and sequencing",
      "Contractor coordination and tender comparison support",
      "Interior planning coordination",
      "Project execution coordination and progress reporting",
      "Development timeline management",
    ],
    process: [
      { title: "Brief", text: "A clear design and operations brief is prepared." },
      { title: "Appoint", text: "Licensed designers and contractors are shortlisted and appointed by you." },
      { title: "Coordinate", text: "Regular reviews keep scope, cost and timeline visible." },
      { title: "Handover", text: "Snagging, documentation and readiness for operation are coordinated." },
    ],
    related: ["interior-design-facility-development", "master-planning-site-development", "renovation-business-transformation"],
    scene: "blueprint",
    featuredPage: { href: "/design-architecture-construction", label: "Design, Architecture & Construction" },
    enquiry: "resort-development",
    scopeNote:
      "We provide coordination and project management support. Architectural design, structural and engineering work, and statutory approvals must be carried out by appropriately licensed professionals.",
  },
  {
    slug: "interior-design-facility-development",
    n: 9,
    title: "Interior Design & Facility Development",
    category: "design",
    summary: "Interiors, furniture, fittings and guest facilities planned around comfort and operations.",
    headline: "Spaces guests remember and staff can run.",
    intro:
      "Interiors are where the brand becomes tangible. We coordinate interior concepts, material choices and guest facilities so rooms feel distinctive, are comfortable to stay in and are practical to clean, maintain and service.",
    problems: [
      "Rooms that photograph well but are hard to maintain.",
      "Inconsistent finishes and furniture across buildings.",
      "Facilities such as restaurants, spas or event areas added without an operating plan.",
    ],
    provides: [
      "Interior concept and mood direction",
      "Material, furniture and fittings planning",
      "Room standards and guest-facility specifications",
      "Local craft and natural-material sourcing coordination",
      "Facility planning for dining, wellness, events and outdoor areas",
    ],
    process: [
      { title: "Direction", text: "Brand and guest experience set the interior direction." },
      { title: "Specify", text: "Materials, furniture and fittings are specified with costs in mind." },
      { title: "Source", text: "Suppliers and craftspeople are coordinated." },
      { title: "Install", text: "Installation and styling are overseen to the agreed standard." },
    ],
    related: ["design-architecture-construction-coordination", "renovation-business-transformation", "branding-marketing"],
    scene: "resort",
    enquiry: "renovation",
    scopeNote: "Interior design drawings and technical documents are prepared by qualified designers; we coordinate the process.",
  },
  {
    slug: "renovation-business-transformation",
    n: 10,
    title: "Renovation & Business Transformation",
    category: "design",
    summary: "Upgrade the building, the experience and the business together — not just the paint.",
    headline: "Reimagine. Rebuild. Transform.",
    intro:
      "Renovating a resort or hotel is a chance to fix the business, not only the building. We plan upgrades alongside positioning, operations and branding so the improved property earns its investment back in better guest experience.",
    problems: [
      "A property that looks dated or tired next to newer competition.",
      "Renovation money spent without improving how the business performs.",
      "Disruption to operations during upgrade works.",
    ],
    provides: [
      "Existing-property condition and opportunity review",
      "Renovation scope and phasing plan",
      "Facility and interior upgrade coordination",
      "Rebranding and repositioning",
      "Operational improvement roadmap",
      "Consultation on keeping the business running during works",
    ],
    process: [
      { title: "Review", text: "What works, what doesn't and what the guest actually experiences." },
      { title: "Reposition", text: "The property's role in the market is redefined." },
      { title: "Renovate", text: "Phased upgrade works are coordinated with minimal disruption." },
      { title: "Relaunch", text: "Brand, content and sales are refreshed to match the new property." },
    ],
    related: ["interior-design-facility-development", "branding-marketing", "existing-business-improvement-expansion"],
    scene: "blueprint",
    featuredPage: { href: "/renovation-business-transformation", label: "Renovation & Business Transformation" },
    enquiry: "renovation",
  },

  /* ---------------- Establishment & Management ---------------- */
  {
    slug: "management-team-building",
    n: 11,
    title: "Management Team Building",
    category: "management",
    summary: "Define roles, recruit with clarity and build a management team that fits your property.",
    headline: "The right people in the right roles.",
    intro:
      "A property’s quality ultimately depends on the people running it. We define the roles you need, support recruitment coordination, and set expectations so managers know what good looks like from day one.",
    problems: [
      "Unclear responsibilities between owner, manager and staff.",
      "Difficulty finding and keeping capable managers outside major cities.",
      "Owners forced to be involved in every daily decision.",
    ],
    provides: [
      "Organisation structure and role definitions",
      "Recruitment coordination support",
      "Manager onboarding and performance expectations",
      "Reporting routines between management and ownership",
    ],
    process: [
      { title: "Map roles", text: "Needed functions and reporting lines are drawn up." },
      { title: "Recruit", text: "Role profiles and selection criteria are prepared." },
      { title: "Onboard", text: "New managers receive structured induction." },
      { title: "Review", text: "Early performance is reviewed and adjusted." },
    ],
    related: ["hospitality-training-hr-development", "resort-hospitality-management", "booking-reservation-management"],
    scene: "mountain",
    enquiry: "resort-management",
  },
  {
    slug: "hospitality-training-hr-development",
    n: 12,
    title: "Hospitality Training & HR Development",
    category: "management",
    summary: "Practical staff training, SOPs and HR routines for consistent, friendly service.",
    headline: "Service that feels the same on a busy night.",
    intro:
      "Guests rarely remember policies — they remember how they were treated. We help turn good intentions into standard operating procedures, training sessions and simple HR practices that keep service consistent as your team grows.",
    problems: [
      "Service quality that depends entirely on individual staff members.",
      "Staff learning on the job with no written standards.",
      "High turnover and no structured way to develop people.",
    ],
    provides: [
      "SOP development for housekeeping, front desk, food service and guest care",
      "Training programme planning and delivery coordination",
      "Job descriptions, rosters and simple HR policies",
      "Guest-service standards and checklists",
    ],
    process: [
      { title: "Observe", text: "Current routines and pain points are observed first-hand." },
      { title: "Write", text: "Clear, short SOPs and checklists are drafted in plain language." },
      { title: "Train", text: "Staff sessions are arranged and practised on-site." },
      { title: "Reinforce", text: "Spot checks and refreshers keep standards alive." },
    ],
    related: ["management-team-building", "resort-hospitality-management", "tourism-guest-experience-management"],
    scene: "treehouse",
    enquiry: "resort-management",
  },
  {
    slug: "resort-hospitality-management",
    n: 13,
    title: "Resort & Hospitality Management",
    category: "management",
    summary: "Operational management support for resorts, hotels, guest houses and homestay groups.",
    headline: "Better management. Better experiences.",
    intro:
      "Opening is only the beginning. Where it suits the project, we support or take on operational management — setting up systems, overseeing teams and reporting clearly to the owner — so the property delivers a consistent guest experience.",
    problems: [
      "Owners who want a professionally run property without living on site.",
      "Day-to-day operations that rely on one person’s memory.",
      "A gap between the brand promise and the actual guest experience.",
    ],
    provides: [
      "Operations set-up and management oversight",
      "Daily, weekly and monthly reporting to owners",
      "Quality control and guest feedback routines",
      "Maintenance and supplier coordination",
      "Management arrangements agreed per project",
    ],
    process: [
      { title: "Scope", text: "The level of management involvement is agreed in writing." },
      { title: "Systems", text: "Operating routines and reporting are set up." },
      { title: "Run", text: "Operations are overseen with regular owner reviews." },
      { title: "Improve", text: "Guest feedback and performance data drive improvements." },
    ],
    related: ["management-team-building", "booking-reservation-management", "tourism-guest-experience-management"],
    scene: "resort",
    featuredPage: { href: "/resort-hospitality-management", label: "Resort & Hospitality Management" },
    enquiry: "resort-management",
    scopeNote: "Management arrangements, responsibilities and fees are always agreed per project in a written contract.",
  },
  {
    slug: "booking-reservation-management",
    n: 14,
    title: "Booking & Reservation Management",
    category: "management",
    summary: "Set up and coordinate how guests find, book and confirm stays — online and offline.",
    headline: "Make it easy to say yes.",
    intro:
      "Many properties lose guests between interest and confirmation. We coordinate the booking set-up — your website, online travel agency listings, messaging and confirmation routines — using established third-party tools rather than building a custom platform.",
    problems: [
      "Enquiries on WhatsApp, phone and social media with no single record.",
      "Double bookings or slow confirmations.",
      "Listings on travel platforms that are incomplete or inconsistent.",
    ],
    provides: [
      "Online booking set-up using established booking tools",
      "Website reservation integration coordination",
      "OTA (online travel agency) listing coordination",
      "Guest communication templates and workflows",
      "Reservation operations routines",
    ],
    process: [
      { title: "Map", text: "How guests currently enquire and book is mapped." },
      { title: "Select", text: "Suitable tools for your size and budget are chosen." },
      { title: "Set up", text: "Listings, forms, templates and confirmation steps are configured." },
      { title: "Train", text: "Your team learns the routine and a back-up process." },
    ],
    related: ["digital-marketing-website-development", "resort-hospitality-management", "revenue-business-performance-consultancy"],
    scene: "blueprint",
    featuredPage: { href: "/booking-reservation-management", label: "Booking & Reservation Management" },
    enquiry: "resort-management",
  },

  /* ---------------- Tourism & Experience ---------------- */
  {
    slug: "tourism-guest-experience-management",
    n: 15,
    title: "Tourism & Guest Experience Management",
    category: "tourism",
    summary: "Design the guest journey — from first enquiry to the moment they leave a review.",
    headline: "Design the whole stay, not just the room.",
    intro:
      "Guests judge a trip by many small moments. We map the guest journey, identify weak points and design experiences — arrival, meals, activities, farewells — that feel local, personal and dependable.",
    problems: [
      "Nice rooms but little for guests to do or remember.",
      "Inconsistent welcome, meals and activity quality.",
      "No system to learn from guest feedback.",
    ],
    provides: [
      "Guest journey mapping",
      "Local experience and activity design",
      "Guest service standards and touchpoints",
      "Feedback and review management routines",
    ],
    process: [
      { title: "Map", text: "Every guest touchpoint is listed from search to follow-up." },
      { title: "Design", text: "Signature experiences are developed around your place." },
      { title: "Standardise", text: "What must always happen is written down." },
      { title: "Learn", text: "Feedback is gathered and acted on." },
    ],
    related: ["event-destination-development", "hospitality-training-hr-development", "sustainability-eco-tourism-consultancy"],
    scene: "lake",
    enquiry: "resort-management",
  },
  {
    slug: "event-destination-development",
    n: 16,
    title: "Event & Destination Development",
    category: "tourism",
    summary: "Create reasons to visit — weddings, retreats, festivals and destination experiences.",
    headline: "Give people a reason to travel to you.",
    intro:
      "A property in a beautiful setting can become a destination when it hosts the right events and works with its surroundings. We plan event concepts, venues and local partnerships that bring guests in across seasons.",
    problems: [
      "Weekday and off-season occupancy that stays low.",
      "A venue that could host events but has no event offer.",
      "A local area with attractions that visitors never hear about.",
    ],
    provides: [
      "Event concept and venue planning (weddings, retreats, corporate groups, cultural events)",
      "Destination experience and itinerary development",
      "Local partnership and supplier coordination",
      "Seasonal programming ideas",
    ],
    process: [
      { title: "Explore", text: "Site, surroundings and audience potential are reviewed." },
      { title: "Concept", text: "Event types and experiences are outlined." },
      { title: "Prepare", text: "Venue, suppliers, pricing approach and operations are planned." },
      { title: "Launch", text: "Programme is introduced through chosen marketing channels." },
    ],
    related: ["tourism-guest-experience-management", "branding-marketing", "sustainability-eco-tourism-consultancy"],
    scene: "river",
    enquiry: "general",
  },
  {
    slug: "sustainability-eco-tourism-consultancy",
    n: 17,
    title: "Sustainability & Eco-Tourism Consultancy",
    category: "tourism",
    summary: "Practical, honest sustainability thinking for nature-based hospitality and tourism.",
    headline: "Protect what guests come to see.",
    intro:
      "Nature-based tourism depends on healthy landscapes and welcoming communities. We help plan sensible environmental and social practices — and describe them honestly in your marketing — rather than relying on vague green claims.",
    problems: [
      "Wanting to be eco-friendly without knowing where to start.",
      "Concern that development could harm the very landscape that attracts guests.",
      "Green claims that cannot be backed up.",
    ],
    provides: [
      "Sustainability principles for site planning and operations",
      "Local sourcing, community and employment opportunities",
      "Waste, water and energy practice recommendations at planning level",
      "Honest sustainability communication guidelines",
    ],
    process: [
      { title: "Baseline", text: "Current or planned practices are reviewed." },
      { title: "Prioritise", text: "High-value, achievable measures are selected." },
      { title: "Embed", text: "Measures are written into design briefs and SOPs." },
      { title: "Communicate", text: "Claims are described accurately and modestly." },
    ],
    related: ["resort-eco-resort-development", "farm-development-establishment", "tourism-guest-experience-management"],
    scene: "forest",
    enquiry: "general",
    scopeNote:
      "Environmental impact assessments and certifications must be carried out by accredited specialists and relevant authorities.",
  },

  /* ---------------- Branding & Business Growth ---------------- */
  {
    slug: "branding-marketing",
    n: 18,
    title: "Branding & Marketing",
    category: "growth",
    summary: "Brand identity, story and marketing direction that make a property memorable.",
    headline: "Build a brand people remember.",
    intro:
      "A resort or homestay competes on feeling as much as features. We shape a brand from the property’s own character — name direction, story, visual identity coordination and a marketing plan that fits your audience and budget.",
    problems: [
      "A property that looks and sounds like every other one.",
      "A logo, website and social pages that don’t feel like the same business.",
      "Marketing spend without a clear message.",
    ],
    provides: [
      "Brand strategy, positioning and story",
      "Logo and visual-identity coordination with designers",
      "Photography and content strategy",
      "Social media and digital campaign planning",
      "Tourism destination marketing",
    ],
    process: [
      { title: "Discover", text: "Place, people and audience are explored." },
      { title: "Define", text: "Positioning, voice and visual direction are agreed." },
      { title: "Create", text: "Identity and content are produced with creative partners." },
      { title: "Launch", text: "Campaigns and channels are activated." },
    ],
    related: ["digital-marketing-website-development", "renovation-business-transformation", "event-destination-development"],
    scene: "dusk",
    featuredPage: { href: "/branding-digital-marketing", label: "Branding & Digital Marketing" },
    enquiry: "branding-marketing",
  },
  {
    slug: "digital-marketing-website-development",
    n: 19,
    title: "Digital Marketing & Website Development",
    category: "growth",
    summary: "A website and digital presence that turn interest into enquiries and bookings.",
    headline: "Be easy to find. Easy to trust.",
    intro:
      "Most guests first meet you online. We plan and coordinate a clear, fast, mobile-friendly website and the digital marketing that supports it — search visibility, social content and tracking — so you can see what works.",
    problems: [
      "No website, or one that is slow, dated or hard to use on a phone.",
      "Guests who can’t find essential information or a way to enquire.",
      "No way to tell which marketing actually brings enquiries.",
    ],
    provides: [
      "Website planning and development",
      "Search-friendly content and local visibility set-up",
      "Social media content planning",
      "Campaign planning and basic performance tracking",
      "Integration with booking and enquiry tools",
    ],
    process: [
      { title: "Plan", text: "Audience, pages and goals are defined." },
      { title: "Build", text: "Design and development move to review in stages." },
      { title: "Launch", text: "Testing, search set-up and go-live." },
      { title: "Improve", text: "Simple monthly reviews guide improvements." },
    ],
    related: ["branding-marketing", "booking-reservation-management", "tourism-guest-experience-management"],
    scene: "dusk",
    featuredPage: { href: "/branding-digital-marketing", label: "Branding & Digital Marketing" },
    enquiry: "branding-marketing",
  },
  {
    slug: "existing-business-improvement-expansion",
    n: 20,
    title: "Existing Business Improvement & Expansion",
    category: "growth",
    summary: "Fix what holds an existing property back, then plan how it can responsibly grow.",
    headline: "Strengthen the core, then grow.",
    intro:
      "If you already operate a resort, hotel, guest house or farm business, the next step is usually a mix of fixes and expansion. We review what exists, prioritise improvements and plan growth — new rooms, new services or a second property — in a sensible order.",
    problems: [
      "Growth plans on top of operations that are not yet stable.",
      "A property that has plateaued despite good reviews.",
      "Uncertainty about whether to renovate, expand or reposition first.",
    ],
    provides: [
      "Whole-business review across product, people, brand and finances",
      "Improvement priorities with sequencing",
      "Expansion feasibility and phasing",
      "Coordination of renovation, marketing and management support as needed",
    ],
    process: [
      { title: "Review", text: "The business is examined as a whole." },
      { title: "Prioritise", text: "Quick wins and larger moves are separated." },
      { title: "Plan", text: "Expansion is phased against what the business can support." },
      { title: "Support", text: "Selected services are coordinated to deliver the plan." },
    ],
    related: ["revenue-business-performance-consultancy", "renovation-business-transformation", "resort-hospitality-management"],
    scene: "mountain",
    enquiry: "business-transformation",
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function servicesByCategory(id: string) {
  return services.filter((s) => s.category === id);
}
