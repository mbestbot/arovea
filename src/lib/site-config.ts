// ---------------------------------------------------------------------------
// SINGLE SOURCE OF TRUTH for business info shown across the site.
// Fields marked TODO were not provided in the client discovery questionnaire —
// replace them before launch.
// ---------------------------------------------------------------------------

export const siteConfig = {
  name: "Arovea Media Works",
  shortName: "Arovea",
  tagline: "We help brands drive growth through visual content",
  description:
    "Arovea Media Works is a creative media and production agency helping brands drive growth through impactful visual experiences, from content strategy and creative planning to video production, content creation, branding, and digital marketing.",
  founded: "2025",
  location: "Mangalore, Karnataka",
  serviceArea:
    "Based in Mangalore, delivering across India for brands, businesses and events nationwide.",

  // TODO: replace with real contact details
  phone: "+91 00000 00000",
  phoneHref: "tel:+910000000000",
  whatsappNumber: "910000000000", // digits only, country code first, no +
  email: "hello@aroveamediaworks.com",

  social: {
    instagram:
      "https://www.instagram.com/aroveamediaworks?igsh=MTh1bTNsdXN2NjZwYQ%3D%3D&utm_source=qr",
    linkedin: "https://www.linkedin.com/company/arovea-media-works/",
    youtube: "", // TODO: add if/when available
  },

  cta: {
    primary: "Get a Quote",
  },
} as const;

export const whatsappLink = (message?: string) => {
  const base = `https://wa.me/${siteConfig.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/clients", label: "Clients" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
] as const;

export type Service = {
  slug: string;
  name: string;
  description: string;
  featured: boolean;
  image?: string;
};

export const services: Service[] = [
  {
    slug: "corporate-shoots",
    name: "Corporate Shoots",
    description:
      "Polished corporate photography and video for leadership teams, offices, and internal & external communications.",
    featured: true,
    image: "/services/corporate-shoots.png",
  },
  {
    slug: "reels-social-content",
    name: "Reels & Social Media Content",
    description:
      "Scroll-stopping short-form video and social content built for reach, retention, and brand recall.",
    featured: true,
    image: "/services/reels-social-content.png",
  },
  {
    slug: "product-photography",
    name: "Product Photography",
    description:
      "Clean, considered product imagery for e-commerce, catalogues, campaigns, and social.",
    featured: true,
    image: "/services/product-photography.png",
  },
  {
    slug: "event-coverage",
    name: "Event Coverage",
    description:
      "Full photo and video coverage for corporate events, launches, and brand activations, captured cinematically.",
    featured: true,
    image: "/services/event-coverage.png",
  },
  {
    slug: "brand-shoots",
    name: "Brand Shoots",
    description:
      "Photography and film that define how a brand looks, feels, and is remembered.",
    featured: true,
    image: "/services/brand-shoots.png",
  },
  {
    slug: "social-media-management",
    name: "Social Media Management",
    description:
      "End-to-end content strategy, planning, and publishing across platforms.",
    featured: true,
    image: "/services/social-media-management.png",
  },
  {
    slug: "videography",
    name: "Videography",
    description:
      "Cinematic video production from concept through final edit.",
    featured: false,
  },
  {
    slug: "cinematic-films",
    name: "Cinematic Films",
    description:
      "Narrative-driven brand films that combine storytelling with production craft.",
    featured: false,
  },
  {
    slug: "advertising",
    name: "Advertising",
    description:
      "Campaign concepts and creative built to perform across digital and traditional media.",
    featured: false,
  },
  {
    slug: "graphic-design",
    name: "Graphic Design",
    description:
      "Visual design for brand identity, campaigns, and everyday marketing collateral.",
    featured: false,
  },
];

export type PortfolioCategory =
  | "Corporate Shoots"
  | "Product Photography"
  | "Event Coverage"
  | "Brand Films"
  | "Social Content";

export type PortfolioItem = {
  slug: string;
  title: string;
  client: string;
  category: PortfolioCategory;
  hue: number; // drives the placeholder gradient until real media is supplied
  image?: string; // path to portfolio image (e.g., /portfolio/coastal-brew-product.png)
  link?: string; // external link (e.g., Instagram URL)
};

export const portfolioCategories: PortfolioCategory[] = [
  "Corporate Shoots",
  "Product Photography",
  "Event Coverage",
  "Brand Films",
  "Social Content",
];

// Placeholder portfolio set — swap `hue`-based gradients for real photos/video
// in /public/portfolio and wire them in here. See README for instructions.
export const portfolioItems: PortfolioItem[] = [
  {
    slug: "harbourview-corporate",
    title: "Harbourview Leadership Offsite",
    client: "Harbourview Group",
    category: "Corporate Shoots",
    hue: 28,
  },
  {
    slug: "isuzu-scab-z",
    title: "Isuzu S-CAB Z Campaign",
    client: "Isuzu",
    category: "Social Content",
    hue: 200,
    image: "/portfolio/coastal-brew-product.png",
    link: "https://www.instagram.com/p/DU7bDd4jFWg/?igsi=MWltdzZ3OWNuMmp1aA==",
  },
  {
    slug: "shoolin-palace",
    title: "Shoolin Palace: Luxury Resort Reel",
    client: "Shoolin Palace",
    category: "Brand Films",
    hue: 340,
    image: "/portfolio/shoolin-palace.png",
    link: "https://www.instagram.com/p/DbAohDnAt5b/?igsi=MThheXJuY2F3em45NQ==",
  },
  {
    slug: "skin-clinic-mangalore",
    title: "The Skin Clinic: Laser Therapy Reel",
    client: "The Skin Clinic",
    category: "Brand Films",
    hue: 45,
    image: "/portfolio/temp-card-3.png",
    link: "https://www.instagram.com/reel/DXwb61rMTWw/?igsi=MTg5M255OXlkZ3hw",
  },
  {
    slug: "betta-restobar",
    title: "Betta Restobar: Food & Dining Reel",
    client: "Betta Restobar",
    category: "Social Content",
    hue: 160,
    image: "/portfolio/betta-restobar.png",
    link: "https://www.instagram.com/reel/DbIsj_JTjb5/?igsi=N3R1OHU4NzcwMTc1",
  },
  {
    slug: "rohan-corporation",
    title: "Rohan Corporation Brand Film",
    client: "Rohan Corporation",
    category: "Corporate Shoots",
    hue: 32,
  },
  {
    slug: "north-college-convocation",
    title: "North College Convocation",
    client: "North College",
    category: "Event Coverage",
    hue: 265,
  },
  {
    slug: "lumen-restaurant",
    title: "Lumen Restaurant Brand Shoot",
    client: "Lumen Restaurant & Bar",
    category: "Brand Films",
    hue: 15,
  },
  {
    slug: "orbit-studio-corporate",
    title: "Orbit Studio Team & Office",
    client: "Orbit Studio",
    category: "Corporate Shoots",
    hue: 210,
  },
];

export const featuredPortfolioSlugs = [
  "isuzu-scab-z",
  "shoolin-palace",
  "skin-clinic-mangalore",
  "betta-restobar",
  "rohan-corporation",
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

// TODO: replace with real client testimonials
export const testimonials: Testimonial[] = [
  {
    quote:
      "Arovea understood our brand from the first call. The final films were exactly the tone we were after: polished, but never generic.",
    name: "Client Name",
    role: "Marketing Lead, Brand Name",
  },
  {
    quote:
      "From concept to delivery, the whole process was smooth. Our product shoot turned around faster than we expected, and the quality spoke for itself.",
    name: "Client Name",
    role: "Founder, Brand Name",
  },
  {
    quote:
      "They covered our launch event without ever getting in the way, and the highlight reel they delivered is still what we use in every pitch.",
    name: "Client Name",
    role: "Events Manager, Brand Name",
  },
];

export const clientLogos: string[] = featuredPortfolioSlugs
  .map((slug) => portfolioItems.find((p) => p.slug === slug)?.client)
  .filter((name): name is string => Boolean(name));

export const stats = [
  { value: "2025", label: "Founded in Mangalore" },
  { value: "8+", label: "Brands worked with" },
  { value: "10+", label: "Services offered" },
  { value: "Pan-India", label: "Delivery footprint" },
];
