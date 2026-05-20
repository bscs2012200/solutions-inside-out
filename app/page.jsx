"use client";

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
} from "lucide-react";

import {
  motion,
  useInView,
  useScroll,
  useTransform,
  animate,
  useMotionValue,
  useSpring,
} from "framer-motion";

import { useRef, useEffect, useState, useCallback } from "react";

import Image from "next/image";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Lenis from "lenis";

/* ─────────────────────────────────────────
   DATA
───────────────────────────────────────── */
const services = [
  {
    icon: Code2,
    title: "Web Experiences",
    text: "Premium high-converting websites with futuristic UI and smooth UX that leaves competitors behind.",
    number: "01",
  },
  {
    icon: Rocket,
    title: "Growth Systems",
    text: "Funnels, automation, SEO and scalable digital ecosystems engineered for compounding returns.",
    number: "02",
  },
  {
    icon: ShieldCheck,
    title: "Brand Strategy",
    text: "Build a powerful digital identity that people remember — identity so sharp it cuts through noise.",
    number: "03",
  },
];

const portfolio = [
  {
    title: "Autopro.pk",
    tag: "Web Design",
    accent: "#dc2626",
    link: "https://autopro.pk/",
  },
  {
    title: "BizFlow ERP",
    tag: "SaaS Software",
    accent: "#9333ea",
    link: "https://bizflowerp.com/",
  },
  {
    title: "Urban Turf",
    tag: "Development",
    accent: "#ea580c",
    link: "https://urbanturf.pk/booking/",
  },
];

const testimonials = [
  {
    name: "Michael Carter",
    role: "Startup Founder",
    initial: "M",
    text: "Solutions Inside Out completely transformed our digital presence. The attention to detail is unmatched — every pixel intentional.",
    rating: 5,
  },
  {
    name: "Sarah Khan",
    role: "Marketing Director",
    initial: "S",
    text: "The UI quality and animations feel world-class. Our engagement went through the roof after launch. Incredible work.",
    rating: 5,
  },
  {
    name: "Daniel Lee",
    role: "Business Owner",
    initial: "D",
    text: "Our conversion rate improved massively after the redesign. Best investment we've made in five years of business.",
    rating: 5,
  },
];

const stats = [
  { number: 120, suffix: "+", label: "Projects Delivered", icon: Zap },
  { number: 98, suffix: "%", label: "Client Satisfaction", icon: TrendingUp },
  { number: 12, suffix: "+", label: "Global Industries", icon: Users },
  { number: 24, suffix: "/7", label: "Support & Strategy", icon: Clock },
];

const process = [
  {
    step: "01",
    title: "Discovery",
    text: "Deep-dive into your brand, goals, audience, and competitive landscape.",
  },
  {
    step: "02",
    title: "Strategy",
    text: "Craft a tailored digital strategy with clear milestones and deliverables.",
  },
  {
    step: "03",
    title: "Design & Build",
    text: "Create stunning visuals and develop with cutting-edge technology.",
  },
  {
    step: "04",
    title: "Launch & Scale",
    text: "Deploy, optimize, and scale your digital presence for maximum impact.",
  },
];

const HERO_WORDS = ["We Build", "Digital", "Experiences", "That Convert."];

/* ─────────────────────────────────────────
   ANIMATED COUNTER — spring-based
───────────────────────────────────────── */
function AnimatedNumber({ value, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const ctrl = animate(0, value, {
      duration: 2.2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return ctrl.stop;
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

/* ─────────────────────────────────────────
   MAGNETIC CARD — cursor-following tilt
───────────────────────────────────────── */
function MagneticCard({ children, className = "", intensity = 12 }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [intensity, -intensity]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-intensity, intensity]), { stiffness: 300, damping: 30 });

  const handleMouseMove = useCallback((e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  }, [x, y]);

  const handleMouseLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─────────────────────────────────────────
   NOISE GRAIN OVERLAY
───────────────────────────────────────── */
function Grain() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[9998] opacity-[0.032]"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        backgroundRepeat: "repeat",
        backgroundSize: "128px 128px",
      }}
    />
  );
}

/* ─────────────────────────────────────────
   SECTION LABEL
───────────────────────────────────────── */
function SectionLabel({ label }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="mb-6 flex items-center gap-3"
    >
      <span className="h-px w-8 bg-red-500/60" />
      <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-red-400/80">
        {label}
      </span>
    </motion.div>
  );
}

/* ─────────────────────────────────────────
   SPLIT HEADING — word-by-word reveal
───────────────────────────────────────── */
function SplitHeading({ text, className = "", delay = 0 }) {
  const words = text.split(" ");
  return (
    <motion.h2
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      variants={{
        show: { transition: { staggerChildren: 0.07, delayChildren: delay } },
      }}
      className={className}
    >
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: "110%", opacity: 0 },
              show: {
                y: "0%",
                opacity: 1,
                transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
              },
            }}
          >
            {word}
          </motion.span>
          {i < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </motion.h2>
  );
}

/* ─────────────────────────────────────────
   PAGE
───────────────────────────────────────── */
export default function HomePage() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll();

  /* ── Lenis smooth scroll ── */
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.075, smoothWheel: true });
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  /* ── GSAP portfolio cards ── */
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.utils.toArray(".portfolio-card").forEach((card, i) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 80, clipPath: "inset(0 0 100% 0)" },
        {
          opacity: 1,
          y: 0,
          clipPath: "inset(0 0 0% 0)",
          duration: 1.1,
          ease: "expo.out",
          delay: i * 0.1,
          scrollTrigger: { trigger: card, start: "top 88%" },
        }
      );
    });

    /* Process timeline draw */
    gsap.utils.toArray(".process-line").forEach((line) => {
      gsap.fromTo(
        line,
        { scaleY: 0, transformOrigin: "top center" },
        {
          scaleY: 1,
          duration: 1.2,
          ease: "power3.inOut",
          scrollTrigger: { trigger: line, start: "top 80%" },
        }
      );
    });

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  /* ── Scroll progress bar ── */
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  return (
    <div className="overflow-hidden bg-[#060606] text-white selection:bg-red-600/30 selection:text-red-200">
      <Grain />

      {/* Scroll progress */}
      <motion.div
        className="fixed left-0 top-0 z-[9999] h-[1.5px] origin-left bg-gradient-to-r from-red-700 via-red-500 to-red-400"
        style={{ scaleX }}
      />

      {/* ═══════════════════════════════════════
          HERO
      ════════════════════════════════════════ */}
      <section
        ref={heroRef}
        id="home"
        className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-28"
      >
        {/* SVG interference grid */}
        <svg
          aria-hidden
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.04]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
            <radialGradient id="grid-fade" cx="50%" cy="40%" r="55%">
              <stop offset="0%" stopColor="white" stopOpacity="1" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </radialGradient>
            <mask id="grid-mask">
              <rect width="100%" height="100%" fill="url(#grid-fade)" />
            </mask>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" mask="url(#grid-mask)" />
        </svg>

        {/* Ambient light blobs */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-40 top-0 h-[600px] w-[600px] rounded-full bg-red-700/10 blur-[160px]" />
          <div className="absolute -right-40 top-[30%] h-[500px] w-[500px] rounded-full bg-red-600/8 blur-[140px]" />
          <div className="absolute bottom-[-100px] left-1/2 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-red-900/12 blur-[120px]" />
        </div>

        {/* Hero content */}
        <div className="relative z-10 mx-auto w-full max-w-6xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-10 flex justify-center"
          >
            <span className="inline-flex items-center gap-2.5 rounded-full border border-red-500/20 bg-red-500/[0.06] px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-red-300 backdrop-blur-xl">
              <Sparkles size={11} className="text-red-400" />
              Premium Digital Agency
            </span>
          </motion.div>

          {/* Main headline — staggered per line */}
          <div className="overflow-visible text-center">
            <motion.div
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.09 } } }}
            >
              {HERO_WORDS.map((line, i) => (
                <div key={i} className="overflow-hidden leading-none">
                  <motion.span
                    variants={{
                      hidden: { y: "110%", opacity: 0, skewY: 3 },
                      show: {
                        y: "0%",
                        opacity: 1,
                        skewY: 0,
                        transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] },
                      },
                    }}
                    className={`inline-block pb-1 text-[clamp(3rem,9vw,7.5rem)] font-black tracking-[-0.045em] ${
                      i === 2
                        ? "bg-gradient-to-r from-red-400 via-red-300 to-red-500 bg-clip-text text-transparent"
                        : i === 3
                        ? "text-white/20"
                        : "text-white"
                    }`}
                  >
                    {line}
                  </motion.span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.7, ease: "easeOut" }}
            className="mx-auto mt-10 max-w-[520px] text-center text-[15px] leading-relaxed text-white/35"
          >
            Cinematic websites, powerful branding, and scalable growth strategies
            engineered for businesses ready to dominate.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.72, duration: 0.6 }}
            className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <a
              href="#contact"
              className="group relative flex items-center gap-2.5 overflow-hidden rounded-full bg-red-600 px-9 py-[15px] text-[13px] font-semibold tracking-wide shadow-[0_0_0_0_rgba(220,38,38,0.4)] transition-all duration-500 hover:scale-[1.04] hover:shadow-[0_0_60px_rgba(220,38,38,0.45)]"
            >
              <span className="relative z-10">Start Your Project</span>
              <ArrowRight
                size={15}
                className="relative z-10 transition-transform duration-300 group-hover:translate-x-1.5"
              />
              {/* Inner shimmer */}
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </a>

            <a
              href="#work"
              className="flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.02] px-9 py-[15px] text-[13px] font-semibold tracking-wide backdrop-blur-xl transition-all duration-300 hover:border-red-500/25 hover:bg-white/[0.05]"
            >
              View Our Work
            </a>
          </motion.div>

          {/* Client logos */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 1 }}
            className="mt-24 flex flex-col items-center gap-8"
          >
            <p className="text-[10px] font-medium uppercase tracking-[0.35em] text-white/20">
              Trusted by innovative brands
            </p>
            <div className="flex flex-wrap items-center justify-center gap-14">
  {[
    "/assets/client1.png",
    "/assets/client2.png",
    "/assets/client3.png",
    "/assets/client4.png",
    "/assets/client5.png",
  ].map((logo, i) => (
    <div
      key={i}
      className="group flex h-24 w-44 items-center justify-center"
    >
      <img
        src={logo}
        alt="Client logo"
        className="max-h-20 w-auto object-contain opacity-30 grayscale transition-all duration-500 group-hover:scale-110 group-hover:opacity-100 group-hover:grayscale-0"
      />
    </div>
  ))}
</div>
          </motion.div>
        </div>

        {/* Scroll nudge */}
        {/* <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="flex h-9 w-[22px] items-start justify-center rounded-full border border-white/10 p-1.5"
          >
            <div className="h-2 w-[3px] rounded-full bg-red-400/50" />
          </motion.div>
        </motion.div> */}
      </section>

      {/* ═══════════════════════════════════════
          SERVICES
      ════════════════════════════════════════ */}
      <section id="services" className="px-6 py-32 md:py-44">
        <div className="mx-auto max-w-7xl">
          <div className="mb-20">
            <SectionLabel label="Services" />
            <SplitHeading
              text="What We Do Best"
              className="text-[clamp(2.4rem,5vw,4.5rem)] font-black leading-[1.0] tracking-[-0.04em]"
            />
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25, duration: 0.6 }}
              className="mt-6 max-w-xl text-[15px] leading-relaxed text-white/35"
            >
              Strategy, design, and technology fused into digital experiences
              that drive real, measurable results.
            </motion.p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {services.map((service, i) => {
              const Icon = service.icon;
              return (
                <MagneticCard
                  key={service.title}
                  intensity={8}
                  className="[perspective:800px]"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: i * 0.13,
                      duration: 0.7,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group relative h-full cursor-default overflow-hidden rounded-[28px] border border-white/[0.055] bg-white/[0.025] p-9 md:p-10 backdrop-blur-sm transition-colors duration-500 hover:border-red-500/20 hover:bg-white/[0.04]"
                  >
                    {/* Large number watermark */}
                    <span
                      aria-hidden
                      className="absolute -right-3 -top-5 select-none text-[9rem] font-black leading-none text-white/[0.025] transition-colors duration-500 group-hover:text-red-500/[0.05]"
                    >
                      {service.number}
                    </span>

                    {/* Icon */}
                    <div className="relative mb-8 flex h-12 w-12 items-center justify-center rounded-2xl border border-red-500/15 bg-red-500/8 text-red-400 transition-all duration-500 group-hover:border-red-500/30 group-hover:bg-red-500/15 group-hover:shadow-[0_0_30px_rgba(220,38,38,0.2)]">
                      <Icon size={22} strokeWidth={1.5} />
                    </div>

                    {/* Text */}
                    <h3 className="text-xl font-bold tracking-tight">
                      {service.title}
                    </h3>
                    <p className="mt-4 text-[13.5px] leading-relaxed text-white/40">
                      {service.text}
                    </p>

                    {/* Bottom arrow */}
                    <div className="mt-8 flex items-center gap-1.5 text-[12px] font-semibold tracking-wide text-red-400 opacity-0 transition-all duration-500 group-hover:opacity-100">
                      Explore <ArrowRight size={13} />
                    </div>

                    {/* Bottom hairline accent */}
                    <div className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-red-600/60 to-transparent transition-all duration-700 group-hover:w-full" />
                  </motion.div>
                </MagneticCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          STATS
      ════════════════════════════════════════ */}
      <section className="relative px-6 py-28 md:py-36">
        {/* Faint divider glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div className="h-px w-full max-w-5xl bg-gradient-to-r from-transparent via-red-500/20 to-transparent" />
        </div>

        <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: i * 0.08,
                  duration: 0.65,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative overflow-hidden rounded-[24px] border border-white/[0.05] bg-white/[0.02] p-8 text-center transition-colors duration-500 hover:border-red-500/15"
              >
                {/* Icon */}
                <div className="mx-auto mb-5 flex h-9 w-9 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
                  <Icon size={18} strokeWidth={1.5} />
                </div>

                {/* Number */}
                <h3 className="bg-gradient-to-br from-white to-white/70 bg-clip-text text-[clamp(2.5rem,5vw,3.5rem)] font-black tracking-tight text-transparent">
                  <AnimatedNumber value={stat.number} suffix={stat.suffix} />
                </h3>

                <p className="mt-3 text-[12px] font-medium uppercase tracking-[0.2em] text-white/30">
                  {stat.label}
                </p>

                {/* Glow on hover */}
                <div className="pointer-events-none absolute inset-0 rounded-[24px] opacity-0 shadow-[inset_0_0_40px_rgba(220,38,38,0.06)] transition-opacity duration-500 group-hover:opacity-100" />
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ═══════════════════════════════════════
          PORTFOLIO
      ════════════════════════════════════════ */}
      <section id="work" className="px-6 py-32 md:py-44">
        <div className="mx-auto max-w-7xl">
          <div className="mb-20 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <SectionLabel label="Portfolio" />
              <SplitHeading
                text="Selected Projects"
                className="text-[clamp(2.4rem,5vw,4.5rem)] font-black leading-[1.0] tracking-[-0.04em]"
              />
            </div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="max-w-xs text-[13.5px] leading-relaxed text-white/30 md:text-right"
            >
              A curated showcase of premium digital work across industries worldwide.
            </motion.p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {portfolio.map((project, i) => (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                key={project.title}
                className="portfolio-card group relative block overflow-hidden rounded-[28px] border border-white/[0.05]"
                style={{ opacity: 0 }} /* GSAP will animate this */
              >
                {/* Card face */}
                <div className="relative h-[280px] overflow-hidden bg-[#0d0d0d]">
                  {/* Accent glow */}
                  <div
                    className="absolute inset-0 opacity-30 transition-opacity duration-700 group-hover:opacity-60"
                    style={{
                      background: `radial-gradient(ellipse at 50% 100%, ${project.accent}30, transparent 70%)`,
                    }}
                  />

                  {/* Dot matrix */}
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle at 1.5px 1.5px, rgba(255,255,255,0.12) 1px, transparent 0)",
                      backgroundSize: "28px 28px",
                    }}
                  />

                  {/* Diagonal lines */}
                  <svg
                    aria-hidden
                    className="absolute inset-0 h-full w-full opacity-[0.06]"
                  >
                    <defs>
                      <pattern
                        id={`diag-${i}`}
                        patternUnits="userSpaceOnUse"
                        width="20"
                        height="20"
                        patternTransform="rotate(45)"
                      >
                        <line
                          x1="0"
                          y="0"
                          x2="0"
                          y2="20"
                          stroke="white"
                          strokeWidth="0.5"
                        />
                      </pattern>
                    </defs>
                    <rect
                      width="100%"
                      height="100%"
                      fill={`url(#diag-${i})`}
                    />
                  </svg>

                  {/* Project title large bg */}
                  <span
                    aria-hidden
                    className="absolute inset-0 flex items-center justify-center text-[5rem] font-black tracking-tighter text-white/[0.03] transition-all duration-700 group-hover:text-white/[0.05] group-hover:scale-110"
                  >
                    {project.title.split(".")[0].toUpperCase()}
                  </span>

                  {/* Tag */}
                  <div className="absolute left-5 top-5 rounded-full border border-white/10 bg-black/50 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/60 backdrop-blur-lg">
                    {project.tag}
                  </div>

                  {/* Hover CTA overlay */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/70 opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:opacity-100">
                    <div
                      className="flex items-center gap-2.5 rounded-full px-7 py-3 text-[13px] font-semibold shadow-lg transition-transform duration-300 group-hover:scale-105"
                      style={{
                        background: project.accent,
                        boxShadow: `0 0 40px ${project.accent}60`,
                      }}
                    >
                      View Project <ExternalLink size={13} />
                    </div>
                  </div>
                </div>

                {/* Card footer */}
                <div className="flex items-center justify-between border-t border-white/[0.05] bg-white/[0.02] px-7 py-5 transition-colors duration-500 group-hover:bg-white/[0.04]">
                  <div>
                    <h3 className="text-[15px] font-bold">{project.title}</h3>
                    <p className="mt-0.5 text-[12px] text-white/30">
                      Premium digital experience
                    </p>
                  </div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] text-white/30 transition-all duration-300 group-hover:border-white/20 group-hover:text-white/70">
                    <ArrowRight size={14} />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          PROCESS
      ════════════════════════════════════════ */}
      <section id="process" className="px-6 py-32 md:py-44">
        <div className="mx-auto max-w-6xl">
          <div className="mb-20">
            <SectionLabel label="Process" />
            <SplitHeading
              text="How We Work"
              className="text-[clamp(2.4rem,5vw,4.5rem)] font-black leading-[1.0] tracking-[-0.04em]"
            />
          </div>

          {/* Vertical timeline layout */}
          <div className="relative">
            {/* Timeline spine */}
            <div className="absolute left-[18px] top-0 hidden h-full w-px bg-white/[0.05] md:block" />

            <div className="grid gap-0 md:gap-0">
              {process.map((item, i) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: i * 0.1,
                    duration: 0.65,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative flex gap-10 pb-14 last:pb-0 md:pb-16"
                >
                  {/* Step node */}
                  <div className="relative flex-shrink-0">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full border border-red-500/25 bg-red-500/10 text-[11px] font-bold text-red-400 transition-all duration-500 group-hover:border-red-500/50 group-hover:bg-red-500/20 group-hover:shadow-[0_0_20px_rgba(220,38,38,0.3)]">
                      {i + 1}
                    </div>
                    {/* Animated line below node */}
                    {i < process.length - 1 && (
                      <div
                        className="process-line absolute left-1/2 top-9 h-[calc(100%+1rem)] w-px -translate-x-1/2 bg-gradient-to-b from-red-500/20 to-transparent"
                        style={{ transformOrigin: "top" }}
                      />
                    )}
                  </div>

                  {/* Content */}
                  <div className="pb-4">
                    <span className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.3em] text-red-500/60">
                      Step {item.step}
                    </span>
                    <h3 className="text-2xl font-bold tracking-tight md:text-3xl">
                      {item.title}
                    </h3>
                    <p className="mt-3 max-w-lg text-[14px] leading-relaxed text-white/35">
                      {item.text}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          TESTIMONIALS
      ════════════════════════════════════════ */}
      <section className="px-6 py-32 md:py-44">
        <div className="mx-auto max-w-6xl">
          <div className="mb-20 text-center">
            <SectionLabel label="Testimonials" />
            <SplitHeading
              text="What Clients Say"
              className="text-[clamp(2.4rem,5vw,4.5rem)] font-black leading-[1.0] tracking-[-0.04em]"
            />
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: i * 0.12,
                  duration: 0.65,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative overflow-hidden rounded-[28px] border border-white/[0.055] bg-white/[0.02] p-8 transition-colors duration-500 hover:border-red-500/15 hover:bg-white/[0.035]"
              >
                {/* Quote mark */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-2 -top-4 select-none text-[9rem] font-black leading-none text-white/[0.025]"
                >
                  "
                </span>

                {/* Stars */}
                <div className="mb-6 flex gap-1">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star
                      key={j}
                      size={13}
                      className="fill-red-500/70 text-red-500/70"
                    />
                  ))}
                </div>

                <p className="relative text-[14px] leading-[1.8] text-white/50">
                  "{t.text}"
                </p>

                <div className="mt-8 flex items-center gap-3.5">
                  <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-red-600/30 to-red-900/20 text-[13px] font-bold text-red-300">
                    {t.initial}
                  </div>
                  <div>
                    <h4 className="text-[13px] font-semibold">{t.name}</h4>
                    <p className="text-[11px] text-white/30">{t.role}</p>
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-red-600/40 to-transparent transition-all duration-700 group-hover:w-full" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          NEWSLETTER
      ════════════════════════════════════════ */}
      <section className="px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto max-w-3xl overflow-hidden rounded-[32px] border border-white/[0.06] bg-white/[0.02] p-12 text-center md:p-16 backdrop-blur-sm"
        >
          {/* Glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-[32px]"
            style={{
              background:
                "radial-gradient(ellipse at 50% 100%, rgba(220,38,38,0.08), transparent 70%)",
            }}
          />

          <div className="relative z-10">
            <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-red-500/15 bg-red-500/8 text-red-400">
              <Mail size={22} strokeWidth={1.5} />
            </div>
            <h2 className="text-3xl font-black tracking-tight md:text-4xl">
              Stay In The Loop
            </h2>
            <p className="mx-auto mt-4 max-w-sm text-[13.5px] leading-relaxed text-white/30">
              Digital insights, branding strategies, and growth ideas — straight to your inbox. No spam.
            </p>
            <div className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
              <input
                type="email"
                placeholder="Enter your email"
                className="h-12 flex-1 rounded-full border border-white/[0.08] bg-white/[0.03] px-5 text-[13px] text-white placeholder-white/25 outline-none transition-colors focus:border-red-500/30 focus:bg-white/[0.05]"
              />
              <button className="group h-12 rounded-full bg-red-600 px-7 text-[13px] font-semibold transition-all duration-300 hover:bg-red-500 hover:shadow-[0_0_30px_rgba(220,38,38,0.35)]">
                Subscribe
              </button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════
          CTA
      ════════════════════════════════════════ */}
      <section id="contact" className="px-6 pb-32 pt-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto max-w-5xl overflow-hidden rounded-[40px] border border-red-500/12 p-14 text-center md:p-24"
          style={{
            background:
              "linear-gradient(135deg, rgba(127,0,0,0.08) 0%, rgba(6,6,6,1) 50%, rgba(100,0,0,0.06) 100%)",
          }}
        >
          {/* Dot grid */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-50"
            style={{
              backgroundImage:
                "radial-gradient(circle at 2px 2px, rgba(220,38,38,0.07) 1px, transparent 0)",
              backgroundSize: "36px 36px",
            }}
          />

          {/* Central glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 50% 0%, rgba(220,38,38,0.15), transparent 60%)",
            }}
          />

          <div className="relative z-10">
            <SectionLabel label="Let's Work Together" />
            <h2 className="text-[clamp(2.5rem,6vw,5.5rem)] font-black leading-[1.0] tracking-[-0.045em]">
              Ready To Build
              <br />
              <span className="bg-gradient-to-r from-red-400 via-red-300 to-red-600 bg-clip-text text-transparent">
                Something Exceptional?
              </span>
            </h2>
            <p className="mx-auto mt-8 max-w-md text-[14px] leading-relaxed text-white/30">
              Let's create a premium digital experience that elevates your brand
              and drives measurable growth.
            </p>
            <a
              href="mailto:hello@solutionsinsideout.com"
              className="group mt-12 inline-flex items-center gap-3 rounded-full bg-red-600 px-11 py-[17px] text-[13px] font-semibold tracking-wide shadow-[0_0_0_0_rgba(220,38,38,0.3)] transition-all duration-500 hover:scale-[1.05] hover:shadow-[0_0_70px_rgba(220,38,38,0.4)]"
            >
              Start Your Project
              <ArrowRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1.5"
              />
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
