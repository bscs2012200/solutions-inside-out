"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import ContactModal from "@/components/ui/ContactModal";
import ContentCarousel from "@/components/ui/ContentCarousel";
import TechStackMarquee from "@/components/ui/TechStackMarquee";
import ProjectEstimator from "@/components/ui/ProjectEstimator";
import ContactForm from "@/components/ui/ContactForm";
import Image from "next/image";

import {
  ArrowRight,
  Sparkles,
  Code2,
  Rocket,
  ShieldCheck,
  Star,
  Mail,
  Zap,
  TrendingUp,
  Users,
  Clock,
  ExternalLink,
  Palette,
  Search,
  Globe,
  Monitor,
  Megaphone,
  Smartphone,
  Layers,
  CheckCircle2,
  ChevronDown,
  Film,
  Play,
  Video,
  Calculator,
  Check,
  PhoneCall,
  Layout,
  Award,
} from "lucide-react";

import {
  motion,
  useInView,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";

import Lenis from "lenis";

/* ─────────────────────────────────────────
   DATA & CONFIGS
───────────────────────────────────────── */

const headlineVariants = [
  "High-Converting Websites",
  "Scalable SaaS Platforms",
  "Viral Video Content",
  "Strategic Brand Systems",
  "Data-Driven Growth",
];

const servicesData = [
  {
    id: "design",
    category: "design",
    icon: Palette,
    title: "Graphic & UI/UX Design",
    text: "Stunning visual identities, Figma design systems, and creative collateral that captivate audiences and elevate brand prestige.",
    number: "01",
    accent: "#f43f5e",
    gradient: "from-rose-500 to-pink-600",
    techs: ["Figma", "Illustrator", "Design Systems", "Prototyping"],
    deliverables: ["Visual Identity Package", "Figma UI Library", "Brand Guidelines"],
  },
  {
    id: "seo",
    category: "marketing",
    icon: Search,
    title: "SEO & Growth Engine",
    text: "Data-driven organic search strategies, technical audits, and performance optimization that deliver long-term market dominance.",
    number: "02",
    accent: "#8b5cf6",
    gradient: "from-violet-500 to-purple-600",
    techs: ["Technical SEO", "Ahrefs", "Google Analytics 4", "PageSpeed Pro"],
    deliverables: ["Keyword Architecture", "On-Page & Off-Page Audit", "Monthly Growth Reports"],
  },
  {
    id: "web",
    category: "web",
    icon: Globe,
    title: "Web Engineering",
    text: "Ultra-fast, responsive web experiences built with Next.js 16, React 19, and Tailwind CSS engineered for high conversion rates.",
    number: "03",
    accent: "#06b6d4",
    gradient: "from-cyan-500 to-teal-500",
    techs: ["Next.js 16", "React 19", "Tailwind CSS", "Framer Motion"],
    deliverables: ["Full-Stack Website", "CMS Integration", "Sub-Second Load Times"],
  },
  {
    id: "software",
    category: "software",
    icon: Monitor,
    title: "Custom Software & SaaS",
    text: "Scalable web applications, internal enterprise tools, and automated workflows engineered for reliability and long-term expansion.",
    number: "04",
    accent: "#f59e0b",
    gradient: "from-amber-500 to-orange-500",
    techs: ["Node.js", "Python", "PostgreSQL", "REST & GraphQL"],
    deliverables: ["Production SaaS Code", "Database Architecture", "Admin Dashboard"],
  },
  {
    id: "marketing",
    category: "marketing",
    icon: Megaphone,
    title: "Performance Marketing",
    text: "Full-funnel marketing campaigns combining targeted Meta & Google Ads, conversion rate optimization, and transparent ROI metrics.",
    number: "05",
    accent: "#10b981",
    gradient: "from-emerald-500 to-green-500",
    techs: ["Meta Ads", "Google Ads", "Conversion Rate Opt", "Funnel Analytics"],
    deliverables: ["Ad Creatives", "Targeting Setup", "Weekly Campaign Reports"],
  },
  {
    id: "mobile",
    category: "software",
    icon: Smartphone,
    title: "Mobile App Development",
    text: "Native and cross-platform mobile apps for iOS & Android featuring fluid gestures, offline support, and intuitive user flows.",
    number: "06",
    accent: "#3b82f6",
    gradient: "from-blue-500 to-indigo-500",
    techs: ["React Native", "Flutter", "iOS & Android", "Push API"],
    deliverables: ["iOS & Android Build", "App Store Publishing", "Push Notification Setup"],
  },
  {
    id: "content",
    category: "content",
    icon: Film,
    title: "Content & Video Production",
    text: "Full video editing, viral short-form Reels, YouTube management, and media content strategies for 10+ monetized Facebook channels.",
    number: "07",
    accent: "#ef4444",
    gradient: "from-red-500 to-rose-600",
    techs: ["Premiere Pro", "After Effects", "Reels & Shorts", "Channel Strategy"],
    deliverables: ["Viral Video Edits", "Scriptwriting & Storyboards", "Channel Monetization"],
  },
];

const portfolioItems = [
  {
    title: "Khirad-O-Khaas",
    category: "web",
    tag: "E-Commerce Store & Custom Theme",
    desc: "A herbal hair-care WooCommerce store with a fully custom-coded WordPress theme — animated botanical hero, Instagram review testimonial carousel, and a cash-on-delivery checkout built for the Pakistani market.",
    impact: "Zero paid plugins — fully custom-coded",
    accent: "#0F3D24",
    link: "https://www.khirad-o-khaas.com",
    image: "/assets/khirad-o-khaas.webp",
    imageAlt: "Khirad-O-Khaas herbal hair-care store homepage",
    techs: ["WordPress", "WooCommerce", "Custom Theme", "PHP/CSS/JS"],
  },
  {
    title: "Autopro.pk",
    category: "web",
    tag: "Automotive Marketplace & Web Platform",
    desc: "A high-performance automotive portal designed for seamless vehicle discovery, user engagement, and instant lead capture.",
    impact: "+180% User Retention",
    accent: "#dc2626",
    link: "https://autopro.pk/",
    image: "/assets/autopro.webp",
    imageAlt: "Autopro.pk automotive marketplace preview",
    techs: ["Next.js", "Tailwind CSS", "SEO Suite", "Node.js"],
  },
  {
    title: "BizFlow ERP",
    category: "saas",
    tag: "Enterprise SaaS & Workflow System",
    desc: "Comprehensive SaaS management system organizing business inventory, multi-tier permissions, and real-time financial reporting.",
    impact: "10x Operational Speed",
    accent: "#9333ea",
    link: "https://bizflowerp.com/",
    image: "/assets/bizflow-erp.webp",
    imageAlt: "BizFlow ERP SaaS platform preview",
    techs: ["React", "Custom API", "PostgreSQL", "Cloud Infra"],
  },
  {
    title: "Urban Turf",
    category: "web",
    tag: "Sports Venue Booking & App Platform",
    desc: "Interactive turf booking system with live slot reservations, automated notifications, and digital payment gateway integration.",
    impact: "99.9% Uptime",
    accent: "#ea580c",
    link: "https://urbanturf.pk/",
    image: "/assets/urban-turf.webp",
    imageAlt: "Urban Turf booking platform preview",
    techs: ["Full Stack", "Payment API", "Mobile Responsive", "Analytics"],
  },
];

const processSteps = [
  {
    number: "01",
    title: "Discovery & Blueprint",
    text: "We analyze your business architecture, market positioning, and tech requirements to build a bulletproof project roadmap.",
    deliverables: ["Technical Specification", "Architecture Diagram", "Project Milestones"],
  },
  {
    number: "02",
    title: "Strategy & UI/UX Design",
    text: "Our design team crafts high-fidelity Figma wireframes, interactive prototypes, and modern visual branding.",
    deliverables: ["Figma Prototypes", "Design System Tokens", "User Flow Maps"],
  },
  {
    number: "03",
    title: "High-Performance Build",
    text: "Clean, maintainable, modular development using Next.js 16, React 19, and cloud-native infrastructure built for scale.",
    deliverables: ["Production Repository", "Sub-second Page Speeds", "API Integration"],
  },
  {
    number: "04",
    title: "Audit, Launch & Scale",
    text: "Rigorous quality assurance, security auditing, and post-launch analytics tracking to ensure continuous growth.",
    deliverables: ["QA Audit Report", "30-Day Launch Support", "Analytics Setup"],
  },
];

// ─────────────────────────────────────────
//  TESTIMONIALS — edit here.
//  Replace each entry with the client's REAL name, role/company and
//  exact words once you have their permission. `tag` = project/service,
//  `initial` = avatar letter (swap for a photo later if you add one).
//  Do not publish invented names or metrics — credibility is the point.
// ─────────────────────────────────────────
const testimonialsData = [
  {
    name: "Khirad-O-Khaas",
    role: "Herbal Hair-Care Store Owner",
    initial: "K",
    tag: "WooCommerce Store",
    // PLACEHOLDER WORDING — confirm/replace with the client's real words.
    text: "Our store was built exactly the way we wanted — a custom design with our Instagram customer reviews right on the homepage, and cash-on-delivery ordering that just works for our customers.",
    rating: 5,
  },
  {
    name: "Automotive Marketplace Client",
    role: "Autopro.pk",
    initial: "A",
    tag: "Web Platform",
    // PLACEHOLDER — replace with a real quote from this client.
    text: "A fast, clean platform that makes it easy for buyers to discover vehicles and for our team to capture and follow up on leads.",
    rating: 5,
  },
  {
    name: "Sports Venue Client",
    role: "Urban Turf, Karachi",
    initial: "U",
    tag: "Booking Platform",
    // PLACEHOLDER — replace with a real quote from this client.
    text: "Court bookings, slot pricing and customer notifications now run through one system instead of phone calls and spreadsheets.",
    rating: 5,
  },
];

const statsData = [
  { value: "50+", label: "Projects Completed", desc: "Delivered across web, app, and brand systems" },
  { value: "99.8%", label: "Client Satisfaction", desc: "Based on post-launch performance audits" },
  { value: "Rs 14 Crore+", label: "Client Growth", desc: "Revenue generated for partner brands" },
  { value: "10+", label: "Monetized Channels", desc: "Active video & media production assets" },
];

export default function HomePage() {
  const [contactOpen, setContactOpen] = useState(false);
  const [prefilledData, setPrefilledData] = useState(null);
  const [headlineIndex, setHeadlineIndex] = useState(0);

  const [activeServiceTab, setActiveServiceTab] = useState("all");
  const [activePortfolioTab, setActivePortfolioTab] = useState("all");
  const [activeProcessStep, setActiveProcessStep] = useState(0);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  // Headline rotating switcher loop
  useEffect(() => {
    const interval = setInterval(() => {
      setHeadlineIndex((prev) => (prev + 1) % headlineVariants.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  const handleOpenContact = (data = null) => {
    setPrefilledData(data);
    setContactOpen(true);
  };

  const filteredServices = servicesData.filter((item) =>
    activeServiceTab === "all" ? true : item.category === activeServiceTab
  );

  const filteredPortfolio = portfolioItems.filter((item) =>
    activePortfolioTab === "all" ? true : item.category === activePortfolioTab
  );

  return (
    <div className="relative min-h-screen bg-[#050505] text-white selection:bg-red-600 selection:text-white overflow-x-hidden">
      {/* Contact Modal Component */}
      <ContactModal
        open={contactOpen}
        setOpen={setContactOpen}
        prefilledData={prefilledData}
      />

      {/* ─────────────────────────────────────────
         HERO SECTION
      ───────────────────────────────────────── */}
      <section
        id="home"
        className="relative flex min-h-[92vh] flex-col items-center justify-center pt-28 pb-16 px-4 md:px-8"
      >
        {/* Background Grid & Aurora Gradient */}
        <div className="pointer-events-none absolute inset-0 hero-grid opacity-70" />
        <div className="pointer-events-none absolute top-1/4 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-red-600/20 via-rose-500/10 to-transparent blur-[140px]" />

        <div className="relative z-10 mx-auto max-w-5xl text-center">
          {/* Top Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-1.5 text-xs font-semibold text-red-400 shadow-[0_0_20px_rgba(220,38,38,0.15)]"
          >
            <Sparkles size={14} />
            <span>Futuristic Digital Agency & Software Studio</span>
          </motion.div>

          {/* Main Animated Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl leading-[1.1]"
          >
            We Architect & Build <br className="hidden sm:inline" />
            <span className="relative inline-block min-w-[280px] sm:min-w-[480px] text-left">
              <AnimatePresence mode="wait">
                <motion.span
                  key={headlineIndex}
                  initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -20, filter: "blur(8px)" }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block bg-gradient-to-r from-red-500 via-rose-400 to-amber-400 bg-clip-text text-transparent"
                >
                  {headlineVariants[headlineIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mx-auto mt-6 max-w-2xl text-base text-white/65 sm:text-lg leading-relaxed"
          >
            Solutions Inside Out combines high-performance web engineering, custom SaaS solutions, 
            data-driven SEO, and viral video creation to turn digital visions into market leaders.
          </motion.p>

          {/* Hero Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <button
              onClick={() => handleOpenContact()}
              className="group flex items-center gap-3 rounded-full bg-gradient-to-r from-red-600 via-rose-600 to-red-500 px-8 py-4 text-sm font-bold text-white shadow-[0_0_35px_rgba(220,38,38,0.4)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_50px_rgba(220,38,38,0.6)] active:scale-95"
            >
              <span>Start Your Project</span>
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </button>

            <a
              href="#estimator"
              className="flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-7 py-4 text-sm font-semibold text-white/90 backdrop-blur-xl transition-all duration-300 hover:border-white/30 hover:bg-white/[0.08] hover:text-white"
            >
              <Calculator size={16} className="text-red-400" />
              <span>Project Cost Calculator</span>
            </a>
          </motion.div>

          {/* Metrics Showcase Bar */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55 }}
            className="mt-16 grid grid-cols-2 gap-4 rounded-3xl border border-white/10 bg-white/[0.02] p-6 backdrop-blur-xl sm:grid-cols-4 lg:gap-8"
          >
            {statsData.map((stat, idx) => (
              <div
                key={idx}
                className="group relative flex flex-col items-center justify-center p-3 text-center transition-all duration-300 hover:scale-105"
              >
                <p className="text-3xl font-extrabold text-white sm:text-4xl">
                  <span className="bg-gradient-to-r from-white via-white to-red-400 bg-clip-text text-transparent">
                    {stat.value}
                  </span>
                </p>
                <p className="mt-1 text-xs font-bold text-white/80">{stat.label}</p>
                <p className="mt-0.5 text-[11px] text-white/40 hidden sm:block">
                  {stat.desc}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─────────────────────────────────────────
         TECH STACK MARQUEE
      ───────────────────────────────────────── */}
      <TechStackMarquee />

      {/* ─────────────────────────────────────────
         SERVICES SECTION
      ───────────────────────────────────────── */}
      <section id="services" className="relative px-4 py-28 md:px-8 md:py-36">
        <div className="mx-auto max-w-7xl">
          {/* Header */}
          <div className="flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-3.5 py-1 text-xs font-semibold text-red-400">
              <Zap size={14} /> Full-Spectrum Digital Capabilities
            </div>
            <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-5xl">
              Solutions Engineered For Impact
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-white/60 sm:text-base">
              From web engineering and enterprise SaaS platforms to viral media and brand identity design.
            </p>

            {/* Category Filter Tabs */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.02] p-1.5 backdrop-blur-md">
              {[
                { id: "all", label: "All Services" },
                { id: "web", label: "Web Engineering" },
                { id: "software", label: "Software & Mobile" },
                { id: "design", label: "Design & UI/UX" },
                { id: "marketing", label: "SEO & Ads" },
                { id: "content", label: "Video & Media" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveServiceTab(tab.id)}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-300 ${
                    activeServiceTab === tab.id
                      ? "bg-red-600 text-white shadow-lg shadow-red-600/30"
                      : "text-white/60 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Service Cards Grid */}
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredServices.map((srv, idx) => {
                const Icon = srv.icon;
                return (
                  <motion.div
                    key={srv.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className="service-card group relative flex flex-col justify-between rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-black/60 p-7 backdrop-blur-xl transition-all duration-500 hover:border-red-500/40 hover:shadow-[0_0_50px_rgba(220,38,38,0.12)]"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div
                          className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 text-white transition-transform duration-300 group-hover:scale-110"
                          style={{ color: srv.accent }}
                        >
                          <Icon size={24} />
                        </div>
                        <span className="font-mono text-xl font-bold text-white/20 group-hover:text-red-500/40 transition-colors">
                          {srv.number}
                        </span>
                      </div>

                      <h3 className="mt-6 text-xl font-bold text-white group-hover:text-red-400 transition-colors">
                        {srv.title}
                      </h3>
                      <p className="mt-3 text-xs leading-relaxed text-white/60">
                        {srv.text}
                      </p>

                      {/* Tech stack pills */}
                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {srv.techs.map((t, i) => (
                          <span
                            key={i}
                            className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[10px] font-mono text-white/70"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      {/* Key Deliverables list */}
                      <div className="mt-5 border-t border-white/10 pt-4 space-y-1.5">
                        {srv.deliverables.map((d, i) => (
                          <div key={i} className="flex items-center gap-2 text-[11px] text-white/70">
                            <CheckCircle2 size={12} className="text-emerald-400 shrink-0" />
                            <span>{d}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => handleOpenContact({ service: srv.title })}
                      className="mt-8 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-4 py-2.5 text-xs font-semibold text-white transition-all duration-300 group-hover:border-red-500/40 group-hover:bg-red-500/10 group-hover:text-red-400"
                    >
                      <span>Request Proposal</span>
                      <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                    </button>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────
         PROJECT COST ESTIMATOR SECTION
      ───────────────────────────────────────── */}
      <section id="estimator" className="relative px-4 py-20 md:px-8">
        <ProjectEstimator onOpenContact={handleOpenContact} />
      </section>

      {/* ─────────────────────────────────────────
         CONTENT CREATION & VIDEO SHOWCASE
      ───────────────────────────────────────── */}
      <section id="content" className="relative px-4 py-28 md:px-8 md:py-36">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-3.5 py-1 text-xs font-semibold text-rose-400">
              <Film size={14} /> High-Engagement Media Studio
            </div>
            <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-5xl">
              Viral Content & Video Production
            </h2>
            <p className="mt-3 max-w-2xl mx-auto text-sm text-white/60 sm:text-base">
              Full-service video production, viral short-form Reels, and channel monetization strategies driving millions of impressions.
            </p>
          </div>

          <ContentCarousel />
        </div>
      </section>

      {/* ─────────────────────────────────────────
         FEATURED WORK / PORTFOLIO SECTION
      ───────────────────────────────────────── */}
      <section id="work" className="relative px-4 py-28 md:px-8 md:py-36">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-3.5 py-1 text-xs font-semibold text-red-400">
              <Rocket size={14} /> Proven Success Stories
            </div>
            <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-5xl">
              Featured Client Projects
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-white/60 sm:text-base">
              A showcase of high-performance websites, custom SaaS platforms, and enterprise software built by our team.
            </p>

            {/* Portfolio Filter Tabs */}
            <div className="mt-8 flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.02] p-1.5 backdrop-blur-md">
              {[
                { id: "all", label: "All Projects" },
                { id: "web", label: "Web Apps" },
                { id: "saas", label: "SaaS Platforms" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActivePortfolioTab(tab.id)}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-300 ${
                    activePortfolioTab === tab.id
                      ? "bg-red-600 text-white shadow-lg shadow-red-600/30"
                      : "text-white/60 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
            {filteredPortfolio.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative flex flex-col justify-between rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-black/70 p-7 backdrop-blur-xl transition-all duration-500 hover:border-red-500/40 hover:shadow-[0_0_60px_rgba(220,38,38,0.15)]"
              >
                <div>
                  {item.image && (
                    <div
                      className="relative mb-6 aspect-[16/10] overflow-hidden rounded-2xl border border-white/10"
                      style={{ background: `linear-gradient(135deg, ${item.accent}55, rgba(0,0,0,0.85))` }}
                    >
                      <Image
                        src={item.image}
                        alt={item.imageAlt || item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        onError={(e) => { e.currentTarget.style.display = "none"; }}
                      />
                    </div>
                  )}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-mono text-white/70">
                      {item.tag}
                    </span>
                    <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-bold text-emerald-400">
                      {item.impact}
                    </span>
                  </div>

                  <h3 className="mt-6 text-2xl font-bold text-white group-hover:text-red-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-xs leading-relaxed text-white/60">
                    {item.desc}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {item.techs.map((t, i) => (
                      <span
                        key={i}
                        className="rounded-lg bg-white/5 px-2.5 py-1 text-[10px] font-mono text-white/50"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 py-3 text-xs font-semibold text-white transition-all duration-300 group-hover:border-red-500/50 group-hover:bg-red-600 group-hover:text-white"
                >
                  <span>Launch Live Site</span>
                  <ExternalLink size={14} />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────
         AGENCY PROCESS SECTION
      ───────────────────────────────────────── */}
      <section id="process" className="relative px-4 py-28 md:px-8 md:py-36">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-3.5 py-1 text-xs font-semibold text-red-400">
              <Layers size={14} /> Transparent Execution
            </div>
            <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-5xl">
              Our 4-Step Agency Blueprint
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-white/60 sm:text-base">
              A structured, battle-tested methodology engineered to turn concepts into high-performing digital assets.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, idx) => {
              const isSelected = activeProcessStep === idx;
              return (
                <div
                  key={step.number}
                  onClick={() => setActiveProcessStep(idx)}
                  className={`group cursor-pointer rounded-3xl border p-7 transition-all duration-500 ${
                    isSelected
                      ? "border-red-500 bg-red-500/10 shadow-[0_0_40px_rgba(220,38,38,0.15)]"
                      : "border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-3xl font-black text-red-500">
                      {step.number}
                    </span>
                    <div
                      className={`h-2.5 w-2.5 rounded-full ${
                        isSelected ? "bg-red-500 animate-ping" : "bg-white/20"
                      }`}
                    />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-xs leading-relaxed text-white/60">
                    {step.text}
                  </p>

                  <div className="mt-6 border-t border-white/10 pt-4 space-y-1">
                    <p className="text-[10px] font-mono uppercase text-white/40 mb-1">
                      Deliverables:
                    </p>
                    {step.deliverables.map((d, i) => (
                      <p key={i} className="flex items-center gap-1.5 text-[11px] text-white/70">
                        <Check size={12} className="text-red-400 shrink-0" />
                        <span>{d}</span>
                      </p>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────
         CLIENT TESTIMONIALS SECTION
      ───────────────────────────────────────── */}
      <section className="relative px-4 py-28 md:px-8 md:py-36">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-semibold text-amber-400">
              <Award size={14} /> Client Trust & Feedback
            </div>
            <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-5xl">
              What Partners Say About Us
            </h2>
            <p className="mt-3 max-w-2xl mx-auto text-sm text-white/60 sm:text-base">
              Feedback from the brands and businesses we build for.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {testimonialsData.map((t, idx) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex flex-col justify-between rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-black/80 p-7 backdrop-blur-xl"
              >
                <div>
                  {/* Rating Stars */}
                  <div className="flex items-center gap-1 text-amber-400 mb-4">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} size={16} className="fill-current" />
                    ))}
                  </div>

                  <span aria-hidden="true" className="block font-serif text-5xl leading-none text-red-500/50">&ldquo;</span>
                  <p className="mt-1 text-sm italic text-white/80 leading-relaxed">
                    {t.text}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-red-600 to-rose-500 font-bold text-white shadow-md">
                      {t.initial}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">{t.name}</p>
                      <p className="text-xs text-white/50">{t.role}</p>
                    </div>
                  </div>
                  <span className="rounded-lg border border-red-500/30 bg-red-500/10 px-2.5 py-1 text-[10px] font-bold text-red-400">
                    {t.tag}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* ─────────────────────────────────────────
         ABOUT / FOUNDER STRIP
      ───────────────────────────────────────── */}
      <section id="about" className="relative px-4 py-20 md:px-8">
        <div className="mx-auto max-w-4xl rounded-[32px] border border-white/10 bg-white/[0.02] p-8 text-center backdrop-blur-xl sm:p-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-3.5 py-1 text-xs font-semibold text-red-400">
            <Users size={14} /> Who You Work With
          </div>
          <h2 className="mt-3 text-3xl font-extrabold text-white">Based in Karachi, Building for the World</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/60 sm:text-base">
            Solutions Inside Out is led by Daniyal Irfan, a full-stack developer with an IT
            infrastructure background. You deal directly with the person designing and
            building your product — no account-manager telephone game, no hand-offs into
            the void.
          </p>
        </div>
      </section>

      {/* ─────────────────────────────────────────
         FAQ SECTION
      ───────────────────────────────────────── */}
      <section id="faq" className="relative px-4 py-20 md:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-3">
            {[
              ["How much does a website or store cost?", "Use the project cost calculator above for an instant estimate. Final pricing depends on scope — you get a fixed quote before we start, with no surprise add-ons."],
              ["How long does a typical project take?", "A business website usually takes 2–4 weeks, an e-commerce store 3–6 weeks, and custom SaaS 4–8+ weeks depending on features. You get a timeline in your proposal."],
              ["Do you work with clients outside Pakistan?", "Yes. We are based in Karachi and work remotely with clients worldwide, with WhatsApp and email updates throughout the project."],
              ["What support do I get after launch?", "Every project includes 30 days of post-launch support for fixes and small adjustments, plus optional monthly maintenance if you want ongoing updates, SEO, or content."],
              ["Can you redesign my existing website or store?", "Yes — redesigns start with a free audit of your current site, so you know exactly what is costing you customers before committing to a rebuild."],
            ].map(([q, a]) => (
              <details key={q} className="group rounded-2xl border border-white/10 bg-white/[0.02] px-6 py-5 backdrop-blur-md">
                <summary className="cursor-pointer list-none text-sm font-bold text-white marker:hidden">{q}</summary>
                <p className="mt-3 text-sm leading-relaxed text-white/60">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────
         CONTACT CTA SECTION
      ───────────────────────────────────────── */}
      <section id="contact" className="relative px-4 py-28 md:px-8">
        <div className="mx-auto max-w-5xl rounded-[36px] border border-white/10 bg-gradient-to-b from-red-950/20 via-black to-black p-8 sm:p-14 text-center shadow-[0_0_100px_rgba(220,38,38,0.15)] backdrop-blur-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-1.5 text-xs font-semibold text-red-400 mb-4">
            <Sparkles size={14} /> Ready To Elevate Your Brand?
          </div>

          <h2 className="text-3xl font-extrabold text-white sm:text-5xl">
            Let’s Build Your Next Digital Breakthrough
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-white/60 sm:text-base">
            Whether you need a full web redesign, custom SaaS software, viral media production, 
            or an aggressive SEO strategy, we are ready to execute.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => handleOpenContact()}
              className="flex items-center gap-3 rounded-full bg-gradient-to-r from-red-600 to-rose-600 px-9 py-4 text-sm font-bold text-white shadow-[0_0_40px_rgba(220,38,38,0.4)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_60px_rgba(220,38,38,0.6)]"
            >
              <span>Schedule Free Strategy Call</span>
              <ArrowRight size={18} />
            </button>

            <a
              href="https://wa.me/923343808790?text=Hi%20Solutions%20Inside%20Out%2C%20I%27d%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-4 text-sm font-semibold text-white/90 transition hover:bg-white/10"
            >
              <PhoneCall size={16} className="text-emerald-400" />
              <span>WhatsApp: +92-334-3808790</span>
            </a>
          </div>

          <ContactForm />

          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-white/40">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-emerald-400" /> Guaranteed 12h Response
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck size={14} className="text-red-400" /> Confidential NDA Included
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}