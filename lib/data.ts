import {
  Building2,
  Home,
  Layers,
  LandPlot,
  Store,
  Warehouse,
  MapPin,
  FileSearch,
  Scale,
  ClipboardCheck,
  Compass,
  BadgeCheck,
  Handshake,
  LineChart,
  Camera,
  MessageSquare,
  FileText,
  Users,
} from "lucide-react";

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Get Valued", href: "/get-valued" },
  { label: "Sell Property", href: "/sell" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Property Types", href: "/property-types" },
  { label: "Areas", href: "/areas" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
];

export const PROPERTY_TYPES = [
  {
    id: "plot",
    label: "Residential Plots",
    short: "Plot",
    icon: LandPlot,
    desc: "Residential and investment plots — corner advantage, road width, sector strength and realistic pricing expectations.",
  },
  {
    id: "apartment",
    label: "Apartments",
    short: "Apartment",
    icon: Building2,
    desc: "Project and location context, size, configuration, market movement and saleability before a pricing range.",
  },
  {
    id: "builder-floor",
    label: "Builder Floors",
    short: "Builder Floor",
    icon: Layers,
    desc: "Floor-level market understanding for Chandigarh, Mohali, Panchkula and surrounding sectors.",
  },
  {
    id: "kothi",
    label: "Kothis & Independent Houses",
    short: "House / Kothi",
    icon: Home,
    desc: "Nuanced valuation for independent homes and villas that generic online estimates cannot capture.",
  },
  {
    id: "commercial",
    label: "Commercial & SCO",
    short: "Commercial",
    icon: Store,
    desc: "SCOs, booths, offices and retail — evaluated for market positioning and buyer/investor appeal.",
  },
  {
    id: "land",
    label: "Land & Special Assets",
    short: "Land / Other",
    icon: Warehouse,
    desc: "Selected land parcels and special property cases reviewed through a guided consultation process.",
  },
];

export const AREAS = [
  {
    id: "chandigarh",
    name: "Chandigarh",
    tagline: "The planned-city premium",
    desc: "Sector-driven pricing, kothis, builder floors and high-trust demand across the original grid.",
    categories: ["Kothis", "Builder Floors", "SCOs", "Apartments"],
  },
  {
    id: "panchkula",
    name: "Panchkula",
    tagline: "Calm, established, family-first",
    desc: "Established sectors and extensions with steady end-user demand for plots and independent homes.",
    categories: ["Plots", "Kothis", "Apartments"],
  },
  {
    id: "mohali",
    name: "Mohali",
    tagline: "The growth engine",
    desc: "IT City, Aerocity and sector expansion — the most active plot and apartment market in Tricity.",
    categories: ["Plots", "Apartments", "Commercial"],
  },
  {
    id: "zirakpur",
    name: "Zirakpur",
    tagline: "The highway corridor",
    desc: "High-rise societies and commercial frontage along Ambala–Chandigarh highway and Patiala road.",
    categories: ["Apartments", "Commercial", "Plots"],
  },
  {
    id: "new-chandigarh",
    name: "New Chandigarh",
    tagline: "The premium frontier",
    desc: "Eco-city, Omaxe and Medicity belts — premium plots and villas in the region's newest address.",
    categories: ["Plots", "Villas", "Apartments"],
  },
  {
    id: "kharar",
    name: "Kharar",
    tagline: "Value-driven momentum",
    desc: "Affordable plots and floors with growing connectivity via Kurali road and the Kharar flyover.",
    categories: ["Plots", "Builder Floors", "Apartments"],
  },
  {
    id: "derabassi",
    name: "Derabassi",
    tagline: "The industrial belt",
    desc: "Plots, land parcels and industrial-adjacent assets along the Ambala corridor.",
    categories: ["Plots", "Land", "Commercial"],
  },
];

export const PROCESS_STEPS = [
  {
    n: "01",
    title: "Submit your property details",
    desc: "Tell us about your property, location, size, and selling intent through a simple guided form.",
    icon: FileText,
  },
  {
    n: "02",
    title: "Our team reviews and audits it",
    desc: "We review the asset, assess documents, compare market benchmarks, and understand the property's positioning.",
    icon: FileSearch,
  },
  {
    n: "03",
    title: "We value the property manually",
    desc: "Local market intelligence, comparable assets, legal clarity, and on-ground understanding — not a software guess.",
    icon: Scale,
  },
  {
    n: "04",
    title: "You receive your valuation & next steps",
    desc: "A realistic value range plus the option to sell through Eazy Plots with guided support.",
    icon: BadgeCheck,
  },
];

export const VALUATION_INCLUDES = [
  { title: "Property detail review", icon: ClipboardCheck, desc: "A structured review of your property's category, size, position and profile." },
  { title: "Local market comparison", icon: MapPin, desc: "Benchmarking against active listings and demand in your exact micro-market." },
  { title: "Pricing benchmark analysis", icon: LineChart, desc: "A realistic asking-range built from comparable assets, not hearsay." },
  { title: "Basic document check", icon: FileSearch, desc: "A readiness snapshot of registry, ownership and loan status before you list." },
  { title: "Sale-readiness observation", icon: BadgeCheck, desc: "What may help — or hurt — buyer confidence and transaction speed." },
  { title: "Site visit if required", icon: Compass, desc: "For plots, kothis and commercial assets where positioning drives price." },
  { title: "Realistic pricing guidance", icon: Scale, desc: "A value range with quick-sale vs patient-sale expectations spelled out." },
  { title: "Selling strategy recommendation", icon: Handshake, desc: "Clear next steps if you choose to sell through Eazy Plots." },
];

export const WHY_CHOOSE = [
  { title: "Tricity-focused market understanding", desc: "We work only in Chandigarh, Panchkula, Mohali and the surrounding growth corridors — depth over breadth." },
  { title: "Human valuation, not online estimates", desc: "Every property is reviewed by our team. No instant calculators, no generic algorithms." },
  { title: "Valuation and sale, together", desc: "Once you know the value, we can carry the sale end-to-end — pricing, buyers, negotiation, paperwork." },
  { title: "Plots, residential and commercial", desc: "From a 100 sq yd plot in Kharar to an SCO in Sector 17 — one structured process for every asset." },
  { title: "Clear and structured process", desc: "You always know which stage your property is at, and what happens next." },
  { title: "Seller-first guidance", desc: "Advisory before transaction. We tell you what's realistic — even when it's not what you hoped." },
];

export const SELL_SERVICES = [
  { title: "Pricing strategy", icon: LineChart, desc: "A listing price built from your valuation — positioned to attract serious offers, not just enquiries." },
  { title: "Listing positioning", icon: Compass, desc: "How your property is described, framed and presented to the right buyer segment." },
  { title: "Buyer lead handling", icon: Users, desc: "We filter, qualify and manage buyer conversations so you only meet serious ones." },
  { title: "Property presentation", icon: Camera, desc: "Guidance on photos, condition and first impressions that move the price needle." },
  { title: "Negotiation assistance", icon: Handshake, desc: "Experienced support when offers arrive — anchored to your valuation range." },
  { title: "Transaction coordination", icon: FileText, desc: "Documentation, token, agreement and registry coordination through to close." },
];

export const SELL_PROCESS = [
  { title: "Property reviewed and valued", desc: "Everything starts from a realistic value range." },
  { title: "Sale readiness discussed", desc: "Documents, condition, timelines — resolved before going to market." },
  { title: "Pricing & positioning strategy", desc: "Where to price, who to target, and how to present." },
  { title: "Property marketed to buyers", desc: "Circulated to our buyer and investor network across Tricity." },
  { title: "Inquiries & site visits managed", desc: "We qualify buyers and coordinate visits around your schedule." },
  { title: "Offers & transaction support", desc: "Negotiation guidance and paperwork coordination through registry." },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: "Step 1",
    title: "Property Submission",
    desc: "The owner submits property details through the Eazy Plots platform — type, location, size, ownership and selling objective.",
  },
  {
    step: "Step 2",
    title: "Team Review",
    desc: "Our team reviews the asset category, location, size, ownership details, and selling objective to plan the right depth of review.",
  },
  {
    step: "Step 3",
    title: "Property Audit",
    desc: "We assess location quality, property type and use, local demand, property condition, and basic ownership and document readiness signals.",
  },
  {
    step: "Step 4",
    title: "Market Benchmarking",
    desc: "The property is compared against the relevant local market context — nearby comparables, active inventory, and demand in that micro-market.",
  },
  {
    step: "Step 5",
    title: "Site Visit — when required",
    desc: "For plots, independent homes, premium assets and commercial spaces, we may visit the property before pricing guidance.",
  },
  {
    step: "Step 6",
    title: "Valuation Guidance",
    desc: "You receive a realistic value range with recommendations on pricing, positioning, and next steps.",
  },
  {
    step: "Step 7",
    title: "Sell Support — optional",
    desc: "If you want to proceed, Eazy Plots supports the sale journey with structured, end-to-end assistance.",
  },
];

export const FAQS = [
  {
    cat: "Valuation",
    items: [
      { q: "How does Eazy Plots value a property?", a: "Every property goes through a structured, expert-led process: detail intake, team review, document readiness check, market benchmarking against comparable assets in your micro-market, a site visit where needed, and finally a realistic value range with recommendations. No software shortcuts." },
      { q: "Do you provide instant online valuation?", a: "No — deliberately. Instant calculators produce numbers without credibility. Our team manually reviews every submission, which is why our guidance reflects the actual Tricity market rather than a generic algorithm." },
      { q: "Will someone visit the property?", a: "For certain properties — especially plots, independent houses, luxury homes and commercial assets — our team may schedule a site visit or call for better valuation accuracy. Not every property needs one; we'll tell you if yours does." },
      { q: "Can you value plots as well as built properties?", a: "Yes. Plots are one of our strongest categories — we assess sector strength, corner advantage, road width, frontage, surrounding development and residential vs commercial potential." },
      { q: "Can you help with commercial property valuation?", a: "Yes. For SCOs, booths, offices and retail units we evaluate visibility, frontage, rental potential, occupancy and investor vs owner-user demand." },
      { q: "Do I need to upload documents to get started?", a: "No. Documents are optional at submission. If a readiness review would sharpen the valuation, our team will request specific documents after the initial review." },
    ],
  },
  {
    cat: "Selling",
    items: [
      { q: "Can I sell my property through Eazy Plots after valuation?", a: "Yes — that's exactly how the platform is designed. After valuation you can choose sell-assist support: pricing strategy, buyer handling, negotiation and transaction coordination through to registry." },
      { q: "Do you only work in Tricity?", a: "Phase 1 covers Chandigarh, Panchkula, Mohali, Zirakpur, Kharar, New Chandigarh, Derabassi and nearby growth corridors. Local depth is our advantage." },
      { q: "Can you help if I live outside Chandigarh?", a: "Absolutely. Outstation and NRI owners are one of our core segments — we act as your on-ground team for assessment, buyer visits and sale coordination." },
      { q: "Do you work with inherited or family-owned properties?", a: "Yes. We regularly help families who aren't sure what an asset is worth, whether to sell now, how to price it, or what paperwork is needed." },
      { q: "Can you help if the property is rented or occupied?", a: "Yes. We factor occupancy into both the valuation and the selling strategy, including whether the asset suits an investor buyer." },
    ],
  },
  {
    cat: "Process",
    items: [
      { q: "How long does the valuation process take?", a: "Straightforward properties are typically reviewed within a few working days. Complex assets — large plots, commercial units, special cases — may take longer, especially if a site visit is needed. We keep you informed at every stage." },
      { q: "Will I get a value range or a single number?", a: "A range. A single number implies false precision — a realistic range with quick-sale vs patient-sale context is far more useful for decision-making." },
      { q: "What if I only want valuation and don't want to sell right now?", a: "That's completely fine. Many owners use Eazy Plots purely for clarity. There's no obligation to list or sell through us." },
      { q: "What happens after I submit my property?", a: "Our team reviews your details, contacts you to confirm specifics, conducts the market review (and site visit if needed), then shares your valuation range with recommendations — usually with a call to walk you through it." },
      { q: "How do I speak with your team?", a: "Use the Book a Consultation option, or reach us directly via call or WhatsApp from the Contact page. We respond during business hours, 7 days a week." },
    ],
  },
];

export const VALUE_FACTORS = {
  plot: {
    label: "For Plots",
    factors: ["Location & sector strength", "Road width & access", "Corner advantage", "Surrounding development", "Commercial potential", "Shape & frontage"],
  },
  apartment: {
    label: "For Apartments",
    factors: ["Society / project quality", "Size and layout", "Age and condition", "Floor and parking", "Local demand", "Buyer profile fit"],
  },
  commercial: {
    label: "For Commercial",
    factors: ["Frontage & visibility", "Rental potential", "Occupancy status", "Location strength", "Investor demand", "Street commercial tone"],
  },
};

export const CITIES = [
  "Chandigarh",
  "Panchkula",
  "Mohali",
  "Zirakpur",
  "Kharar",
  "New Chandigarh",
  "Derabassi",
  "Other nearby",
];

export const PIPELINE_STAGES = [
  "New submission",
  "Contact attempted",
  "Details confirmed",
  "Documents requested",
  "Market review in progress",
  "Site visit required",
  "Site visit completed",
  "Valuation prepared",
  "Shared with owner",
  "Sell-assist discussion",
  "Selling support active",
  "Closed / on hold",
] as const;

export type PipelineStage = (typeof PIPELINE_STAGES)[number];

export const CONTACT = {
  phone: "+91 98765 43210",
  whatsapp: "919876543210",
  email: "hello@eazyplots.com",
  address: "SCO 12, Sector 17-C, Chandigarh 160017",
};
