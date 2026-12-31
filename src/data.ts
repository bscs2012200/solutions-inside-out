export type ServiceCategory =
  | "Web Engineering"
  | "Software & Mobile"
  | "Design & UI/UX"
  | "SEO & Ads"
  | "Video & Media";

export type TrackId = "web" | "saas" | "brand" | "seo" | "content";
export type AddonId = "cms" | "motion" | "commerce" | "speed" | "rush";

export interface Service {
  id: string;
  number: string;
  title: string;
  category: ServiceCategory;
  summary: string;
  outcome: string;
  tools: string[];
  deliverables: string[];
  track: TrackId;
  addons: AddonId[];
}

export const services: Service[] = [
  {
    id: "uiux",
    number: "01",
    title: "UI/UX & Product Design",
    category: "Design & UI/UX",
    summary: "Research-led interfaces that make complex products feel obvious, credible and ready to convert.",
    outcome: "From scattered requirements to a testable, developer-ready product system.",
    tools: ["Figma", "Design systems", "Prototyping"],
    deliverables: ["UX flows & wireframes", "Responsive UI system", "Interactive prototype"],
    track: "brand",
    addons: ["motion"],
  },
  {
    id: "seo",
    number: "02",
    title: "SEO Growth Systems",
    category: "SEO & Ads",
    summary: "Technical, local and content SEO engineered around commercial intent—not vanity rankings.",
    outcome: "A measurable acquisition engine with clean reporting and compounding organic demand.",
    tools: ["Search Console", "GA4", "Screaming Frog"],
    deliverables: ["Technical audit & fixes", "Keyword opportunity map", "Content & reporting cadence"],
    track: "seo",
    addons: ["speed"],
  },
  {
    id: "web",
    number: "03",
    title: "High-Performance Web Engineering",
    category: "Web Engineering",
    summary: "Conversion-first websites with precise motion, robust CMS workflows and excellent Core Web Vitals.",
    outcome: "A fast, accessible digital flagship your team can publish without developer bottlenecks.",
    tools: ["Next.js 16", "React 19", "TypeScript"],
    deliverables: ["Responsive front-end", "CMS & analytics setup", "Technical SEO foundation"],
    track: "web",
    addons: ["cms", "motion", "speed"],
  },
  {
    id: "saas",
    number: "04",
    title: "Custom SaaS & Business Software",
    category: "Software & Mobile",
    summary: "Secure multi-role platforms, internal tools and customer portals built around real operations.",
    outcome: "One dependable source of truth replacing disconnected sheets and repetitive admin.",
    tools: ["Node.js", "PostgreSQL", "Cloud & DevSec"],
    deliverables: ["Product architecture", "Roles, APIs & dashboards", "Deployment & documentation"],
    track: "saas",
    addons: ["cms"],
  },
  {
    id: "ads",
    number: "05",
    title: "Performance Marketing & Ads",
    category: "SEO & Ads",
    summary: "Full-funnel Meta and Google campaigns connected to sharp landing pages and clean attribution.",
    outcome: "Creative, media spend and conversion decisions tied to one commercial scorecard.",
    tools: ["Meta Ads", "Google Ads", "GA4"],
    deliverables: ["Campaign architecture", "Creative testing matrix", "Weekly optimisation report"],
    track: "seo",
    addons: ["speed"],
  },
  {
    id: "mobile",
    number: "06",
    title: "iOS & Android Applications",
    category: "Software & Mobile",
    summary: "Focused cross-platform products with native-feeling interactions and maintainable releases.",
    outcome: "One shared codebase, two polished app-store experiences and a scalable API layer.",
    tools: ["React Native", "Expo", "Node.js"],
    deliverables: ["Mobile UX & UI", "App build & API integration", "Store release support"],
    track: "saas",
    addons: ["motion"],
  },
  {
    id: "video",
    number: "07",
    title: "Short-Form Video & Monetised Media",
    category: "Video & Media",
    summary: "Retention-led scripting, editing and publishing systems for Facebook, YouTube and vertical video.",
    outcome: "A repeatable content engine built to earn attention, subscribers and platform revenue.",
    tools: ["Premiere Pro", "After Effects", "YouTube Studio"],
    deliverables: ["Hooks & scripts", "Edit, sound & captions", "Publishing & iteration plan"],
    track: "content",
    addons: ["motion"],
  },
];

export const tracks = [
  { id: "web" as TrackId, name: "Web Development", price: 150000, timeline: "2–4 weeks", note: "Marketing sites, stores & web apps", code: "WEB" },
  { id: "saas" as TrackId, name: "Software & SaaS", price: 350000, timeline: "4–8 weeks", note: "Portals, dashboards & internal systems", code: "SaaS" },
  { id: "brand" as TrackId, name: "Branding & UI/UX", price: 100000, timeline: "1–3 weeks", note: "Identity, product design & prototypes", code: "DSN" },
  { id: "seo" as TrackId, name: "SEO & Digital Ads", price: 75000, timeline: "Monthly engagement", note: "Technical SEO, content & paid growth", code: "GRW" },
  { id: "content" as TrackId, name: "Content & Video", price: 110000, timeline: "Flexible production sprint", note: "Scripts, edits & channel operations", code: "MED" },
];

export const addons = [
  { id: "cms" as AddonId, name: "Custom CMS", price: 50000, short: "Structured editing, roles & publishing", code: "CMS" },
  { id: "motion" as AddonId, name: "3D & Micro-animations", price: 45000, short: "Signature interactions & motion polish", code: "3D" },
  { id: "commerce" as AddonId, name: "E-Commerce & Payments", price: 60000, short: "Catalogue, checkout & payment gateways", code: "PAY" },
  { id: "speed" as AddonId, name: "Pro SEO & Speed", price: 40000, short: "Schema, indexing & performance tuning", code: "SEO" },
  { id: "rush" as AddonId, name: "Express Rush Delivery", price: 75000, short: "Priority sprint with compressed reviews", code: "24/7" },
];

export interface Project {
  id: string;
  name: string;
  category: "Web Apps" | "SaaS Platforms";
  type: string;
  year: string;
  summary: string;
  challenge: string;
  solution: string;
  stack: string[];
  features: string[];
  metric: string;
  metricLabel: string;
  link?: string;
  availability: string;
  visual: "commerce" | "auto" | "erp" | "turf";
}

export const projects: Project[] = [
 {
  id: "khirad",
  name: "Khirad-O-Khaas",
  type: "WooCommerce Flagship Store",
  year: "2025",
  category: "Web Apps",
  visual: "live-preview",
  link: "https://khirad-o-khaas.com/",
  summary: "A warm, editorial commerce experience for a knowledge-led Pakistani herbal hair care brand, balancing botanical storytelling with a frictionless buying path.",
  metric: "D2C",
  metricLabel: "Commerce System",
  stack: ["WooCommerce", "WordPress", "Custom PHP", "GA4"]
},
  {
    id: "alex-studio",
    name: "Alex Studio",
    type: "Portfolio & Production",
    year: "2024",
    category: "Portfolio",
    visual: "live-preview",
    link: "https://alex-studio-teal.vercel.app/",
    summary: "Full-bleed editorial showcase and digital portfolio built for high-end photography, direction, and commercial production.",
    metric: "+280%",
    metricLabel: "Visual Engagement Rate",
    stack: ["Next.js", "React", "Tailwind CSS", "Framer Motion"]
  },
  {
    id: "solaris-gold",
    name: "Solaris Gold",
    type: "Clean Energy Architecture",
    year: "2024",
    category: "Operations",
    visual: "live-preview",
    link: "https://solaris-gold.vercel.app/",
    summary: "High-converting luxury clean energy platform featuring responsive hardware estimators and architectural solar showcases.",
    metric: "99.4%",
    metricLabel: "Lighthouse Performance",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"]
  },
  {
    id: "aurelia-roasters",
    name: "Aurelia Roasters",
    type: "D2C Specialty Commerce",
    year: "2024",
    category: "Commerce",
    visual: "live-preview",
    link: "https://aurelia-roasters-psi.vercel.app/",
    summary: "Fluid direct-to-consumer artisanal coffee ordering engine with bespoke roast profiling and recurring subscription checkout.",
    metric: "3.4x",
    metricLabel: "Checkout Velocity",
    stack: ["Next.js", "Stripe", "Headless Commerce", "React"]
  },
  {
    id: "vanguard-archive",
    name: "Vanguard Archive",
    type: "Curated Apparel & Editorial",
    year: "2024",
    category: "Web App",
    visual: "live-preview",
    link: "https://vanguard-archive-ten.vercel.app/",
    summary: "Precision editorial catalog with sub-second dynamic search filtering, high-density lookbooks, and rich artifact documentation.",
    metric: "< 110ms",
    metricLabel: "Edge Query Latency",
    stack: ["TypeScript", "Next.js", "Dynamic Filters", "Tailwind CSS"]
  },
];

export const reels = [
  {
    id: "hook",
    index: "01",
    title: "The first two seconds earn the next twenty.",
    label: "Hook Lab / Founder-led content",
    description: "A repeatable opening system: pattern interrupt, specific promise and immediate visual proof. Built for founder stories and service explainers.",
    stats: ["0–2s hook", "9:16 native", "Caption-safe"],
    video: "https://videos.pexels.com/video-files/7677020/7677020-hd_1080_1920_25fps.mp4",
    poster: "https://images.pexels.com/videos/7677020/adult-architecture-art-business-7677020.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=630",
    credit: "Footage: Ivan S / Pexels",
    creditUrl: "https://www.pexels.com/video/woman-preparing-to-record-a-video-7677020/",
  },
  {
    id: "retention",
    index: "02",
    title: "Every cut should answer: why keep watching?",
    label: "Retention Edit / Campaign creative",
    description: "Kinetic type, visual resets, sound cues and deliberate pacing turn raw footage into a clear, high-retention brand narrative.",
    stats: ["Dynamic captions", "Sound design", "A/B cutdowns"],
    video: "https://videos.pexels.com/video-files/6950957/6950957-uhd_2160_3840_25fps.mp4",
    poster: "https://images.pexels.com/videos/6950957/cyberpunk-neon-neon-art-neon-lights-6950957.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=630",
    credit: "Footage: Alena Darmel / Pexels",
    creditUrl: "https://www.pexels.com/video/cyberpunk-photoshoot-of-man-and-woman-6950957/",
  },
  {
    id: "monetise",
    index: "03",
    title: "Publish. Learn. Build the next winner.",
    label: "Channel Engine / Facebook + YouTube",
    description: "Packaging, publishing and retention reviews close the loop—so each batch informs the next instead of disappearing into a content calendar.",
    stats: ["Weekly batches", "Retention review", "Revenue tracking"],
    video: "https://videos.pexels.com/video-files/41315783/17708971_1080_1920_30fps.mp4",
    poster: "https://images.pexels.com/videos/41315783/baking-preparation-behind-the-scenes-bts-camera-operator-41315783.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=630",
    credit: "Footage: Vinay Mayekar / Pexels",
    creditUrl: "https://www.pexels.com/video/female-chef-filming-cooking-tutorial-in-studio-41315783/",
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Discover the actual problem",
    duration: "Days 1–3",
    summary: "We align on users, commercial goals, constraints and the shortest route to a useful release.",
    deliverables: ["Stakeholder strategy call", "Scope & success metrics", "Sitemap or product architecture", "Fixed milestone plan"],
  },
  {
    number: "02",
    title: "Design the complete journey",
    duration: "Week 1",
    summary: "Figma prototypes turn assumptions into something your team can see, test and approve before engineering.",
    deliverables: ["UX flows & low-fi wires", "Responsive high-fi UI", "Motion & interaction notes", "Clickable approval prototype"],
  },
  {
    number: "03",
    title: "Engineer for speed and scale",
    duration: "Weeks 2–6",
    summary: "Clean components, secure APIs and visible weekly builds keep quality high and surprises low.",
    deliverables: ["Production front-end", "CMS, APIs & integrations", "Analytics & SEO foundation", "Weekly staging releases"],
  },
  {
    number: "04",
    title: "Prove it, launch it, support it",
    duration: "Launch + 30 days",
    summary: "We test real devices and real journeys, then stay close after release to resolve issues and transfer knowledge.",
    deliverables: ["Functional & responsive QA", "Performance accessibility pass", "Deployment & team handover", "30-day post-launch support"],
  },
];

export const testimonials = [
  {
    quote: "The team translated a complicated catalogue into a store our customers could actually navigate. Decisions were clear, communication was direct and every release felt considered.",
    name: "Ecommerce Leadership",
    company: "Khirad-O-Khaas",
    service: "WooCommerce / UI/UX",
  },
  {
    quote: "We needed more than a good-looking portal. Solutions Inside Out connected the service journey, local discovery and enquiries into one system that our team can keep improving.",
    name: "Operations Team",
    company: "Autopro.pk",
    service: "Web Engineering / SEO",
  },
  {
    quote: "The booking logic finally feels simple for players. Court, date and pricing are clear on mobile, and reservations move straight into a workflow our venue staff already use.",
    name: "Venue Management",
    company: "Urban Turf",
    service: "Booking Platform",
  },
];

export const faqs = [
  {
    question: "How much does a typical project cost?",
    answer: "Focused websites begin around Rs 150,000, product design around Rs 100,000 and custom software around Rs 350,000. Final pricing depends on user journeys, integrations, content readiness and approval speed. Use the estimator for a transparent starting range; after a discovery call, you receive an itemised scope rather than a vague lump sum.",
  },
  {
    question: "Will my project really take only 2–8 weeks?",
    answer: "Most design and marketing-site sprints take 1–4 weeks. Custom SaaS and mobile products commonly take 4–8+ weeks, delivered in usable milestones. The timeline starts once scope, content responsibilities and the first payment are confirmed. Complex integrations or delayed feedback can extend it, and we flag those risks before work begins.",
  },
  {
    question: "Can we work together if we are outside Karachi or Pakistan?",
    answer: "Yes. The studio is based in Karachi and collaborates remotely with local and international teams. We agree on a shared communication channel, weekly demo rhythm and overlapping review window. Figma, staging links and written decisions keep the project clear across time zones.",
  },
  {
    question: "What does the 30-day post-launch support include?",
    answer: "It covers defects in the agreed scope, deployment-related issues, small content corrections and handover questions for 30 days after production launch. New features, major design changes and third-party platform fees are estimated separately. Ongoing maintenance and growth retainers are available when you need a longer-term product partner.",
  },
  {
    question: "Can you audit or redesign our existing website instead of rebuilding?",
    answer: "Absolutely. Every new engagement can begin with a free preliminary code and experience audit. We review speed, mobile usability, analytics, search foundations, accessibility and conversion friction, then recommend targeted fixes, a phased redesign or a rebuild only where the underlying system genuinely limits your goals.",
  },
];

export const technologies = [
  "Next.js 16",
  "React 19",
  "TypeScript",
  "Tailwind CSS v4",
  "Framer Motion",
  "Node.js",
  "GSAP",
  "PostgreSQL",
  "React Native",
  "SEO & Analytics",
  "UI/UX Design",
  "Cloud & DevSec",
];
