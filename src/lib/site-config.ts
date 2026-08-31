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

  phone: "+91 83104 34081",
  phoneHref: "tel:+918310434081",
  whatsappNumber: "918310434081", // digits only, country code first, no +
  email: "info@aroveamediaworks.in",
  address:
    "#511, 3rd Floor, Kunil Complex, Bendoorwell, Kankanady, Mangaluru-575002",
  mapsUrl: "https://share.google/yqCr8FCSQrIsOXZlt",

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
  | "Event Coverage";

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
];

// Placeholder portfolio set — swap `hue`-based gradients for real photos/video
// in /public/portfolio and wire them in here. See README for instructions.
export const portfolioItems: PortfolioItem[] = [
  {
    slug: "isuzu-scab-z",
    title: "Isuzu S-CAB Z Campaign",
    client: "Rainland Isuzu",
    category: "Corporate Shoots",
    hue: 200,
    image: "/portfolio/coastal-brew-product.png",
    link: "https://www.instagram.com/p/DU7bDd4jFWg/?igsi=MWltdzZ3OWNuMmp1aA==",
  },
  {
    slug: "shoolin-palace",
    title: "Shoolin Palace: Luxury Resort Reel",
    client: "The Shoolin Palace",
    category: "Corporate Shoots",
    hue: 340,
    image: "/portfolio/shoolin-palace.png",
    link: "https://www.instagram.com/p/DbAohDnAt5b/?igsi=MThheXJuY2F3em45NQ==",
  },
  {
    slug: "skin-clinic-mangalore",
    title: "The Skin Clinic: Visit Experience",
    client: "The Skin Clinic",
    category: "Corporate Shoots",
    hue: 45,
    image: "/portfolio/skin-clinic-experience.jpg",
    link: "https://www.instagram.com/p/Dci2rl9CfjC/?igsi=MXBtNTVvdDhsMTk0dA==",
  },
  {
    slug: "betta-restobar",
    title: "Betta Restobar: Food & Dining Reel",
    client: "Betta Restobar",
    category: "Corporate Shoots",
    hue: 160,
    image: "/portfolio/betta-restobar.png",
    link: "https://www.instagram.com/reel/DbIsj_JTjb5/?igsi=N3R1OHU4NzcwMTc1",
  },
  {
    slug: "bharath-beverages-kadak-pyali",
    title: "Kadak Pyali Dakshin Tea",
    client: "Bharath Beverages",
    category: "Product Photography",
    hue: 30,
    image: "/portfolio/bharath-beverages-kadak-pyali.jpg",
    link: "https://www.instagram.com/p/Db8L4AtRWWt/?igsi=MWdjdzAycGFjdHpobA==",
  },
  {
    slug: "bharath-beverages-adrak",
    title: "Kadak Pyali Adrak Tea",
    client: "Bharath Beverages",
    category: "Product Photography",
    hue: 42,
    image: "/portfolio/bharath-beverages-adrak.jpg",
    link: "https://www.instagram.com/p/DZunBjVsYQo/?igsi=MXM5ZGJ0Yzd5NmVtbw==",
  },
  {
    slug: "skin-clinic-botox-reel",
    title: "The Skin Clinic: Botox Reel",
    client: "The Skin Clinic",
    category: "Product Photography",
    hue: 165,
    image: "/portfolio/skin-clinic-botox-reel.jpg",
    link: "https://www.instagram.com/reel/DcV9GqVpO40/?igsi=cmZvMzFhdDlmcHVu",
  },
  {
    slug: "bharath-beverages-chai-pe-charcha",
    title: "Bharath Beverages: Chai Pe Charcha",
    client: "Bharath Beverages",
    category: "Product Photography",
    hue: 24,
    image: "/portfolio/bharath-beverages-chai-pe-charcha.jpg",
    link: "https://www.instagram.com/p/DcQ4QGUxGwu/?igsi=MTlwcWVxYTVreDA0Zw==",
  },
  {
    slug: "arovea-events-malibu",
    title: "Malibu: Goan Themed Night",
    client: "Arovea Events",
    category: "Event Coverage",
    hue: 205,
    image: "/portfolio/arovea-events-malibu.jpg",
    link: "https://www.instagram.com/reel/DZxpy9wBoOS/?igsi=NDh3cXg1ZmtmMnNz",
  },
  {
    slug: "arovea-events-ex-ki-shaadi-aftermovie",
    title: "Ex Ki Shaadi: Aftermovie",
    client: "Arovea Events",
    category: "Event Coverage",
    hue: 258,
    image: "/portfolio/arovea-events-ex-ki-shaadi-aftermovie.jpg",
    link: "https://www.instagram.com/reel/DWOiFeNvo2W/?igsi=MWJjbjBjNWNrMjltMw==",
  },
  {
    slug: "arovea-events-ex-ki-shaadi",
    title: "Ex Ki Shaadi: Event Promo",
    client: "Arovea Events",
    category: "Event Coverage",
    hue: 18,
    image: "/portfolio/arovea-events-ex-ki-shaadi.jpg",
    link: "https://www.instagram.com/reel/DV21dYqEeZt/?igsi=anV5dm93Nzh1dzBu",
  },
];

export const featuredPortfolioSlugs = [
  "isuzu-scab-z",
  "shoolin-palace",
  "skin-clinic-mangalore",
  "betta-restobar",
];

export const clientLogos: string[] = [
  "Rainland Isuzu",
  "The Shoolin Palace",
  "The Skin Clinic",
  "Betta Restobar",
  "Rohan Corporation",
  "The National Group",
  "Hiypr",
  "Bharath Beverages",
  "Atomm Fitness",
  "Dsign Edge",
];

export const stats = [
  { value: "2025", label: "Founded in Mangalore" },
  { value: "40+", label: "Brands worked with" },
  { value: "319+", label: "Projects delivered" },
  { value: "Pan-India", label: "Delivery footprint" },
];
