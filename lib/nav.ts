export type NavChild = { label: string; href: string };
export type NavItem = {
  label: string;
  href: string;
  children?: NavChild[];
};

export const serviceMenu: NavChild[] = [
  { label: "All 20 Services", href: "/services" },
  { label: "Business Planning & Consultancy", href: "/business-planning-consultancy" },
  { label: "Land & Property Development", href: "/land-property-development" },
  { label: "Farm Development", href: "/farm-development" },
  { label: "Resort & Homestay Development", href: "/resort-homestay-development" },
  { label: "Master Planning & Site Development", href: "/master-planning-site-development" },
  { label: "Design, Architecture & Construction", href: "/design-architecture-construction" },
  { label: "Renovation & Transformation", href: "/renovation-business-transformation" },
  { label: "Branding & Digital Marketing", href: "/branding-digital-marketing" },
  { label: "Revenue & Business Performance", href: "/revenue-business-performance" },
  { label: "Resort & Hospitality Management", href: "/resort-hospitality-management" },
  { label: "Booking & Reservation Management", href: "/booking-reservation-management" },
];

export const projectMenu: NavChild[] = [
  { label: "Projects Overview", href: "/projects" },
  { label: "Inspiration Gallery", href: "/projects/inspiration-gallery" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Before & After", href: "/before-after" },
];

export const aboutMenu: NavChild[] = [
  { label: "About Us", href: "/about" },
  { label: "Why Choose Us", href: "/why-choose-us" },
  { label: "Our Expertise", href: "/expertise" },
  { label: "Team & Network", href: "/team-network" },
  { label: "Client Testimonials", href: "/testimonials" },
];

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about", children: aboutMenu },
  { label: "Services", href: "/services", children: serviceMenu },
  { label: "Industries", href: "/industries" },
  { label: "Projects", href: "/projects", children: projectMenu },
  { label: "Knowledge Hub", href: "/knowledge-hub" },
  { label: "Contact", href: "/contact" },
];

export const footerCompany: NavChild[] = [
  ...aboutMenu,
  { label: "Frequently Asked Questions", href: "/faq" },
  { label: "Work With Us", href: "/work-with-us" },
  { label: "Contact & Project Enquiry", href: "/contact" },
];
