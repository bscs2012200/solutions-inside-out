"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import ContactModal from "@/components/ui/ContactModal";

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
} from "lucide-react";

import {
  motion,
  useInView,
  useScroll,
  useTransform,
  animate,
  useMotionValue,
  useSpring,
  AnimatePresence,
} from "framer-motion";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Lenis from "lenis";

/* ─────────────────────────────────────────
   DATA
───────────────────────────────────────── */

const services = [
  {
    icon: Palette,
    title: "Graphic Design",
    text: "Stunning visual identities, brand collateral, and creative assets that captivate your audience and elevate your brand presence.",
    number: "01",
    accent: "#f43f5e",
    accentGlow: "rgba(244, 63, 94, 0.15)",
    gradient: "from-rose-500 to-pink-600",
  },
  {
    icon: Search,
    title: "SEO Optimization",
    text: "Data-driven SEO strategies that boost your rankings, increase organic traffic, and deliver sustainable long-term growth.",
    number: "02",
    accent: "#8b5cf6",
    accentGlow: "rgba(139, 92, 246, 0.15)",
    gradient: "from-violet-500 to-purple-600",
  },
  {
    icon: Globe,
    title: "Web Development",
    text: "High-performance, responsive websites built with cutting-edge technology for lightning-fast load times and seamless UX.",
    number: "03",
    accent: "#06b6d4",
    accentGlow: "rgba(6, 182, 212, 0.15)",
    gradient: "from-cyan-500 to-teal-500",
  },
  {
    icon: Monitor,
    title: "Software Development",
    text: "Custom software solutions — from enterprise platforms to SaaS products — engineered for scalability and reliability.",
    number: "04",
    accent: "#f59e0b",
    accentGlow: "rgba(245, 158, 11, 0.15)",
    gradient: "from-amber-500 to-orange-500",
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    text: "Full-funnel marketing campaigns combining paid ads, content strategy, and analytics to maximize your ROI.",
    number: "05",
    accent: "#10b981",
    accentGlow: "rgba(16, 185, 129, 0.15)",
    gradient: "from-emerald-500 to-green-500",
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    text: "Native and cross-platform mobile applications with intuitive interfaces that users love and keep coming back to.",
    number: "06",
    accent: "#3b82f6",
    accentGlow: "rgba(59, 130, 246, 0.15)",
    gradient: "from-blue-500 to-indigo-500",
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
    icon: Search,
  },
  {
    step: "02",
    title: "Strategy",
    text: "Craft a tailored digital strategy with clear milestones and deliverables.",
    icon: Layers,
  },
  {
    step: "03",
    title: "Design & Build",
    text: "Create stunning visuals and develop with cutting-edge technology.",
    icon: Code2,
  },
  {
    step: "04",
    title: "Launch & Scale",
    text: "Deploy, optimize, and scale your digital presence for maximum impact.",
    icon: Rocket,
  },
];

const HERO_WORDS = ["We Build", "Digital", "Experiences", "That Convert."];

const technologies = [
  {
    name: "HTML5",
    accent: "#e34f26",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" aria-hidden>
        <path d="M3 2l1.8 18.2L12 23l7.2-2.8L21 2H3Z" fill="#E34F26" />
        <path d="M12 5.2v13.2l5.2-1.6 1-10.8H12Z" fill="#EF652A" />
        <path d="M12 8.5H7.8l.4 4.6H12v-2.8Zm0 5.4H8.4l.4 4.5 3.2 1v-2.8Z" fill="#FFF" />
      </svg>
    ),
  },
  {
    name: "CSS3",
    accent: "#1572b6",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" aria-hidden>
        <path d="M3 2l1.8 18.2L12 23l7.2-2.8L21 2H3Z" fill="#1572B6" />
        <path d="M18 4.6H6l.4 4.6h10.8l-.6 6-4.1 1.4-4.1-1.4-.3-2.9h-3l.6 6.8 7.4 2.5 7.4-2.5.9-9.3H8.8l-.3-3.2h10.2l-.2-1.8Z" fill="#33A9DC" />
      </svg>
    ),
  },
  {
    name: "JavaScript",
    accent: "#f7df1e",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" aria-hidden>
        <path d="M3 2h18v20H3z" fill="#F7DF1E" />
        <path d="M8.8 17.4c.3 1 1.3 1.6 2.9 1.6 1.4 0 2.4-.7 2.4-1.7 0-.9-.6-1.5-2-2.1l-.7-.3c-2-.8-3.2-1.8-3.2-3.8 0-1.9 1.5-3.4 3.9-3.4 1.7 0 2.9.6 3.7 2.2l-2 1.3c-.4-.8-.8-1.1-1.7-1.1-.8 0-1.3.5-1.3 1.2 0 .8.5 1.1 1.8 1.6l.7.3c2.3.9 3.5 1.8 3.5 3.9 0 2.2-1.7 3.4-4.1 3.4-2.3 0-3.8-.9-4.4-2.5l2.1-1.2Z" fill="#000" />
      </svg>
    ),
  },
  {
    name: "PHP",
    accent: "#777bb3",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" aria-hidden>
        <path d="M8.5 4.4c-2.6 0-4.7 1.9-4.7 4.3 0 2.5 2 4.4 4.6 4.4h1.1v2c0 1.8 1.3 2.7 3.2 2.7 1.2 0 2.2-.3 3.2-.8l1.2 2.2a10 10 0 0 1-4.8 1.1c-3.6 0-6.1-2-6.1-5.2V4.4Zm7.8 0c2.7 0 4.7 1.9 4.7 4.3 0 2.5-2 4.4-4.6 4.4h-1.1v2c0 1.8-1.3 2.7-3.2 2.7-1.2 0-2.2-.3-3.2-.8l-1.2 2.2a10 10 0 0 0 4.8 1.1c3.6 0 6.1-2 6.1-5.2V4.4Z" fill="#777BB3" />
      </svg>
    ),
  },
  {
    name: "React",
    accent: "#61dafb",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" aria-hidden>
        <circle cx="12" cy="12" r="2.6" fill="#61DAFB" />
        <path d="M12 3.2c3.7 0 6.9 1.8 8.7 4.7-1.9 2.8-5.2 4.4-8.7 4.4-3.5 0-6.8-1.6-8.7-4.4 1.8-2.9 5-4.7 8.7-4.7Zm0 8.6c3.7 0 6.9 1.8 8.7 4.7-1.9 2.9-5.2 4.7-8.7 4.7-3.5 0-6.8-1.8-8.7-4.7 1.8-2.9 5-4.7 8.7-4.7Z" stroke="#61DAFB" strokeWidth="1.8" />
      </svg>
    ),
  },
  {
    name: "Node.js",
    accent: "#68a063",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" aria-hidden>
        <path d="M12 3 5 7v10l7 4 7-4V7l-7-4Z" fill="#3C873A" />
        <path d="M12 6.2 8 8.3v7.4l4 2.1 4-2.1V8.3l-4-2.1Z" fill="#68A063" />
        <path d="M10.4 9.1h3.2v5.8h-3.2z" fill="#fff" />
      </svg>
    ),
  },
  {
    name: "Next.js",
    accent: "#ffffff",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" aria-hidden>
        <rect x="3" y="3" width="18" height="18" rx="4" fill="#111" />
        <path d="M15.7 7.2 10 16.4h3.2l5.2-9.2h-2.7Z" fill="#fff" />
        <path d="M9.2 7.2h2.3v9.2H9.2z" fill="#fff" />
      </svg>
    ),
  },
  {
    name: "Swift",
    accent: "#f05138",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" aria-hidden>
        <path d="M19 14.7c-1.1 1.8-2.4 3.5-4.4 4.7-1.4.8-2.9 1.3-4.5 1.3-1.4 0-2.7-.3-3.9-.9-1.2-.6-2.2-1.5-3-2.5 1.4-.7 2.8-1.1 4.1-1.4.8-.2 1.6-.4 2.4-.6-.8-1.1-1.4-2.2-1.6-3.5-1.1.1-2.2.4-3.1.8-1 .4-1.9.9-2.7 1.7C3.3 12.5 4.2 9.2 6.8 7c1.2-1.1 2.6-1.8 4.2-2.1 1.4-.3 2.8-.3 4.2-.1 1.4.2 2.7.6 3.9 1.2-1.1 1.4-1.8 3-2.1 4.6.9-.2 1.7-.3 2.6-.2 1.2.1 2.3.5 3.3 1.1-1.1 1.4-2.2 2.7-3.4 4.2Z" fill="#F05138" />
      </svg>
    ),
  },
  {
    name: "React Native",
    accent: "#61dafb",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" aria-hidden>
        <rect x="5" y="3" width="14" height="18" rx="3" fill="#111" />
        <path d="M8.5 6.8h7" stroke="#61DAFB" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M9 17.2h6" stroke="#61DAFB" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="12" cy="13" r="2" fill="#61DAFB" />
      </svg>
    ),
  },
  {
    name: "Dart",
    accent: "#00c4b3",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" aria-hidden>
        <path d="M8.6 3.4 4.2 7.8l3.4 3.4 4.2-4.2-3.2-3.6Z" fill="#00C4B3" />
        <path d="M7.8 11.2 4.2 14.8 8 18.6l4.2-4.2-4.4-3.2Z" fill="#0175C2" />
        <path d="M12 16.2 8.6 19.6h10.8l-3.4-3.4H12Z" fill="#30B6F6" />
      </svg>
    ),
  },
  {
    name: "Flutter",
    accent: "#02569b",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" aria-hidden>
        <path d="M13.3 3.2 4.4 12.1l2.8 2.8 8.3-8.3h3.2L13.3 3.2Z" fill="#02569B" />
        <path d="m9.3 12.2 4.1 4.1-4.1 4.1h3.4l4.1-4.1-4.1-4.1H9.3Z" fill="#39CEFD" />
        <path d="m13.5 16.3 2.8 2.8H19l-2.8-2.8h-2.7Z" fill="#45D1FD" />
      </svg>
    ),
  },
];

/* ─────────────────────────────────────────
   ANIMATED COUNTER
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
   MAGNETIC CARD
───────────────────────────────────────── */

function MagneticCard({ children, className = "", intensity = 12 }) {
  const ref = useRef(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(
    useTransform(y, [-0.5, 0.5], [intensity, -intensity]),
    { stiffness: 300, damping: 30 }
  );

  const rotateY = useSpring(
    useTransform(x, [-0.5, 0.5], [-intensity, intensity]),
    { stiffness: 300, damping: 30 }
  );

  const handleMouseMove = useCallback(
    (e) => {
      const el = ref.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();

      x.set((e.clientX - rect.left) / rect.width - 0.5);
      y.set((e.clientY - rect.top) / rect.height - 0.5);
    },
    [x, y]
  );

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
   NOISE GRAIN
───────────────────────────────────────── */

function Grain() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[9998] opacity-[0.028] noise-overlay"
    />
  );
}

/* ─────────────────────────────────────────
   SECTION LABEL
───────────────────────────────────────── */

function SectionLabel({ label, center = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: center ? 0 : -20, y: center ? 10 : 0 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`mb-6 flex items-center gap-3 ${
        center ? "justify-center" : ""
      }`}
    >
      <span className="h-px w-8 bg-red-500/60" />
      <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-red-400/80">
        {label}
      </span>
      <span className="h-px w-8 bg-red-500/60" />
    </motion.div>
  );
}

/* ─────────────────────────────────────────
   SPLIT HEADING
───────────────────────────────────────── */

function SplitHeading({ text, className = "", delay = 0 }) {
  const words = text.split(" ");

  return (
    <motion.h2
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      variants={{
        show: {
          transition: {
            staggerChildren: 0.07,
            delayChildren: delay,
          },
        },
      }}
      className={className}
    >
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden">
          <motion.span
            className="inline-block"
            variants={{
              hidden: {
                y: "110%",
                opacity: 0,
              },
              show: {
                y: "0%",
                opacity: 1,
                transition: {
                  duration: 0.75,
                  ease: [0.22, 1, 0.36, 1],
                },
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
   FLOATING PARTICLES
───────────────────────────────────────── */

function FloatingParticles() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-red-500/20"
          style={{
            width: 3 + Math.random() * 4,
            height: 3 + Math.random() * 4,
            left: `${10 + Math.random() * 80}%`,
            top: `${10 + Math.random() * 80}%`,
          }}
          animate={{
            y: [-20, 20, -20],
            x: [-10, 10, -10],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: 4 + Math.random() * 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.6,
          }}
        />
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────
   PAGE
───────────────────────────────────────── */

export default function HomePage() {
  const [openModal, setOpenModal] = useState(false);
  const [activeService, setActiveService] = useState(null);

  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.075,
      smoothWheel: true,
    });

    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };

    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.utils.toArray(".portfolio-card").forEach((card, i) => {
      gsap.fromTo(
        card,
        {
          opacity: 0,
          y: 80,
          clipPath: "inset(0 0 100% 0)",
        },
        {
          opacity: 1,
          y: 0,
          clipPath: "inset(0 0 0% 0)",
          duration: 1.1,
          ease: "expo.out",
          delay: i * 0.1,
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
          },
        }
      );
    });

    gsap.utils.toArray(".process-line").forEach((line) => {
      gsap.fromTo(
        line,
        {
          scaleY: 0,
          transformOrigin: "top center",
        },
        {
          scaleY: 1,
          duration: 1.2,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: line,
            start: "top 80%",
          },
        }
      );
    });

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
  });

  return (
    <div className="overflow-hidden bg-[#060606] text-white selection:bg-red-600/30 selection:text-red-200">
      <Grain />

      <motion.div
        className="fixed left-0 top-0 z-[9999] h-[2px] origin-left bg-gradient-to-r from-red-700 via-red-500 to-rose-400"
        style={{ scaleX }}
      />

      {/* ════════════════════ HERO ════════════════════ */}
      <section
        ref={heroRef}
        id="home"
        className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-28"
      >
        {/* Grid background */}
        <svg
          aria-hidden
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.04]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path
                d="M 60 0 L 0 0 0 60"
                fill="none"
                stroke="white"
                strokeWidth="0.5"
              />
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

        {/* Aurora orbs */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="aurora-orb absolute -left-40 top-0 h-[600px] w-[600px] rounded-full bg-red-700/[0.07] blur-[160px]" />
          <div className="aurora-orb-2 absolute -right-40 top-[30%] h-[500px] w-[500px] rounded-full bg-rose-600/[0.06] blur-[140px]" />
          <div className="aurora-orb-3 absolute bottom-[-100px] left-1/2 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-red-900/[0.1] blur-[120px]" />
          <div className="aurora-orb absolute right-1/4 top-1/4 h-[300px] w-[300px] rounded-full bg-purple-900/[0.04] blur-[100px]" />
        </div>

        <FloatingParticles />

        <div className="relative z-10 mx-auto w-full max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mb-10 flex justify-center"
          >
            <span className="inline-flex items-center gap-2.5 rounded-full border border-red-500/20 bg-red-500/[0.06] px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-red-300 backdrop-blur-xl">
              <Sparkles size={11} className="text-red-400" />
              Premium Digital Agency
            </span>
          </motion.div>

          <div className="overflow-visible text-center">
            <motion.div
              initial="hidden"
              animate="show"
              variants={{
                show: {
                  transition: {
                    staggerChildren: 0.09,
                  },
                },
              }}
            >
              {HERO_WORDS.map((line, i) => (
                <div key={i} className="overflow-hidden leading-none">
                  <motion.span
                    variants={{
                      hidden: {
                        y: "110%",
                        opacity: 0,
                        skewY: 3,
                      },
                      show: {
                        y: "0%",
                        opacity: 1,
                        skewY: 0,
                        transition: {
                          duration: 1.1,
                          ease: [0.22, 1, 0.36, 1],
                        },
                      },
                    }}
                    className={`inline-block pb-1 text-[clamp(3rem,9vw,7.5rem)] font-black tracking-[-0.045em] ${
                      i === 2
                        ? "animated-gradient-text"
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

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.55,
              duration: 0.7,
              ease: "easeOut",
            }}
            className="mx-auto mt-10 max-w-[560px] text-center text-[15px] leading-relaxed text-white/35"
          >
            Cinematic websites, powerful branding, and scalable growth strategies
            engineered for businesses ready to dominate their market.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.72,
              duration: 0.6,
            }}
            className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <button
              onClick={() => setOpenModal(true)}
              className="group relative flex items-center gap-2.5 overflow-hidden rounded-full bg-red-600 px-9 py-[15px] text-[13px] font-semibold tracking-wide shadow-[0_0_0_0_rgba(220,38,38,0.4)] transition-all duration-500 hover:scale-[1.04] hover:shadow-[0_0_60px_rgba(220,38,38,0.45)]"
            >
              <span className="relative z-10">Start Your Project</span>

              <ArrowRight
                size={15}
                className="relative z-10 transition-transform duration-300 group-hover:translate-x-1.5"
              />

              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </button>

            <a
              href="#work"
              className="flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.02] px-9 py-[15px] text-[13px] font-semibold tracking-wide backdrop-blur-xl transition-all duration-300 hover:border-red-500/25 hover:bg-white/[0.05]"
            >
              View Our Work
            </a>
          </motion.div>

          {/* Trusted by - Marquee */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              delay: 1.1,
              duration: 1,
            }}
            className="mt-24 flex flex-col items-center gap-8"
          >
            <p className="text-[10px] font-medium uppercase tracking-[0.35em] text-white/20">
              Trusted by innovative brands
            </p>

            <div className="relative w-full max-w-3xl overflow-hidden">
              <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-20 bg-gradient-to-r from-[#060606] to-transparent" />
              <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-20 bg-gradient-to-l from-[#060606] to-transparent" />

              <div className="marquee-track flex w-max items-center gap-14">
                {[
                  "/assets/client1.png",
                  "/assets/client2.png",
                  "/assets/client3.png",
                  "/assets/client4.png",
                  "/assets/client5.png",
                  "/assets/client1.png",
                  "/assets/client2.png",
                  "/assets/client3.png",
                  "/assets/client4.png",
                  "/assets/client5.png",
                ].map((logo, i) => (
                  <div
                    key={i}
                    className="flex h-20 w-36 flex-shrink-0 items-center justify-center"
                  >
                    <img
                      src={logo}
                      alt="Client logo"
                      className="max-h-16 w-auto object-contain opacity-30 grayscale transition-all duration-500 hover:opacity-80 hover:grayscale-0"
                    />
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

    
      {/* ════════════════════ SERVICES ════════════════════ */}
      <section id="services" className="relative px-6 py-32 md:py-44">
        {/* Background accent */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute left-1/2 top-0 h-px w-[80%] -translate-x-1/2 bg-gradient-to-r from-transparent via-red-500/20 to-transparent" />
          <div className="aurora-orb-2 absolute -left-[200px] top-1/4 h-[400px] w-[400px] rounded-full bg-red-900/[0.05] blur-[120px]" />
          <div className="aurora-orb absolute -right-[200px] bottom-1/4 h-[400px] w-[400px] rounded-full bg-purple-900/[0.04] blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-7xl">
          <div className="mb-20 text-center">
            <SectionLabel label="Our Services" center />

            <SplitHeading
              text="What We Do Best"
              className="text-center text-[clamp(2.4rem,5vw,4.5rem)] font-black leading-[1.0] tracking-[-0.04em]"
            />

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.25,
                duration: 0.6,
              }}
              className="mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-white/35"
            >
              Strategy, design, and technology fused into digital experiences
              that drive real, measurable results.
            </motion.p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => {
              const Icon = service.icon;

              return (
                <MagneticCard
                  key={service.title}
                  intensity={6}
                  className="[perspective:800px]"
                >
                  <motion.div
                    initial={{
                      opacity: 0,
                      y: 50,
                    }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                    }}
                    viewport={{
                      once: true,
                    }}
                    transition={{
                      delay: i * 0.08,
                      duration: 0.7,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onMouseEnter={() => setActiveService(i)}
                    onMouseLeave={() => setActiveService(null)}
                    className="service-card group relative h-full cursor-default rounded-[28px] border border-white/[0.055] bg-white/[0.025] p-9 backdrop-blur-sm md:p-10"
                    style={{
                      "--card-accent": service.accent,
                    }}
                  >
                    {/* Background glow on hover */}
                    <div
                      className="pointer-events-none absolute inset-0 rounded-[28px] opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                      style={{
                        background: `radial-gradient(ellipse at 30% 0%, ${service.accentGlow}, transparent 70%)`,
                      }}
                    />

                    {/* Big number watermark */}
                    <span
                      aria-hidden
                      className="absolute -right-3 -top-5 select-none text-[9rem] font-black leading-none text-white/[0.02] transition-colors duration-500"
                      style={{
                        "--tw-text-opacity": activeService === i ? 0.05 : 0.02,
                      }}
                    >
                      {service.number}
                    </span>

                    {/* Icon */}
                    <div
                      className="relative mb-8 flex h-14 w-14 items-center justify-center rounded-2xl border transition-all duration-500 group-hover:scale-110"
                      style={{
                        borderColor: `${service.accent}25`,
                        background: `${service.accent}10`,
                        color: service.accent,
                      }}
                    >
                      <Icon size={24} strokeWidth={1.5} />

                      {/* Pulse ring */}
                      <div
                        className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                        style={{
                          boxShadow: `0 0 30px ${service.accent}30`,
                        }}
                      />
                    </div>

                    <h3 className="relative text-xl font-bold tracking-tight">
                      {service.title}
                    </h3>

                    <p className="relative mt-4 text-[13.5px] leading-relaxed text-white/40">
                      {service.text}
                    </p>

                    <div
                      className="relative mt-8 flex items-center gap-1.5 text-[12px] font-semibold tracking-wide opacity-0 transition-all duration-500 group-hover:opacity-100"
                      style={{ color: service.accent }}
                    >
                      Learn More <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                  </motion.div>
                </MagneticCard>
              );
            })}
          </div>
        </div>
      </section>

        {/* ════════════════════ TECHNOLOGIES ════════════════════ */}
      <section className="relative px-6 pb-20 pt-4 md:pb-28">
        <div className="mx-auto max-w-7xl rounded-[32px] border border-white/[0.06] bg-white/[0.025] p-6 shadow-[0_0_60px_rgba(220,38,38,0.04)] backdrop-blur-sm md:p-8">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <SectionLabel label="Technologies" />

              <SplitHeading
                text="Modern Stack We Use"
                className="text-[clamp(2rem,4.5vw,3rem)] font-black leading-[1.02] tracking-[-0.04em]"
              />
            </div>

            <p className="max-w-md text-[13.5px] leading-relaxed text-white/35">
              From responsive frontends to scalable backends and mobile apps, we build with the tools that keep products fast, elegant, and future-ready.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-[24px] border border-white/[0.06] bg-black/20 px-4 py-5">
            <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-20 bg-gradient-to-r from-[#060606] to-transparent" />
            <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-20 bg-gradient-to-l from-[#060606] to-transparent" />

            <div className="tech-slider-track flex w-max items-center gap-4">
              {[...technologies, ...technologies].map((tech, i) => (
                <div
                  key={`${tech.name}-${i}`}
                  className="tech-slide flex h-16 min-w-[170px] flex-col items-center justify-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-5 text-[11px] font-semibold tracking-[0.16em] text-white/70 uppercase backdrop-blur-sm transition-all duration-500"
                  style={{ borderColor: `${tech.accent}30` }}
                >
                  <div className="flex items-center justify-center" style={{ color: tech.accent }}>
                    {tech.icon}
                  </div>
                  <span>{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* ════════════════════ STATS ════════════════════ */}
      <section className="relative px-6 py-28 md:py-36">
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
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: i * 0.08,
                  duration: 0.65,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="stat-card group relative overflow-hidden rounded-[24px] border border-white/[0.05] bg-white/[0.02] p-8 text-center transition-all duration-500 hover:border-red-500/15 hover:bg-white/[0.04]"
              >
                {/* Shine effect */}
                <div className="card-shine pointer-events-none absolute -left-full top-0 h-full w-1/2 bg-gradient-to-r from-transparent via-white/[0.03] to-transparent" />

                <div className="mx-auto mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-red-500/10 text-red-400 transition-all duration-500 group-hover:bg-red-500/15 group-hover:shadow-[0_0_20px_rgba(220,38,38,0.2)]">
                  <Icon size={18} strokeWidth={1.5} />
                </div>

                <h3 className="bg-gradient-to-br from-white to-white/70 bg-clip-text text-[clamp(2.5rem,5vw,3.5rem)] font-black tracking-tight text-transparent">
                  <AnimatedNumber value={stat.number} suffix={stat.suffix} />
                </h3>

                <p className="mt-3 text-[12px] font-medium uppercase tracking-[0.2em] text-white/30">
                  {stat.label}
                </p>

                <div className="pointer-events-none absolute inset-0 rounded-[24px] opacity-0 shadow-[inset_0_0_40px_rgba(220,38,38,0.06)] transition-opacity duration-500 group-hover:opacity-100" />
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ════════════════════ PORTFOLIO ════════════════════ */}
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
              initial={{
                opacity: 0,
              }}
              whileInView={{
                opacity: 1,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay: 0.3,
                duration: 0.6,
              }}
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
                style={{
                  opacity: 0,
                }}
              >
                <div className="relative h-[280px] overflow-hidden bg-[#0d0d0d]">
                  <div
                    className="absolute inset-0 opacity-30 transition-opacity duration-700 group-hover:opacity-60"
                    style={{
                      background: `radial-gradient(ellipse at 50% 100%, ${project.accent}30, transparent 70%)`,
                    }}
                  />

                  <div className="dot-grid absolute inset-0 opacity-20" />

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
                          y1="0"
                          x2="0"
                          y2="20"
                          stroke="white"
                          strokeWidth="0.5"
                        />
                      </pattern>
                    </defs>

                    <rect width="100%" height="100%" fill={`url(#diag-${i})`} />
                  </svg>

                  <span
                    aria-hidden
                    className="absolute inset-0 flex items-center justify-center text-[5rem] font-black tracking-tighter text-white/[0.03] transition-all duration-700 group-hover:scale-110 group-hover:text-white/[0.05]"
                  >
                    {project.title.split(".")[0].toUpperCase()}
                  </span>

                  <div className="absolute left-5 top-5 rounded-full border border-white/10 bg-black/50 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/60 backdrop-blur-lg">
                    {project.tag}
                  </div>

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

      {/* ════════════════════ PROCESS ════════════════════ */}
      <section id="process" className="relative px-6 py-32 md:py-44">
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="aurora-orb absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-900/[0.04] blur-[150px]" />
        </div>

        <div className="relative mx-auto max-w-6xl">
          <div className="mb-20 text-center">
            <SectionLabel label="Process" center />

            <SplitHeading
              text="How We Work"
              className="text-center text-[clamp(2.4rem,5vw,4.5rem)] font-black leading-[1.0] tracking-[-0.04em]"
            />
          </div>

          {/* Process timeline - horizontal on desktop */}
          <div className="grid gap-8 md:grid-cols-4">
            {process.map((item, i) => {
              const StepIcon = item.icon;

              return (
                <motion.div
                  key={item.step}
                  initial={{
                    opacity: 0,
                    y: 40,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    delay: i * 0.12,
                    duration: 0.65,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative text-center"
                >
                  {/* Connector line */}
                  {i < process.length - 1 && (
                    <div className="absolute left-[60%] top-7 hidden h-px w-[calc(100%-20%)] bg-gradient-to-r from-red-500/20 to-transparent md:block" />
                  )}

                  {/* Step circle */}
                  <div className="relative mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-red-500/20 bg-red-500/[0.08] text-red-400 transition-all duration-500 group-hover:border-red-500/40 group-hover:bg-red-500/[0.15] group-hover:shadow-[0_0_30px_rgba(220,38,38,0.25)]">
                    <StepIcon size={22} strokeWidth={1.5} />

                    {/* Step number badge */}
                    <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-[9px] font-bold">
                      {i + 1}
                    </span>
                  </div>

                  <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.3em] text-red-500/50">
                    Step {item.step}
                  </span>

                  <h3 className="text-lg font-bold tracking-tight md:text-xl">
                    {item.title}
                  </h3>

                  <p className="mx-auto mt-3 max-w-[200px] text-[13px] leading-relaxed text-white/35">
                    {item.text}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ════════════════════ TESTIMONIALS ════════════════════ */}
      <section className="px-6 py-32 md:py-44">
        <div className="mx-auto max-w-6xl">
          <div className="mb-20 text-center">
            <SectionLabel label="Testimonials" center />

            <SplitHeading
              text="What Clients Say"
              className="text-center text-[clamp(2.4rem,5vw,4.5rem)] font-black leading-[1.0] tracking-[-0.04em]"
            />
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: i * 0.12,
                  duration: 0.65,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative overflow-hidden rounded-[28px] border border-white/[0.055] bg-white/[0.02] p-8 transition-all duration-500 hover:border-red-500/15 hover:bg-white/[0.035]"
              >
                {/* Hover glow */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-[28px] opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                  style={{
                    background: "radial-gradient(ellipse at 50% 0%, rgba(220,38,38,0.06), transparent 70%)",
                  }}
                />

                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-2 -top-4 select-none text-[9rem] font-black leading-none text-white/[0.025]"
                >
                  &ldquo;
                </span>

                <div className="mb-6 flex gap-1">
                  {Array.from({
                    length: t.rating,
                  }).map((_, j) => (
                    <Star
                      key={j}
                      size={13}
                      className="fill-red-500/70 text-red-500/70"
                    />
                  ))}
                </div>

                <p className="relative text-[14px] leading-[1.8] text-white/50">
                  &ldquo;{t.text}&rdquo;
                </p>

                <div className="mt-8 flex items-center gap-3.5">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-red-600/30 to-red-900/20 text-[13px] font-bold text-red-300 ring-1 ring-red-500/15">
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

      {/* ════════════════════ NEWSLETTER ════════════════════ */}
      {/* <section className="px-6 py-20">
        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative mx-auto max-w-3xl overflow-hidden rounded-[32px] border border-white/[0.06] bg-white/[0.02] p-12 text-center backdrop-blur-sm md:p-16"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-[32px]"
            style={{
              background:
                "radial-gradient(ellipse at 50% 100%, rgba(220,38,38,0.08), transparent 70%)",
            }}
          />

          <FloatingParticles />

          <div className="relative z-10">
            <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-red-500/15 bg-red-500/8 text-red-400">
              <Mail size={22} strokeWidth={1.5} />
            </div>

            <h2 className="text-3xl font-black tracking-tight md:text-4xl">
              Stay In The Loop
            </h2>

            <p className="mx-auto mt-4 max-w-sm text-[13.5px] leading-relaxed text-white/30">
              Digital insights, branding strategies, and growth ideas — straight
              to your inbox. No spam.
            </p>

            <div className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
              <input
                type="email"
                placeholder="Enter your email"
                className="h-12 flex-1 rounded-full border border-white/[0.08] bg-white/[0.03] px-5 text-[13px] text-white placeholder-white/25 outline-none transition-all duration-300 focus:border-red-500/30 focus:bg-white/[0.05] focus:shadow-[0_0_20px_rgba(220,38,38,0.1)]"
              />

              <button className="group h-12 rounded-full bg-red-600 px-7 text-[13px] font-semibold transition-all duration-300 hover:bg-red-500 hover:shadow-[0_0_30px_rgba(220,38,38,0.35)]">
                Subscribe
              </button>
            </div>
          </div>
        </motion.div>
      </section> */}

      {/* ════════════════════ CTA ════════════════════ */}
      <section id="contact" className="px-6 pb-32 pt-10">
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.97,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative mx-auto max-w-5xl overflow-hidden rounded-[40px] border border-red-500/12 p-14 text-center md:p-24"
          style={{
            background:
              "linear-gradient(135deg, rgba(127,0,0,0.08) 0%, rgba(6,6,6,1) 50%, rgba(100,0,0,0.06) 100%)",
          }}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-50 dot-grid"
          />

          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 50% 0%, rgba(220,38,38,0.15), transparent 60%)",
            }}
          />

          <FloatingParticles />

          <div className="relative z-10">
            <SectionLabel label="Let's Work Together" center />

            <h2 className="text-[clamp(2.5rem,6vw,5.5rem)] font-black leading-[1.0] tracking-[-0.045em]">
              Ready To Build
              <br />

              <span className="animated-gradient-text">
                Something Exceptional?
              </span>
            </h2>

            <p className="mx-auto mt-8 max-w-md text-[14px] leading-relaxed text-white/30">
              Let&apos;s create a premium digital experience that elevates your brand
              and drives measurable growth.
            </p>

            {/* Feature pills */}
            <div className="mx-auto mt-8 flex max-w-lg flex-wrap items-center justify-center gap-3">
              {["Free Consultation", "Fast Turnaround", "Premium Quality"].map(
                (item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.06] bg-white/[0.03] px-4 py-1.5 text-[11px] font-medium text-white/40"
                  >
                    <CheckCircle2 size={11} className="text-red-400/60" />
                    {item}
                  </span>
                )
              )}
            </div>

            <button
              onClick={() => setOpenModal(true)}
              className="group mt-12 inline-flex items-center gap-3 rounded-full bg-red-600 px-11 py-[17px] text-[13px] font-semibold tracking-wide shadow-[0_0_0_0_rgba(220,38,38,0.3)] transition-all duration-500 hover:scale-[1.05] hover:shadow-[0_0_70px_rgba(220,38,38,0.4)]"
            >
              Start Your Project

              <ArrowRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1.5"
              />
            </button>
          </div>
        </motion.div>
      </section>

      <ContactModal open={openModal} setOpen={setOpenModal} />
    </div>
  );
}