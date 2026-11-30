export type FieldDef = {
  name: string;
  label: string;
  type: "text" | "select" | "textarea";
  options?: string[];
  placeholder?: string;
};

export type EnquiryType = {
  id: string;
  label: string;
  fields: FieldDef[];
};

const budgetBand = ["Not sure yet", "Under BDT 10 lakh", "BDT 10–50 lakh", "BDT 50 lakh – 2 crore", "BDT 2 crore +"];
const timeline = ["As soon as possible", "Within 3 months", "3–6 months", "6–12 months", "Just exploring"];

export const enquiryTypes: EnquiryType[] = [
  {
    id: "general",
    label: "General consultation",
    fields: [
      { name: "topic", label: "What would you like to discuss?", type: "text", placeholder: "e.g. an idea for my land, a property I own…" },
      { name: "timeline", label: "When would you like to start?", type: "select", options: timeline },
    ],
  },
  {
    id: "land-development",
    label: "Land development",
    fields: [
      { name: "landSize", label: "Approximate land size", type: "text", placeholder: "e.g. 3 bigha / 60 decimal" },
      { name: "landLocation", label: "Land location (district / upazila)", type: "text" },
      { name: "landFeatures", label: "Nearby water, road access, surroundings", type: "select", options: ["Waterfront (lake / river / pond)", "Roadside", "Forest / hill area", "Farmland", "Village area", "Other / not sure"] },
      { name: "landStatus", label: "Ownership status", type: "select", options: ["I own the land", "Family-owned", "I am considering buying", "Other"] },
      { name: "budget", label: "Indicative budget range", type: "select", options: budgetBand },
    ],
  },
  {
    id: "farm-development",
    label: "Farm development",
    fields: [
      { name: "landSize", label: "Approximate farm / land size", type: "text" },
      { name: "farmStatus", label: "Current situation", type: "select", options: ["New farm (empty land)", "Existing farm to modernise", "Existing farm to expand", "Adding agro-tourism"] },
      { name: "farmInterest", label: "Farm activities of interest", type: "select", options: ["Crops / horticulture", "Dairy", "Poultry", "Fisheries", "Integrated farming", "Agro-tourism / farm stay"] },
      { name: "budget", label: "Indicative budget range", type: "select", options: budgetBand },
    ],
  },
  {
    id: "resort-development",
    label: "Resort development",
    fields: [
      { name: "landSize", label: "Site size", type: "text" },
      { name: "siteLocation", label: "Site location", type: "text" },
      { name: "resortType", label: "Type of resort", type: "select", options: ["Eco-resort", "Luxury resort", "Nature retreat", "Riverside / lakeside resort", "Wellness retreat", "Not decided"] },
      { name: "rooms", label: "Approximate number of rooms / cottages", type: "text" },
      { name: "budget", label: "Indicative budget range", type: "select", options: budgetBand },
    ],
  },
  {
    id: "homestay-development",
    label: "Homestay development",
    fields: [
      { name: "propertyLocation", label: "Property location", type: "text" },
      { name: "homestayType", label: "Type of stay", type: "select", options: ["Village homestay", "Farm stay", "Guest house", "Cottages", "Not decided"] },
      { name: "rooms", label: "Rooms available for guests", type: "text" },
      { name: "budget", label: "Indicative budget range", type: "select", options: budgetBand },
    ],
  },
  {
    id: "property-conversion",
    label: "Property conversion",
    fields: [
      { name: "propertyType", label: "Current property", type: "select", options: ["Family home", "Rural house / bari", "Farm building", "Commercial building", "Other"] },
      { name: "convertTo", label: "Convert into", type: "select", options: ["Homestay", "Guest house", "Retreat", "Small hotel", "Not sure"] },
      { name: "propertyLocation", label: "Location", type: "text" },
      { name: "budget", label: "Indicative budget range", type: "select", options: budgetBand },
    ],
  },
  {
    id: "renovation",
    label: "Renovation",
    fields: [
      { name: "propertyType", label: "Property type", type: "select", options: ["Resort", "Hotel", "Guest house / homestay", "Restaurant / facility", "Other"] },
      { name: "scope", label: "Areas to renovate", type: "select", options: ["Rooms / interiors", "Public areas", "Landscape / outdoor", "Whole property", "Not sure"] },
      { name: "operating", label: "Is the property currently operating?", type: "select", options: ["Yes, operating", "Temporarily closed", "Not operating"] },
      { name: "budget", label: "Indicative budget range", type: "select", options: budgetBand },
    ],
  },
  {
    id: "business-transformation",
    label: "Business transformation",
    fields: [
      { name: "businessType", label: "Business type", type: "select", options: ["Resort", "Hotel", "Homestay / guest house", "Farm business", "Other hospitality business"] },
      { name: "challenge", label: "Main challenge", type: "select", options: ["Low occupancy", "Weak brand", "Operational problems", "Needs repositioning", "Planning expansion", "Other"] },
      { name: "yearsOperating", label: "How long has it been operating?", type: "text" },
    ],
  },
  {
    id: "resort-management",
    label: "Resort management",
    fields: [
      { name: "propertyType", label: "Property type", type: "select", options: ["Resort", "Hotel", "Guest house", "Homestay group", "Other"] },
      { name: "rooms", label: "Number of rooms / units", type: "text" },
      { name: "managementNeed", label: "Support needed", type: "select", options: ["Full management", "Management team building", "Staff training & SOPs", "Booking & reservations", "Operational review"] },
      { name: "propertyLocation", label: "Location", type: "text" },
    ],
  },
  {
    id: "branding-marketing",
    label: "Branding and marketing",
    fields: [
      { name: "businessName", label: "Business / project name (if any)", type: "text" },
      { name: "marketingNeed", label: "What do you need?", type: "select", options: ["Brand identity", "Website", "Social media", "Photography & content", "Destination marketing", "Full branding + marketing"] },
      { name: "currentWebsite", label: "Current website or page (optional)", type: "text" },
    ],
  },
  {
    id: "professional-partnership",
    label: "Professional partnerships",
    fields: [
      { name: "organisation", label: "Organisation / practice name", type: "text" },
      { name: "partnerRole", label: "Your field", type: "select", options: ["Architecture / design", "Engineering / construction", "Agriculture / aquaculture", "Hospitality operations", "Travel & tourism", "Marketing / media", "Legal / finance", "Other"] },
      { name: "website", label: "Website or profile link (optional)", type: "text" },
    ],
  },
];

export function findEnquiryType(id?: string) {
  return enquiryTypes.find((t) => t.id === id);
}
