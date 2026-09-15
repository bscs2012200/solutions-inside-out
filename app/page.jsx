"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import ContactModal from "@/components/ui/ContactModal";
import ContentCarousel from "@/components/ui/ContentCarousel";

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
  {
    icon: Film,
    title: "Content Creation",
    text: "Full video production, viral short-form Reels, YouTube channel management, and content strategies for 10+ monetized Facebook pages.",
    number: "07",
    accent: "#ef4444",
    accentGlow: "rgba(239, 68, 68, 0.15)",
    gradient: "from-red-500 to-rose-600",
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
      <img src="/assets/html5.png" alt="html5" className="h-7 w-7 object-contain" />
    ),
  },
  {
    name: "CSS3",
    accent: "#1572b6",
    icon: (
      <img src="/assets/css3.png" alt="css" className="h-7 w-7 object-contain" />
    ),
  },
  {
    name: "JavaScript",
    accent: "#f7df1e",
    icon: (
      <img src="/assets/javascript.png" alt="js" className="h-7 w-7 object-contain" />
    ),
  },
  {
    name: "PHP",
    accent: "#777bb3",
    icon: (
      <img src="/assets/php.png" alt="php" className="h-7 w-7 object-contain" />
    ),
  },
  {
    name: "React",
    accent: "#61dafb",
    icon: (
      <img src="/assets/react.png" alt="react" className="h-7 w-7 object-contain" />
    ),
  },
  {
    name: "Node.js",
    accent: "#68a063",
    icon: (
      <img src="/assets/nodejs.png" alt="node.js" className="h-7 w-7 object-contain" />
    ),
  },
  {
    name: "Next.js",
    accent: "#ffffff",
    icon: (
      <img src="/assets/nextjs.png" alt="nextjs" className="h-7 w-7 object-contain" />
    ),
  },
  {
    name: "Swift",
    accent: "#f05138",
    icon: (
      <img src="/assets/swift.png" alt="swift" className="h-7 w-7 object-contain" />
    ),
  },
  {
    name: "React Native",
    accent: "#61dafb",
    icon: (
      <img src="/assets/react.png" alt="react-native" className="h-7 w-7 object-contain" />
    ),
  },
  {
    name: "Dart",
    accent: "#00c4b3",
    icon: (
      <img
        src="/assets/dart.png"
        alt="dart.js"
        className="h-7 w-7 object-contain"
      />
    ),
  },
  {
    name: "Flutter",
    accent: "#02569b",
    icon: (
      <img src="/assets/flutter.png" alt="flutter" className="h-7 w-7 object-contain" />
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
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!inView) return;

    const ctrl = animate(0, value, {
      duration: 2.2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
      onComplete: () => setDone(true),
    });

    return ctrl.stop;
  }, [inView, value]);

  return (
    <motion.span
      ref={ref}
      animate={done ? { scale: [1, 1.08, 1] } : {}}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {display}
      {suffix}
    </motion.span>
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
   CURSOR SPOTLIGHT (Hero)
───────────────────────────────────────── */

function CursorSpotlight({ containerRef }) {
  const mouseX = useMotionValue(-500);
  const mouseY = useMotionValue(-500);
  const [visible, setVisible] = useState(false);

  const smoothX = useSpring(mouseX, { stiffness: 200, damping: 40 });
  const smoothY = useSpring(mouseY, { stiffness: 200, damping: 40 });

  useEffect(() => {
    const el = containerRef?.current;
    if (!el) return;

    const handleMove = (e) => {
      const rect = el.getBoundingClientRect();
      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
      setVisible(true);
    };

    const handleLeave = () => setVisible(false);

    el.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseleave", handleLeave);

    return () => {
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, [containerRef, mouseX, mouseY]);

  return (
    <motion.div
      className="cursor-spotlight"
      style={{ left: smoothX, top: smoothY }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.3 }}
    />
  );
}

/* ─────────────────────────────────────────
   SERVICE CARD GLOW TRACKER
───────────────────────────────────────── */

function CardGlowTracker({ accentColor }) {
  const ref = useRef(null);
  const glowX = useMotionValue(0);
  const glowY = useMotionValue(0);

  const handleMouseMove = useCallback(
    (e) => {
      const el = ref.current?.parentElement;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      glowX.set(e.clientX - rect.left);
      glowY.set(e.clientY - rect.top);
    },
    [glowX, glowY]
  );

  useEffect(() => {
    const parent = ref.current?.parentElement;
    if (!parent) return;

    parent.addEventListener("mousemove", handleMouseMove);
    return () => parent.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove]);

  return (
    <motion.div
      ref={ref}
      className="card-cursor-glow"
      style={{
        left: glowX,
        top: glowY,
        "--glow-color": `${accentColor}18`,
      }}
    />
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
      className={`mb-6 flex items-center gap-3 ${center ? "justify-center" : ""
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

const PARTICLES = [
  { width: 5, height: 5, left: "20%", top: "30%", duration: 5, delay: 0 },
  { width: 4, height: 6, left: "70%", top: "25%", duration: 7, delay: 0.6 },
  { width: 6, height: 4, left: "40%", top: "75%", duration: 6, delay: 1.2 },
  { width: 3, height: 5, left: "85%", top: "60%", duration: 8, delay: 1.8 },
  { width: 5, height: 3, left: "15%", top: "80%", duration: 4.5, delay: 2.4 },
  { width: 4, height: 4, left: "55%", top: "15%", duration: 6.5, delay: 3.0 },
];

function FloatingParticles() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {PARTICLES.map((particle, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-red-500/20"
          style={{
            width: particle.width,
            height: particle.height,
            left: particle.left,
            top: particle.top,
          }}
          animate={{
            y: [-20, 20, -20],
            x: [-10, 10, -10],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: particle.delay,
          }}
        />
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────
   ANIMATED PROCESS CONNECTOR (SVG path draw)
───────────────────────────────────────── */

function ProcessConnector() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div ref={ref} className="absolute left-[60%] top-7 hidden h-[2px] w-[calc(100%-20%)] md:block">
      <svg width="100%" height="2" className="overflow-visible">
        <motion.line
          x1="0"
          y1="1"
          x2="100%"
          y2="1"
          stroke="rgba(220, 38, 38, 0.2)"
          strokeWidth="2"
          strokeDasharray="6 4"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={inView ? { pathLength: 1, opacity: 1 } : {}}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
        />
      </svg>
    </div>
  );
}

/* ─────────────────────────────────────────
   STAT PROGRESS RING
───────────────────────────────────────── */

function StatProgressRing({ progress = 0.75 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const circumference = 2 * Math.PI * 30;

  return (
    <svg ref={ref} className="absolute inset-0 h-full w-full" viewBox="0 0 64 64">
      <circle
        cx="32"
        cy="32"
        r="30"
        fill="none"
        stroke="rgba(220, 38, 38, 0.06)"
        strokeWidth="2"
      />
      <motion.circle
        cx="32"
        cy="32"
        r="30"
        fill="none"
        stroke="rgba(220, 38, 38, 0.2)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray={circumference}
        initial={{ strokeDashoffset: circumference }}
        animate={inView ? { strokeDashoffset: circumference * (1 - progress) } : {}}
        transition={{ duration: 2, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
        style={{ transform: "rotate(-90deg)", transformOrigin: "center" }}
      />
    </svg>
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

  // Hero parallax
  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroY = useTransform(heroScrollProgress, [0, 1], [0, -150]);
  const heroOpacity = useTransform(heroScrollProgress, [0, 0.6], [1, 0]);
  const heroScale = useTransform(heroScrollProgress, [0, 0.6], [1, 0.92]);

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

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
  });

  // Page entrance stagger
  const pageVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        duration: 0.3,
        staggerChildren: 0.05,
      },
    },
  };

  return (
    <motion.div
      initial="hidden"
      animate="show"
      variants={pageVariants}
      className="overflow-hidden bg-[#060606] text-white selection:bg-red-600/30 selection:text-red-200"
    >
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

        {/* Orbit rings */}
        <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="orbit-ring">
            <span className="orbit-dot" />
          </div>
          <div className="orbit-ring-2">
            <span className="orbit-dot" />
          </div>
        </div>

        {/* Cursor spotlight */}
        <CursorSpotlight containerRef={heroRef} />

        <FloatingParticles />

        <motion.div
          className="relative z-10 mx-auto w-full max-w-6xl"
          style={{ y: heroY, opacity: heroOpacity, scale: heroScale }}
        >
          {/* Floating Badges */}
          <motion.div
            initial={{ opacity: 0, x: -50, y: 50 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ delay: 1, duration: 1, ease: "easeOut" }}
            className="absolute -left-12 top-[30%] hidden lg:block"
          >
            <div className="float-slow flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 pr-6 shadow-[0_0_30px_rgba(0,0,0,0.3)] backdrop-blur-md">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-500/20 text-red-400">
                <TrendingUp size={20} />
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-white/40">Growth Rate</p>
                <p className="text-sm font-bold text-white">+145% YoY</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50, y: -50 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ delay: 1.2, duration: 1, ease: "easeOut" }}
            className="absolute -right-12 top-[25%] hidden lg:block"
          >
            <div className="float-medium flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 pr-6 shadow-[0_0_30px_rgba(0,0,0,0.3)] backdrop-blur-md">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                <ShieldCheck size={20} />
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-white/40">Reliability</p>
                <p className="text-sm font-bold text-white">99.9% Uptime</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mb-10 flex justify-center"
          >
            <motion.div
              className="group relative inline-flex items-center gap-2.5 rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-red-300 backdrop-blur-xl"
              whileHover={{ scale: 1.05, borderColor: "rgba(220, 38, 38, 0.6)", backgroundColor: "rgba(220, 38, 38, 0.15)" }}
              transition={{ duration: 0.3 }}
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500"></span>
              </span>
              Premium Digital Agency

              <div className="absolute inset-0 -z-10 rounded-full bg-red-500/20 blur-md transition-all duration-500 group-hover:bg-red-500/40 group-hover:blur-xl"></div>
            </motion.div>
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
                    className={`inline-block pb-1 text-[clamp(3rem,9vw,7.5rem)] font-black tracking-[-0.045em] drop-shadow-2xl ${i === 2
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
            initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{
              delay: 0.55,
              duration: 0.7,
              ease: "easeOut",
            }}
            className="mx-auto mt-10 max-w-[600px] text-center text-[16px] leading-relaxed text-white/50"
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
            className="mt-12 flex flex-col items-center justify-center gap-5 sm:flex-row"
          >
            <motion.button
              onClick={() => setOpenModal(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="group relative flex items-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-red-600 to-rose-600 px-10 py-4 text-[14px] font-bold tracking-wide shadow-[0_0_40px_rgba(220,38,38,0.4)] transition-all duration-300 hover:shadow-[0_0_60px_rgba(220,38,38,0.6)] hover:ring-2 hover:ring-red-500/50 hover:ring-offset-2 hover:ring-offset-black"
            >
              <span className="relative z-10 text-white drop-shadow-md">Start Your Project</span>

              <ArrowRight
                size={16}
                className="relative z-10 text-white transition-transform duration-300 group-hover:translate-x-1.5"
              />

              <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
            </motion.button>

            <motion.a
              href="#work"
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.05)" }}
              whileTap={{ scale: 0.97 }}
              className="group flex items-center gap-3 rounded-full border border-white/[0.12] bg-white/[0.02] px-10 py-4 text-[14px] font-bold tracking-wide text-white shadow-lg backdrop-blur-xl transition-all duration-300 hover:border-white/[0.2] hover:shadow-[0_0_20px_rgba(255,255,255,0.05)]"
            >
              <span className="drop-shadow-md">View Our Work</span>
            </motion.a>
          </motion.div>

          {/* Trusted by - Marquee */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 1 }}
            className="mt-24 flex flex-col items-center gap-8"
          >
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gradient-to-r from-transparent to-white/25"></span>
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-white/50">
                Trusted by innovative brands
              </p>
              <span className="h-px w-8 bg-gradient-to-l from-transparent to-white/25"></span>
            </div>

            <div className="group relative w-full max-w-5xl overflow-hidden rounded-3xl border border-white/5 bg-white/[0.02] py-8 backdrop-blur-sm">
              {/* Edge fades — narrower so they don't eat into the logos */}
              <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-16 bg-gradient-to-r from-[#060606] to-transparent" />
              <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-16 bg-gradient-to-l from-[#060606] to-transparent" />

              <div className="marquee-track flex w-max items-center gap-20 px-10 group-hover:[animation-play-state:paused]">
                {[...Array(2)].flatMap((_, dup) =>
                  [
                    "/assets/client1.png",
                    "/assets/client2.png",
                    "/assets/client3.png",
                    "/assets/client4.png",
                    "/assets/client5.png",
                    "/assets/client6.png",
                  ].map((logo, i) => (
                    <div
                      key={`${dup}-${i}`}
                      className="flex h-24 w-48 flex-shrink-0 items-center justify-center"
                    >
                      <img
                        src={logo}
                        alt={`Client logo ${i + 1}`}
                        className="max-h-20 w-auto max-w-full object-contain opacity-75 brightness-110 transition-all duration-300 hover:scale-105 hover:opacity-100 hover:drop-shadow-[0_0_20px_rgba(255,255,255,0.25)]"
                      />
                    </div>
                  ))
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll down indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
        >
          <motion.a
            href="#services"
            className="flex flex-col items-center gap-2 text-white/20 transition-colors duration-300 hover:text-white/40"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="text-[10px] font-medium uppercase tracking-[0.3em]">Scroll</span>
            <ChevronDown size={16} />
          </motion.a>
        </motion.div>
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
              initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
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
                      filter: "blur(10px)",
                    }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                      filter: "blur(0px)",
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
                    {/* Cursor-tracking glow */}
                    <CardGlowTracker accentColor={service.accent} />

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
                    <motion.div
                      className="relative mb-8 flex h-14 w-14 items-center justify-center rounded-2xl border transition-all duration-500 group-hover:scale-110"
                      style={{
                        borderColor: `${service.accent}25`,
                        background: `${service.accent}10`,
                        color: service.accent,
                      }}
                      whileHover={{ rotate: [0, -5, 5, 0] }}
                      transition={{ duration: 0.5 }}
                    >
                      <Icon size={24} strokeWidth={1.5} />

                      {/* Pulse ring */}
                      <div
                        className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                        style={{
                          boxShadow: `0 0 30px ${service.accent}30`,
                        }}
                      />
                    </motion.div>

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
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-7xl rounded-[32px] border border-white/[0.06] bg-white/[0.025] p-6 shadow-[0_0_60px_rgba(220,38,38,0.04)] backdrop-blur-sm md:p-8"
        >
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <SectionLabel label="Technologies" />

              <SplitHeading
                text="Modern Stack We Use"
                className="text-[clamp(2rem,4.5vw,3rem)] font-black leading-[1.02] tracking-[-0.04em]"
              />
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="max-w-md text-[13.5px] leading-relaxed text-white/35"
            >
              From responsive frontends to scalable backends and mobile apps, we build with the tools that keep products fast, elegant, and future-ready.
            </motion.p>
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
        </motion.div>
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
            const progressValues = [0.92, 0.98, 0.75, 1];

            return (
              <motion.div
                key={stat.label}
                initial={{
                  opacity: 0,
                  y: 30,
                  scale: 0.95,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: i * 0.1,
                  duration: 0.65,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  y: -4,
                  transition: { duration: 0.3 },
                }}
                className="stat-card group relative overflow-hidden rounded-[24px] border border-white/[0.05] bg-white/[0.02] p-8 text-center transition-all duration-500 hover:border-red-500/15 hover:bg-white/[0.04]"
              >
                {/* Shine effect */}
                <div className="card-shine pointer-events-none absolute -left-full top-0 h-full w-1/2 bg-gradient-to-r from-transparent via-white/[0.03] to-transparent" />

                <div className="relative mx-auto mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-red-500/10 text-red-400 transition-all duration-500 group-hover:bg-red-500/15 group-hover:shadow-[0_0_20px_rgba(220,38,38,0.2)]">
                  <Icon size={18} strokeWidth={1.5} />

                  {/* Progress ring */}
                  <StatProgressRing progress={progressValues[i]} />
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

      {/* ════════════════════ CONTENT CREATION DIVISION ════════════════════ */}
      <section id="content" className="relative px-6 py-32 md:py-44">
        {/* Background ambient lighting */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute left-1/2 top-0 h-px w-[85%] -translate-x-1/2 bg-gradient-to-r from-transparent via-red-500/25 to-transparent" />
          <div className="aurora-orb absolute left-1/3 top-1/4 h-[450px] w-[450px] rounded-full bg-red-600/[0.06] blur-[140px]" />
          <div className="aurora-orb-2 absolute right-1/4 bottom-1/4 h-[400px] w-[400px] rounded-full bg-rose-600/[0.05] blur-[140px]" />
        </div>

        <div className="relative mx-auto max-w-7xl">
          {/* Section Header */}
          <div className="mb-20 text-center">
            <SectionLabel label="New Division" center />

            <SplitHeading
              text="Content Creation & Media"
              className="text-center text-[clamp(2.4rem,5vw,4.5rem)] font-black leading-[1.0] tracking-[-0.04em]"
            />

            <motion.p
              initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true }}
              transition={{ delay: 0.25, duration: 0.6 }}
              className="mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed text-white/40"
            >
              We produce high-impact short-form and long-form video content driving millions of organic views. From strategy & scripting to post-production and page monetization.
            </motion.p>
          </div>

          {/* Featured Stats & Highlights Cards */}
          <div className="mb-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* Card 1: YouTube Spotlight */}
            <motion.a
              href="https://www.youtube.com/@PersonalFinanceWithHamza"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -6 }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-red-500/30 bg-gradient-to-b from-red-950/20 via-black/40 to-black p-8 backdrop-blur-xl"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-600/20 text-red-500 border border-red-500/30">
                  <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </div>
                <span className="rounded-full bg-red-500/10 px-3 py-1 text-[11px] font-semibold text-red-400 border border-red-500/20">
                  Major Work
                </span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white group-hover:text-red-400 transition-colors">
                  Personal Finance With Hamza
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-white/60">
                  All videos conceptualized, scripted, filmed, and edited by Solutions Inside Out.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-red-400">
                Visit Channel <ExternalLink size={14} />
              </div>
            </motion.a>

            {/* Card 2: Monetized FB Pages */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] p-8 backdrop-blur-xl"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
                  <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current">
                    <path d="M14 8h3V4h-3c-3.3 0-5 2-5 5v3H6v4h3v8h4v-8h3.2l.8-4H13V9c0-.7.3-1 1-1z" />
                  </svg>
                </div>
                <span className="rounded-full bg-blue-500/10 px-3 py-1 text-[11px] font-semibold text-blue-400 border border-blue-500/20">
                  Management
                </span>
              </div>
              <div>
                <div className="text-3xl font-black text-white">10+ Pages</div>
                <h3 className="mt-1 text-base font-semibold text-white/80">
                  Monetized Facebook Pages Managed
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-white/50">
                  Full page setup, content scheduling, audience growth, monetization strategies, and viral video creation.
                </p>
              </div>
            </motion.div>

            {/* Card 3: Full Production */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] p-8 backdrop-blur-xl sm:col-span-2 lg:col-span-1"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-600/20 text-amber-400 border border-amber-500/30">
                  <Film size={26} />
                </div>
                <span className="rounded-full bg-amber-500/10 px-3 py-1 text-[11px] font-semibold text-amber-400 border border-amber-500/20">
                  End-To-End
                </span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">
                  Full Video Production
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-white/50">
                  High-converting reels, shorts, motion graphics, color grading, sound design, and audience retention optimization.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Video Carousel Showcase */}
          <div className="mt-12">
            <div className="mb-8 text-center">
              <h4 className="text-lg font-bold uppercase tracking-wider text-white/80">
                Featured Video Showcase
              </h4>
              <p className="text-xs text-white/40 mt-1">
                Explore samples of our video production & reels work
              </p>
            </div>

            <ContentCarousel />
          </div>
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
              <motion.a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                key={project.title}
                initial={{
                  opacity: 0,
                  y: 60,
                  scale: 0.95,
                  rotateX: 5,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  rotateX: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  delay: i * 0.12,
                  duration: 0.8,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  y: -6,
                  transition: { duration: 0.3 },
                }}
                className="portfolio-card group relative block overflow-hidden rounded-[28px] border border-white/[0.05]"
              >
                <div className="relative h-[280px] overflow-hidden bg-[#0d0d0d]">
                  <motion.div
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
                    <motion.div
                      className="flex items-center gap-2.5 rounded-full px-7 py-3 text-[13px] font-semibold shadow-lg"
                      style={{
                        background: project.accent,
                        boxShadow: `0 0 40px ${project.accent}60`,
                      }}
                      whileHover={{ scale: 1.08 }}
                      transition={{ duration: 0.2 }}
                    >
                      View Project <ExternalLink size={13} />
                    </motion.div>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-white/[0.05] bg-white/[0.02] px-7 py-5 transition-colors duration-500 group-hover:bg-white/[0.04]">
                  <div>
                    <h3 className="text-[15px] font-bold">{project.title}</h3>

                    <p className="mt-0.5 text-[12px] text-white/30">
                      Premium digital experience
                    </p>
                  </div>

                  <motion.div
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] text-white/30 transition-all duration-300 group-hover:border-white/20 group-hover:text-white/70"
                    whileHover={{ rotate: -45, scale: 1.1 }}
                  >
                    <ArrowRight size={14} />
                  </motion.div>
                </div>
              </motion.a>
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
                    delay: i * 0.15,
                    duration: 0.65,
                    type: "spring",
                    stiffness: 100,
                    damping: 15,
                  }}
                  className="group relative text-center"
                >
                  {/* Animated connector line */}
                  {i < process.length - 1 && (
                    <ProcessConnector />
                  )}

                  {/* Step circle */}
                  <motion.div
                    className="relative mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-red-500/20 bg-red-500/[0.08] text-red-400 transition-all duration-500 group-hover:border-red-500/40 group-hover:bg-red-500/[0.15] group-hover:shadow-[0_0_30px_rgba(220,38,38,0.25)]"
                    whileHover={{ scale: 1.15, rotate: [0, -8, 8, 0] }}
                    transition={{ duration: 0.5 }}
                  >
                    <StepIcon size={22} strokeWidth={1.5} />

                    {/* Step number badge */}
                    <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-[9px] font-bold">
                      {i + 1}
                    </span>
                  </motion.div>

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
              <MagneticCard
                key={t.name}
                intensity={4}
                className="[perspective:800px]"
              >
                <motion.div
                  initial={{
                    opacity: 0,
                    y: 30,
                    scale: 0.97,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    delay: i * 0.12,
                    duration: 0.65,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="testimonial-card group relative h-full overflow-hidden rounded-[28px] border border-white/[0.055] bg-white/[0.02] p-8 transition-all duration-500 hover:border-red-500/15 hover:bg-white/[0.035]"
                >
                  {/* Hover glow */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 rounded-[28px] opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                    style={{
                      background: "radial-gradient(ellipse at 50% 0%, rgba(220,38,38,0.06), transparent 70%)",
                    }}
                  />

                  <motion.span
                    aria-hidden
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1, duration: 0.6, type: "spring" }}
                    className="pointer-events-none absolute -right-2 -top-4 select-none text-[9rem] font-black leading-none text-white/[0.025]"
                  >
                    &ldquo;
                  </motion.span>

                  <div className="mb-6 flex gap-1">
                    {Array.from({
                      length: t.rating,
                    }).map((_, j) => (
                      <motion.div
                        key={j}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          delay: 0.4 + i * 0.1 + j * 0.05,
                          duration: 0.3,
                          type: "spring",
                          stiffness: 400,
                          damping: 15,
                        }}
                      >
                        <Star
                          size={13}
                          className="fill-red-500/70 text-red-500/70"
                        />
                      </motion.div>
                    ))}
                  </div>

                  <p className="relative text-[14px] leading-[1.8] text-white/50">
                    &ldquo;{t.text}&rdquo;
                  </p>

                  <div className="mt-8 flex items-center gap-3.5">
                    <motion.div
                      className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-red-600/30 to-red-900/20 text-[13px] font-bold text-red-300 ring-1 ring-red-500/15"
                      whileHover={{ scale: 1.1 }}
                    >
                      {t.initial}
                    </motion.div>

                    <div>
                      <h4 className="text-[13px] font-semibold">{t.name}</h4>
                      <p className="text-[11px] text-white/30">{t.role}</p>
                    </div>
                  </div>

                  <div className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-red-600/40 to-transparent transition-all duration-700 group-hover:w-full" />
                </motion.div>
              </MagneticCard>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════ CTA ════════════════════ */}
      <section id="contact" className="px-6 pb-32 pt-10">
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.95,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
            y: 0,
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
          {/* Pulsing glow ring */}
          <div aria-hidden className="cta-pulse-glow" />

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

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="text-[clamp(2.5rem,6vw,5.5rem)] font-black leading-[1.0] tracking-[-0.045em]"
            >
              Ready To Build
              <br />

              <span className="text-shimmer-enhanced">
                Something Exceptional?
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="mx-auto mt-8 max-w-md text-[14px] leading-relaxed text-white/30"
            >
              Let&apos;s create a premium digital experience that elevates your brand
              and drives measurable growth.
            </motion.p>

            {/* Feature pills */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="mx-auto mt-8 flex max-w-lg flex-wrap items-center justify-center gap-3"
            >
              {["Free Consultation", "Fast Turnaround", "Premium Quality"].map(
                (item, i) => (
                  <motion.span
                    key={item}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 + i * 0.08, duration: 0.4 }}
                    whileHover={{ scale: 1.05, borderColor: "rgba(220, 38, 38, 0.2)" }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.06] bg-white/[0.03] px-4 py-1.5 text-[11px] font-medium text-white/40 transition-all duration-300"
                  >
                    <CheckCircle2 size={11} className="text-red-400/60" />
                    {item}
                  </motion.span>
                )
              )}
            </motion.div>

            <motion.button
              onClick={() => setOpenModal(true)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7, duration: 0.5 }}
              whileHover={{
                scale: 1.06,
                boxShadow: "0 0 80px rgba(220,38,38,0.45)",
              }}
              whileTap={{ scale: 0.97 }}
              className="group mt-12 inline-flex items-center gap-3 rounded-full bg-red-600 px-11 py-[17px] text-[13px] font-semibold tracking-wide shadow-[0_0_0_0_rgba(220,38,38,0.3)] transition-all duration-500"
            >
              Start Your Project

              <ArrowRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1.5"
              />
            </motion.button>
          </div>
        </motion.div>
      </section>

      <ContactModal open={openModal} setOpen={setOpenModal} />
    </motion.div>
  );
}