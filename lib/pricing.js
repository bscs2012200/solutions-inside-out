// ============================================================
//  PRICING — edit all prices here (Pakistani Rupees, PKR)
// ============================================================
// Single source of truth for the cost calculator, the contact
// modal budget ranges, and every formatted price on the site.
// Change a number here and it updates everywhere.
// Prices are "starting from" estimates, not fixed quotes.

export const serviceOptions = [
  {
    id: "web-dev",
    name: "Web Development",
    basePrice: 150000, // Rs 150,000
    time: "2-4 Weeks",
    desc: "Custom Next.js website with high-performance UI & SEO",
  },
  {
    id: "software",
    name: "Software & SaaS",
    basePrice: 350000, // Rs 350,000
    time: "4-8 Weeks",
    desc: "Full-stack scalable web app or enterprise platform",
  },
  {
    id: "branding",
    name: "Branding & UI/UX",
    basePrice: 100000, // Rs 100,000
    time: "1-3 Weeks",
    desc: "Visual identity, design system & Figma prototypes",
  },
  {
    id: "marketing",
    name: "SEO & Digital Ads",
    basePrice: 75000, // Rs 75,000 / month
    time: "Monthly Growth",
    desc: "Full-funnel campaign, organic growth & audit",
  },
  {
    id: "content",
    name: "Content & Video",
    basePrice: 110000, // Rs 110,000
    time: "Flexible Pack",
    desc: "High-retention Reels, YouTube edits & management",
  },
];

export const scopeAddons = [
  { id: "cms", name: "Custom CMS & Admin Panel", price: 50000 },
  { id: "animations", name: "3D & Advanced Micro-animations", price: 45000 },
  { id: "payments", name: "E-Commerce & Payment Gateway", price: 60000 },
  { id: "seo-boost", name: "Pro SEO & Speed Optimization", price: 40000 },
  { id: "priority", name: "Express Rush Delivery (2x Speed)", price: 75000 },
];

// Budget choices in the contact modal, aligned to calculator tiers.
export const budgetRanges = [
  "Rs 50,000 - 150,000",
  "Rs 150,000 - 350,000",
  "Rs 350,000 - 750,000",
  "Rs 750,000+",
];

export const defaultBudget = budgetRanges[1];

const pkrFormatter = new Intl.NumberFormat("en-PK", {
  maximumFractionDigits: 0,
});

// 150000 -> "Rs 150,000"
export function formatPKR(amount) {
  return `Rs ${pkrFormatter.format(amount)}`;
}
