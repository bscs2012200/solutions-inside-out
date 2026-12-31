import { FormEvent, ReactNode, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import CoreCanvas from "./CoreCanvas";
import {
  AddonId,
  Project,
  Service,
  TrackId,
  addons,
  faqs,
  processSteps,
  projects,
  reels,
  services,
  technologies,
  testimonials,
  tracks,
} from "./data";
import "./App.css";
import brandMark from "../Picture1.webp";

gsap.registerPlugin(ScrollTrigger);

const WHATSAPP_NUMBER = "923343808790";
const EMAIL = "solutionsio.pk@gmail.com";
const serviceCategories = ["All Services", "Web Engineering", "Software & Mobile", "Design & UI/UX", "SEO & Ads", "Video & Media"] as const;
const projectCategories = ["All Projects", "Web Apps", "SaaS Platforms"] as const;
const navItems = [
  ["Home", "home"],
  ["Services", "services"],
  ["Estimator", "estimator"],
  ["Content", "content"],
  ["Work", "work"],
  ["Process", "process"],
  ["Contact", "contact"],
] as const;

const money = (value: number) => `Rs ${new Intl.NumberFormat("en-PK").format(value)}`;

type IconName = "arrow" | "arrowUp" | "check" | "chevron" | "clock" | "close" | "external" | "grip" | "location" | "lock" | "mail" | "menu" | "mute" | "pause" | "play" | "plus" | "shield" | "volume" | "whatsapp";

function Icon({ name, size = 18, className = "" }: { name: IconName; size?: number; className?: string }) {
  const paths: Record<IconName, ReactNode> = {
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    arrowUp: <><path d="M12 19V5" /><path d="m6 11 6-6 6 6" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    chevron: <path d="m6 9 6 6 6-6" />,
    clock: <><circle cx="12" cy="12" r="8" /><path d="M12 7v5l3 2" /></>,
    close: <><path d="m6 6 12 12" /><path d="M18 6 6 18" /></>,
    external: <><path d="M14 5h5v5" /><path d="m10 14 9-9" /><path d="M19 13v6H5V5h6" /></>,
    grip: <><circle cx="8" cy="7" r=".8" fill="currentColor" /><circle cx="16" cy="7" r=".8" fill="currentColor" /><circle cx="8" cy="12" r=".8" fill="currentColor" /><circle cx="16" cy="12" r=".8" fill="currentColor" /><circle cx="8" cy="17" r=".8" fill="currentColor" /><circle cx="16" cy="17" r=".8" fill="currentColor" /></>,
    location: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    lock: <><rect x="5" y="10" width="14" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
    menu: <><path d="M4 8h16" /><path d="M4 16h16" /></>,
    mute: <><path d="M11 5 6 9H3v6h3l5 4Z" /><path d="m16 9 5 5" /><path d="m21 9-5 5" /></>,
    pause: <><path d="M9 5v14" /><path d="M15 5v14" /></>,
    play: <path d="m8 5 11 7-11 7Z" />,
    plus: <><path d="M12 5v14" /><path d="M5 12h14" /></>,
    shield: <><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6Z" /><path d="m8.5 12 2.2 2.2 4.8-5" /></>,
    volume: <><path d="M11 5 6 9H3v6h3l5 4Z" /><path d="M15 9a4 4 0 0 1 0 6" /><path d="M18 6a8 8 0 0 1 0 12" /></>,
    whatsapp: <><path d="M20 11.7a8 8 0 0 1-11.8 7L4 20l1.3-4A8 8 0 1 1 20 11.7Z" /><path d="M8.5 8.2c.5 3 2.3 4.8 5.3 5.4l1.1-1.4 2 .9c-.2 1.7-1.2 2.4-2.8 2.2-4.2-.7-7.2-3.6-7.8-7.7-.2-1.5.5-2.5 2.1-2.7l1 2Z" /></>,
  };
  return <svg className={`icon ${className}`} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function BrandMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 42 42" fill="none" aria-hidden="true">
      <path d="m21 3 15 8.7v17.5L21 38 6 29.2V11.7L21 3Z" stroke="currentColor" strokeWidth="1.4" />
      <path d="m6 11.7 15 8.8 15-8.8M21 20.5V38" stroke="currentColor" strokeWidth="1.4" />
      <path d="m13.5 16 7.5-4.3 7.5 4.3-7.5 4.4L13.5 16Z" fill="currentColor" fillOpacity=".16" stroke="currentColor" />
      <circle cx="21" cy="20.5" r="2" fill="currentColor" />
    </svg>
  );
}

function Metric({ value, decimals = 0, prefix = "", suffix, label }: { value: number; decimals?: number; prefix?: string; suffix: string; label: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(`${prefix}${value.toFixed(decimals)}${suffix}`);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const counter = { value: 0 };
    const tween = gsap.to(counter, {
      value,
      duration: 1.7,
      ease: "power3.out",
      scrollTrigger: { trigger: node, start: "top 92%", once: true },
      onUpdate: () => setDisplay(`${prefix}${counter.value.toFixed(decimals)}${suffix}`),
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [value, decimals, prefix, suffix]);
  return <div className="metric"><span ref={ref}>{display}</span><p>{label}</p></div>;
}

function SectionLabel({ index, children }: { index: string; children: ReactNode }) {
  return <div className="section-label"><span>{index}</span><i />{children}</div>;
}

function ProjectVisual({ type }: { type: Project["visual"] }) {
  if (type === "commerce") return (
    <div className="project-art art-commerce" aria-hidden="true">
      <div className="art-browser"><div className="art-browser-top"><i /><i /><i /><span>KHIRAD-O-KHAAS</span></div><div className="commerce-copy"><small>THE KNOWLEDGE EDIT</small><b>Ideas worth<br />keeping.</b><i /></div><div className="commerce-products"><span /><span /><span /></div></div>
    </div>
  );
  if (type === "auto") return (
    <div className="project-art art-auto" aria-hidden="true">
      <div className="auto-rings"><i /><i /><i /><b>AUTO<br />PRO</b></div><div className="auto-road"><i /><i /><i /></div><span className="auto-caption">FOR THE LOVE OF CARS</span>
    </div>
  );
  if (type === "erp") return (
    <div className="project-art art-erp" aria-hidden="true">
      <div className="erp-side"><b>B/</b>{[1, 2, 3, 4, 5].map((n) => <i key={n} />)}</div><div className="erp-main"><span>OPERATIONS OVERVIEW</span><div className="erp-kpis"><i /><i /><i /></div><div className="erp-chart">{[35, 58, 46, 77, 62, 88, 72, 94].map((h, n) => <i key={n} style={{ height: `${h}%` }} />)}</div></div>
    </div>
  );
  return (
    <div className="project-art art-turf" aria-hidden="true">
      <div className="turf-field"><i className="field-half" /><i className="field-circle" /><i className="field-box box-a" /><i className="field-box box-b" /><span>URBAN<br />TURF</span></div><div className="turf-slot"><small>NEXT AVAILABLE</small><b>09:30 PM</b><i>COURT 02</i></div>
    </div>
  );
}

export default function App() {
  const [loadProgress, setLoadProgress] = useState(0);
  const [coreReady, setCoreReady] = useState(false);
  const [minimumLoadMet, setMinimumLoadMet] = useState(false);
  const [introComplete, setIntroComplete] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [serviceFilter, setServiceFilter] = useState<(typeof serviceCategories)[number]>("All Services");
  const [projectFilter, setProjectFilter] = useState<(typeof projectCategories)[number]>("All Projects");
  const [selectedTrack, setSelectedTrack] = useState<TrackId>("web");
  const [selectedAddons, setSelectedAddons] = useState<AddonId[]>(["motion"]);
  const [draggingAddon, setDraggingAddon] = useState<AddonId | null>(null);
  const [dropActive, setDropActive] = useState(false);
  const [locked, setLocked] = useState(false);
  const [estimateRef, setEstimateRef] = useState("");
  const [toast, setToast] = useState("");
  const [reelIndex, setReelIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [reelProgress, setReelProgress] = useState(0);
  const [expandedProject, setExpandedProject] = useState<string | null>(null);
  const [caseStudy, setCaseStudy] = useState<Project | null>(null);
  const [openFaq, setOpenFaq] = useState(0);
  const [clock, setClock] = useState("--:--:--");
  const [form, setForm] = useState({ name: "", contact: "", service: "Web Development", details: "" });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const lenisRef = useRef<Lenis | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const rackRef = useRef<HTMLDivElement>(null);
  const rackDrag = useRef({ active: false, startX: 0, startScroll: 0, moved: false });
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const modalCloseRef = useRef<HTMLButtonElement>(null);

  const notify = useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 3600);
  }, []);

  const handleCoreProgress = useCallback((value: number) => setLoadProgress(value), []);
  const handleCoreReady = useCallback(() => setCoreReady(true), []);

  useEffect(() => {
    const timer = setTimeout(() => setMinimumLoadMet(true), 850);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!coreReady || !minimumLoadMet) return;
    const timer = setTimeout(() => setIntroComplete(true), 650);
    return () => clearTimeout(timer);
  }, [coreReady, minimumLoadMet]);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduceMotion) {
      const lenis = new Lenis({ duration: 1.05, smoothWheel: true, wheelMultiplier: 0.9, touchMultiplier: 1.15 });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      const update = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(update);
      gsap.ticker.lagSmoothing(0);
      return () => {
        gsap.ticker.remove(update);
        lenis.destroy();
        lenisRef.current = null;
      };
    }
  }, []);

  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const context = gsap.context(() => {
      if (!reduceMotion) {
        gsap.to(".hero-watermark", { xPercent: -15, scale: 1.16, ease: "none", scrollTrigger: { trigger: "#home", start: "top top", end: "bottom top", scrub: 0.6 } });
        gsap.to(".hero-copy", { y: -85, opacity: 0.18, scale: 0.96, ease: "none", scrollTrigger: { trigger: "#home", start: "35% top", end: "bottom top", scrub: 0.6 } });
        gsap.to(".hero-side-note", { y: -160, rotate: -90, ease: "none", scrollTrigger: { trigger: "#home", start: "top top", end: "bottom top", scrub: 0.6 } });
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
          gsap.fromTo(element, { y: 64, opacity: 0, rotateX: 5, transformOrigin: "50% 100%" }, {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.9,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: element, start: "top 88%", toggleActions: "play none none reverse" },
          });
        });
        gsap.fromTo(".service-card", { y: 70, opacity: 0, clipPath: "inset(0 0 100% 0)" }, {
          y: 0,
          opacity: 1,
          clipPath: "inset(0 0 0% 0)",
          stagger: 0.09,
          duration: 0.8,
          ease: "power3.out",
          clearProps: "transform,opacity,clipPath",
          scrollTrigger: { trigger: ".service-grid", start: "top 82%", once: true },
        });
        gsap.fromTo(".process-card", { x: 100, opacity: 0, rotateY: -8 }, {
          x: 0,
          opacity: 1,
          rotateY: 0,
          stagger: 0.16,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".process-grid", start: "top 82%", once: true },
        });
        gsap.fromTo(".archive-rack", { rotateX: 12, x: 100, opacity: 0.25 }, {
          rotateX: 0,
          x: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: { trigger: "#work", start: "top 88%", end: "top 28%", scrub: 0.6 },
        });
        gsap.fromTo(".process-line-fill", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".process-grid", start: "top 75%", end: "bottom 65%", scrub: 0.6 } });
      }
    });
    const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 350);
    return () => {
      clearTimeout(refreshTimer);
      context.revert();
    };
  }, []);

  useEffect(() => {
    if (!introComplete || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const context = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: "power4.out" } });
      timeline
        .fromTo(".hero-kicker", { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55 })
        .fromTo(".hero-title .line > span", { yPercent: 115, rotate: 2 }, { yPercent: 0, rotate: 0, stagger: 0.09, duration: 1.05 }, "-=.25")
        .fromTo(".hero-description", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, "-=.55")
        .fromTo(".hero-actions", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, "-=.55")
        .fromTo(".hero-proof", { opacity: 0 }, { opacity: 1, duration: 0.6 }, "-=.35");
    });
    return () => context.revert();
  }, [introComplete]);

  useEffect(() => {
    const sections = navItems.map(([, id]) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: "-22% 0px -58%", threshold: [0, 0.1, 0.35] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateClock = () => setClock(new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Karachi", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).format(new Date()));
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!caseStudy) return;
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    lenisRef.current?.stop();
    modalCloseRef.current?.focus();
    const handleModalKeys = (event: KeyboardEvent) => {
      if (event.key === "Escape") setCaseStudy(null);
      if (event.key === "Tab") {
        const focusable = Array.from(document.querySelectorAll<HTMLElement>(".case-modal button, .case-modal a[href]")).filter((element) => !element.hasAttribute("disabled"));
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    window.addEventListener("keydown", handleModalKeys);
    return () => {
      document.body.style.overflow = previousOverflow;
      lenisRef.current?.start();
      window.removeEventListener("keydown", handleModalKeys);
      previousFocus?.focus();
    };
  }, [caseStudy]);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenisRef.current?.stop();
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      lenisRef.current?.start();
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  useEffect(() => {
    const raw = localStorage.getItem("sio-locked-estimate");
    if (!raw) return;
    try {
      const saved = JSON.parse(raw);
      if (tracks.some((track) => track.id === saved.track) && Array.isArray(saved.addons)) {
        setSelectedTrack(saved.track);
        setSelectedAddons(saved.addons.filter((id: AddonId) => addons.some((addon) => addon.id === id)));
        setEstimateRef(saved.reference || "SIO-SAVED");
        setLocked(true);
      }
    } catch {
      localStorage.removeItem("sio-locked-estimate");
    }
  }, []);

  useEffect(() => {
    if (serviceFilter === "All Services") return;
    const visible = services.filter((service) => service.category === serviceFilter);
    if (!visible.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    requestAnimationFrame(() => gsap.fromTo(".service-card", { opacity: 0, y: 24, scale: 0.98 }, { opacity: 1, y: 0, scale: 1, duration: 0.45, stagger: 0.055, ease: "power3.out", clearProps: "transform,opacity,clipPath" }));
  }, [serviceFilter]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const context = gsap.context(() => {
      gsap.fromTo(".reel-phone", { opacity: 0.25 }, { opacity: 1, duration: 0.55, ease: "power2.out", clearProps: "opacity" });
      gsap.fromTo(".reel-information > *", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.045, ease: "power3.out", clearProps: "transform,opacity" });
    });
    return () => context.revert();
  }, [reelIndex]);

  useEffect(() => () => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
  }, []);

  const goTo = useCallback((id: string) => {
    setMenuOpen(false);
    lenisRef.current?.start();
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) lenisRef.current.scrollTo(target, { offset: id === "home" ? 0 : -72, duration: 1.25 });
    else target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, []);

  const anchor = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    goTo(id);
  };

  const currentTrack = tracks.find((track) => track.id === selectedTrack)!;
  const total = currentTrack.price + selectedAddons.reduce((sum, id) => sum + (addons.find((addon) => addon.id === id)?.price || 0), 0);
  const timeline = !selectedAddons.includes("rush") ? currentTrack.timeline : ({
    web: "1.5–3 weeks · priority sprint",
    saas: "3–6 weeks · priority sprint",
    brand: "1–2 weeks · priority sprint",
    seo: "Priority onboarding · 5–7 days",
    content: "Priority production schedule",
  }[selectedTrack]);

  const toggleAddon = useCallback((id: AddonId) => {
    if (locked) return;
    setSelectedAddons((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }, [locked]);

  const loadService = (service: Service) => {
    setSelectedTrack(service.track);
    setSelectedAddons([...new Set(service.addons)]);
    setLocked(false);
    localStorage.removeItem("sio-locked-estimate");
    setEstimateRef("");
    const track = tracks.find((item) => item.id === service.track);
    if (track) setForm((current) => ({ ...current, service: track.name }));
    goTo("estimator");
    notify(`${service.title} loaded into your blueprint. Adjust any line before sending.`);
  };

  const lockEstimate = () => {
    if (locked) {
      setLocked(false);
      setEstimateRef("");
      localStorage.removeItem("sio-locked-estimate");
      notify("Estimate unlocked. Your previous selections are still here.");
      return;
    }
    const reference = `SIO-${new Date().toISOString().slice(2, 10).replace(/-/g, "")}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    setEstimateRef(reference);
    setLocked(true);
    localStorage.setItem("sio-locked-estimate", JSON.stringify({ track: selectedTrack, addons: selectedAddons, total, timeline, reference }));
    setForm((current) => ({ ...current, service: currentTrack.name }));
    notify(`${reference} saved on this device. Send it to the studio when you are ready.`);
  };

  const estimateMessage = () => {
    const selectedNames = selectedAddons.length ? selectedAddons.map((id) => addons.find((addon) => addon.id === id)!).map((addon) => `- ${addon.name}: ${money(addon.price)}`).join("\n") : "- No technical add-ons selected";
    return `Hello Solutions Inside Out,\n\nI would like to discuss this project blueprint.\n\nCORE TRACK\n${currentTrack.name}: from ${money(currentTrack.price)}\n\nTECHNICAL ADD-ONS\n${selectedNames}\n\nESTIMATED INVESTMENT: ${money(total)} PKR\nTURNAROUND: ${timeline}\n${estimateRef ? `ESTIMATE REF: ${estimateRef}\n` : ""}\nIncluded: free preliminary code audit + 30-day post-launch support.\n\nPlease let me know the next available discovery call.`;
  };

  const sendEstimate = () => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(estimateMessage())}`, "_blank", "noopener,noreferrer");
  };

  const scrollRack = (direction: number) => {
    const rack = rackRef.current;
    if (!rack) return;
    const distance = Math.min(410, window.innerWidth * 0.82);
    rack.scrollBy({ left: direction * distance, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  const rackPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0 || !rackRef.current) return;
    rackDrag.current = { active: true, startX: event.clientX, startScroll: rackRef.current.scrollLeft, moved: false };
    rackRef.current.setPointerCapture(event.pointerId);
    rackRef.current.classList.add("is-dragging");
  };

  const rackPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const rack = rackRef.current;
    if (!rack || !rackDrag.current.active) return;
    const distance = event.clientX - rackDrag.current.startX;
    if (Math.abs(distance) > 5) rackDrag.current.moved = true;
    if (rackDrag.current.moved) {
      event.preventDefault();
      rack.scrollLeft = rackDrag.current.startScroll - distance;
    }
  };

  const rackPointerEnd = (event: React.PointerEvent<HTMLDivElement>) => {
    const rack = rackRef.current;
    if (!rack || !rackDrag.current.active) return;
    rackDrag.current.active = false;
    rack.classList.remove("is-dragging");
    if (rack.hasPointerCapture(event.pointerId)) rack.releasePointerCapture(event.pointerId);
    window.setTimeout(() => { rackDrag.current.moved = false; }, 100);
  };

  const changeReel = (direction: number) => {
    videoRef.current?.pause();
    setPlaying(false);
    setReelProgress(0);
    setReelIndex((current) => (current + direction + reels.length) % reels.length);
  };

  const selectReel = (index: number) => {
    videoRef.current?.pause();
    setPlaying(false);
    setReelProgress(0);
    setReelIndex(index);
  };

  const togglePlayback = async () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      try {
        await video.play();
      } catch {
        notify("Your browser blocked playback. Tap the reel once more to play.");
      }
    } else video.pause();
  };

  const validateInquiry = () => {
    const errors: Record<string, string> = {};
    if (form.name.trim().length < 2) errors.name = "Please enter your name.";
    if (form.contact.trim().length < 5) errors.contact = "Add a valid email or WhatsApp number.";
    if (form.details.trim().length < 20) errors.details = "Tell us a little more (at least 20 characters).";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const inquiryText = () => `Hello Solutions Inside Out,\n\nName: ${form.name}\nEmail / WhatsApp: ${form.contact}\nService needed: ${form.service}\n\nProject details:\n${form.details}\n\n${estimateRef ? `Saved estimate: ${estimateRef} (${money(total)})` : "I would like to arrange a strategy call."}`;

  const sendInquiry = (channel: "whatsapp" | "email") => {
    if (!validateInquiry()) {
      notify("Please complete the highlighted fields before sending.");
      return;
    }
    if (channel === "whatsapp") window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(inquiryText())}`, "_blank", "noopener,noreferrer");
    else window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Project inquiry — ${form.service} — ${form.name}`)}&body=${encodeURIComponent(inquiryText())}`;
  };

  const submitInquiry = (event: FormEvent) => {
    event.preventDefault();
    sendInquiry("whatsapp");
  };

  const filteredServices = useMemo(() => serviceFilter === "All Services" ? services : services.filter((service) => service.category === serviceFilter), [serviceFilter]);
  const filteredProjects = useMemo(() => projectFilter === "All Projects" ? projects : projects.filter((project) => project.category === projectFilter), [projectFilter]);
  const activeReel = reels[reelIndex];
  const loaderLeaving = coreReady && minimumLoadMet;

  return (
    <div className="site-shell">
      {!introComplete && (
        <div className={`loader ${loaderLeaving ? "is-leaving" : ""}`} role="status" aria-live="polite">
          <div className="loader-grid" />
          <div className="loader-center">
            <BrandMark />
            <div className="loader-wordmark">SOLUTIONS <span>INSIDE OUT</span></div>
            <p>ASSEMBLING DIGITAL ARCHITECTURE</p>
            <div className="loader-track"><i style={{ transform: `scaleX(${loadProgress / 100})` }} /></div>
            <div className="loader-meta"><span>CORE / KARACHI / PK</span><b>{String(loadProgress).padStart(3, "0")}%</b></div>
          </div>
        </div>
      )}

      <header className="navbar">
        <div className="nav-inner">
          <a className="brand" href="#home" onClick={(event) => anchor(event, "home")} aria-label="Solutions Inside Out home">
            {/* <BrandMark /> */}
            <img src={brandMark} alt="brand mark" className="logo"/ >
            <span>SOLUTIONS<small>INSIDE OUT</small></span>
          </a>
          <nav className={`nav-links ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
            <div className="mobile-nav-heading"><span>NAVIGATION / 07</span><button onClick={() => setMenuOpen(false)} aria-label="Close navigation"><Icon name="close" /></button></div>
            {navItems.map(([label, id], index) => <a key={id} href={`#${id}`} onClick={(event) => anchor(event, id)} className={activeSection === id ? "active" : ""}><span>0{index + 1}</span>{label}</a>)}
            <div className="mobile-nav-foot">Karachi, Pakistan · Working worldwide</div>
          </nav>
          <div className="nav-actions">
            <div className="availability"><i />Available for Q3/Q4</div>
            <a href="#contact" className="button button-small button-primary" onClick={(event) => anchor(event, "contact")}>Start Project <Icon name="arrow" size={15} /></a>
            <button className="menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-label="Open navigation"><Icon name={menuOpen ? "close" : "menu"} /></button>
          </div>
        </div>
      </header>
      {menuOpen && <button className="nav-scrim" onClick={() => setMenuOpen(false)} aria-label="Close navigation overlay" />}

      <main>
        <div id="core-story">
          <CoreCanvas onProgress={handleCoreProgress} onReady={handleCoreReady} />

          <section className="hero" id="home">
            <div className="hero-watermark" aria-hidden="true">INSIDE<br />OUT</div>
            <div className="hero-grid" aria-hidden="true" />
            <div className="container hero-container">
              <div className="hero-copy">
                <div className="hero-kicker"><span className="kicker-index">SIO / 2026</span><span>Karachi-born. Globally engineered.</span></div>
                <h1 className="hero-title">
                  <span className="line"><span>We engineer</span></span>
                  <span className="line"><span>digital <em>gravity.</em></span></span>
                  <span className="line line-small"><span>Built to pull growth inward.</span></span>
                </h1>
                <p className="hero-description">High-converting web engineering, scalable SaaS, search growth and viral video production—one senior team turning ambitious ideas into measurable momentum.</p>
                <div className="hero-actions">
                  <a href="#estimator" className="button button-primary button-large" onClick={(event) => anchor(event, "estimator")}>Build your estimate <Icon name="arrow" /></a>
                  <a href="#contact" className="button button-ghost button-large" onClick={(event) => anchor(event, "contact")}>Book a strategy call <span className="button-dot" /></a>
                </div>
                <div className="hero-proof"><div className="proof-avatars"><span>UI</span><span>DEV</span><span>SEO</span><span>FILM</span></div><p><b>One integrated studio.</b><br />Strategy to shipped, without handoff gaps.</p></div>
              </div>
              <div className="hero-side-note"><span>SCROLL TO DECONSTRUCT</span><i /></div>
            </div>
            <div className="hero-bottom container"><span>24.8607° N / 67.0011° E</span><div className="scroll-cue"><i /><span>Scroll to explore</span></div><span>SOFTWARE × GROWTH × MEDIA</span></div>
          </section>

          <section className="metrics-section" aria-label="Studio metrics">
            <div className="container metrics-strip" data-reveal>
              <Metric value={50} suffix="+" label="Completed projects" />
              <Metric value={99.8} decimals={1} suffix="%" label="Client satisfaction" />
              <Metric value={14} prefix="Rs " suffix=" Crore+" label="Client revenue growth" />
              <Metric value={10} suffix="+" label="Monetised media channels" />
            </div>
          </section>

          <section className="marquee-section" aria-label="Technology stack">
            <ul className="sr-only">{technologies.map((tech) => <li key={tech}>{tech}</li>)}</ul>
            <div className="marquee-row" aria-hidden="true"><div className="marquee-track">{[...technologies, ...technologies].map((tech, index) => <span key={`${tech}-${index}`}>{tech}<i /></span>)}</div></div>
            <div className="marquee-row marquee-reverse" aria-hidden="true"><div className="marquee-track">{[...technologies.slice().reverse(), ...technologies.slice().reverse()].map((tech, index) => <span key={`${tech}-${index}`}>{tech}<i /></span>)}</div></div>
          </section>

          <section className="section services-section" id="services">
            <div className="container">
              <div className="section-heading services-heading" data-reveal>
                <div><SectionLabel index="01">FULL-SPECTRUM CAPABILITIES</SectionLabel><h2>One team.<br /><em>Every growth layer.</em></h2></div>
                <p>Specialists where it matters. Integrated where it counts. Choose a capability or assemble a cross-functional blueprint around your next business milestone.</p>
              </div>
              <div className="filter-tabs service-filters" role="tablist" aria-label="Filter services" data-reveal>
                {serviceCategories.map((category) => <button key={category} role="tab" aria-selected={serviceFilter === category} className={serviceFilter === category ? "active" : ""} onClick={() => setServiceFilter(category)}>{category}<span>{category === "All Services" ? services.length : services.filter((service) => service.category === category).length}</span></button>)}
              </div>
              <div className="service-grid">
                {filteredServices.map((service) => (
                  <article className="service-card" key={service.id}>
                    <div className="service-card-top"><span className="service-number">{service.number}</span><span className="service-category">{service.category}</span><i className="service-orbit" /></div>
                    <h3>{service.title}</h3>
                    <p>{service.summary}</p>
                    <div className="service-outcome"><span>THE OUTCOME</span>{service.outcome}</div>
                    <ul className="deliverable-list">{service.deliverables.map((item) => <li key={item}><Icon name="check" size={14} />{item}</li>)}</ul>
                    <div className="tool-tags">{service.tools.map((tool) => <span key={tool}>{tool}</span>)}</div>
                    <button className="load-blueprint" onClick={() => loadService(service)}>Load into Blueprint <Icon name="plus" size={16} /></button>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="section process-section" id="process">
            <div className="container process-container">
              <div className="section-heading process-heading" data-reveal>
                <div><SectionLabel index="02">THE AGENCY BLUEPRINT</SectionLabel><h2>Less theatre.<br /><em>More traction.</em></h2></div>
                <p>A visible four-stage system with named outputs, weekly proof and no mystery between the kickoff call and production launch.</p>
              </div>
              <div className="process-grid">
                <div className="process-line"><i className="process-line-fill" /></div>
                {processSteps.map((step) => (
                  <article className="process-card" key={step.number}>
                    <div className="process-number">{step.number}<span>{step.duration}</span></div>
                    <h3>{step.title}</h3><p>{step.summary}</p>
                    <ul>{step.deliverables.map((item) => <li key={item}><span />{item}</li>)}</ul>
                  </article>
                ))}
              </div>

              <div className="founder-review-grid">
                <div className="reviews-column">
                  <div className="subsection-heading" data-reveal><SectionLabel index="03">PARTNER SIGNAL</SectionLabel><h3>Trusted beyond<br />the handover.</h3></div>
                  <div className="testimonial-stack">
                    {testimonials.map((testimonial, index) => <figure className="testimonial" key={testimonial.company} data-reveal><div className="quote-mark">“</div><blockquote>{testimonial.quote}</blockquote><figcaption><span className="client-monogram">{testimonial.company.slice(0, 2).toUpperCase()}</span><div><b>{testimonial.company}</b><span>{testimonial.name} · {testimonial.service}</span></div><small>0{index + 1}</small></figcaption></figure>)}
                  </div>
                </div>
                <aside className="founder-card" data-reveal>
                  <div className="founder-scan" aria-hidden="true"><span>DI</span><i /><i /><div className="scan-line" /></div>
                  <div className="founder-status"><i />DIRECT FOUNDER ACCESS</div>
                  <h3>Daniyal Irfan</h3><p className="founder-role">Founder & Principal Engineer</p>
                  <p className="founder-bio">“I stay close to the work—from the first architecture decision to the final performance pass. You get straight answers, visible progress and a product built around the result, not the trend.”</p>
                  <div className="founder-location"><Icon name="location" size={16} />Karachi, Pakistan <span>UTC+5</span></div>
                  <div className="founder-actions"><a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Daniyal, I would like to discuss a project with Solutions Inside Out.")}`} target="_blank" rel="noreferrer" className="button button-primary">Message Daniyal <Icon name="whatsapp" size={16} /></a><a href={`mailto:${EMAIL}`} className="icon-button" aria-label="Email Daniyal Irfan"><Icon name="mail" /></a></div>
                </aside>
              </div>
            </div>
          </section>
{/* Team Members Section */}
<section className="section team-section" id="team">
  <div className="container team-container">
    <div className="section-heading team-heading" data-reveal>
      <div>
        <SectionLabel index="04">ENGINEERING & OPERATIONS</SectionLabel>
        <h2>
          Core talent.<br />
          <em>Direct impact.</em>
        </h2>
      </div>
      <p>
        Dedicated specialists driving front-of-screen performance and mission-critical financial software architectures.
      </p>
    </div>

    <div className="team-grid">
      {/* Member 1: Shahzaib Faisal */}
      <article className="team-card" data-reveal>
        <div className="team-scan" aria-hidden="true">
          <span>SF</span>
          <i />
          <i />
          <div className="scan-line" />
        </div>

        <div className="team-status">
          <i /> ACTIVE CADRE
        </div>

        <h3>Shahzaib Faisal</h3>
        <p className="team-role">Junior Website Developer</p>
        
        <p className="team-bio">
          “Focused on translating complex system designs into lightweight, responsive, and GPU-friendly web interfaces with clean semantic code and zero runtime bloat.”
        </p>

        <div className="tool-tags team-tags">
          <span>Next.js</span>
          <span>React</span>
          <span>CSS Architecture</span>
          <span>TypeScript</span>
          <span>Responsive UI</span>
        </div>

        <div className="team-location">
          <Icon name="location" size={14} />
          Karachi, Pakistan <span>UTC+5</span>
        </div>

        <div className="team-actions">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Shahzaib, I would like to discuss frontend development.")}`}
            target="_blank"
            rel="noreferrer"
            className="button button-ghost team-btn"
          >
            Connect <Icon name="arrow-right" size={14} />
          </a>
        </div>
      </article>

      {/* Member 2: Hamza Ahmed */}
      <article className="team-card" data-reveal>
        <div className="team-scan" aria-hidden="true">
          <span>HA</span>
          <i />
          <i />
          <div className="scan-line" />
        </div>

        <div className="team-status">
          <i /> FISCAL ARCHITECTURE
        </div>

        <h3>Hamza Ahmed</h3>
        <p className="team-role">Core Finance App Manager</p>
        
        <p className="team-bio">
          “Managing transactional integrity, cashflow engines, and finance-related app infrastructures to ensure institutional-grade precision and regulatory readiness.”
        </p>

        <div className="tool-tags team-tags">
          <span>Fintech Engines</span>
          <span>Fiscal Workflows</span>
          <span>Data Integrity</span>
          <span>Compliance</span>
          <span>Operations</span>
        </div>

        <div className="team-location">
          <Icon name="location" size={14} />
          Karachi, Pakistan <span>UTC+5</span>
        </div>

        <div className="team-actions">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Hamza, I would like to inquire about finance app systems.")}`}
            target="_blank"
            rel="noreferrer"
            className="button button-ghost team-btn"
          >
            Connect <Icon name="arrow-right" size={14} />
          </a>
        </div>
      </article>
      {/* Member 3: new entry Faizan Farooqi */}
        <article className="team-card" data-reveal>
        <div className="team-scan" aria-hidden="true">
          <span>FF</span>
          <i />
          <i />
          <div className="scan-line" />
        </div>

        <div className="team-status">
          <i /> FISCAL ARCHITECTURE
        </div>

        <h3>Faizan Farooqi</h3>
        <p className="team-role">Markeing Head</p>
        
        <p className="team-bio">
          “Manage the overall marketing strategy—turning brand positioning, campaigns, budgets, and team execution into measurable growth and revenue”
        </p>

        <div className="tool-tags team-tags">
        <span>Growth Engines</span>
<span>Customer Acquisition</span>
<span>Brand Authority</span>
<span>Conversion Optimization</span>
<span>Revenue Operations</span>
        </div>

        <div className="team-location">
          <Icon name="location" size={14} />
          Karachi, Pakistan <span>UTC+5</span>
        </div>

        <div className="team-actions">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Faizan, I would like to inquire about Marketing.")}`}
            target="_blank"
            rel="noreferrer"
            className="button button-ghost team-btn"
          >
            Connect <Icon name="arrow-right" size={14} />
          </a>
        </div>
      </article>
    </div>
  </div>
</section>
          <section className="section media-section" id="content">
            <div className="media-glow" aria-hidden="true" />
            <div className="container">
              <div className="section-heading media-heading" data-reveal>
                <div><SectionLabel index="04">VIRAL MEDIA STUDIO</SectionLabel><h2>Attention is earned<br /><em>frame by frame.</em></h2></div>
                <p>Short-form Facebook and YouTube production built as a learning system: sharper hooks, deliberate retention and publishing feedback that informs the next cut.</p>
              </div>
              <div className="reel-console" data-reveal>
                <div className="reel-stage">
                  <div className="reel-phone">
                    <video
                      key={activeReel.id}
                      ref={videoRef}
                      src={activeReel.video}
                      poster={activeReel.poster}
                      muted={muted}
                      playsInline
                      preload="metadata"
                      onPlay={() => setPlaying(true)}
                      onPause={() => setPlaying(false)}
                      onEnded={() => { setPlaying(false); setReelProgress(100); }}
                      onTimeUpdate={(event) => { const video = event.currentTarget; setReelProgress(video.duration ? (video.currentTime / video.duration) * 100 : 0); }}
                      onClick={togglePlayback}
                      aria-label={`${activeReel.label} video reel`}
                    />
                    <div className="reel-vignette" />
                    <div className="reel-ui-top"><span>SIO / REEL_{activeReel.index}</span><span>9:16</span></div>
                    <button className={`reel-play ${playing ? "is-playing" : ""}`} onClick={togglePlayback} aria-label={playing ? "Pause reel" : "Play reel"}><Icon name={playing ? "pause" : "play"} size={25} /></button>
                    <div className="reel-caption"><small>{activeReel.label}</small><b>{activeReel.title}</b></div>
                    <button className="reel-mute" onClick={() => setMuted((value) => !value)} aria-label={muted ? "Unmute reel" : "Mute reel"}><Icon name={muted ? "mute" : "volume"} size={16} /></button>
                    <div className="reel-video-progress"><i style={{ width: `${reelProgress}%` }} /></div>
                  </div>
                  <div className="reel-shadow-phone" aria-hidden="true" />
                </div>
                <div className="reel-information" aria-live="polite">
                  <div className="reel-count"><span>{activeReel.index}</span> / 03</div>
                  <p className="reel-label">{activeReel.label}</p>
                  <h3>{activeReel.title}</h3><p>{activeReel.description}</p>
                  <div className="reel-stats">{activeReel.stats.map((stat) => <span key={stat}><i />{stat}</span>)}</div>
                  <div className="reel-controls"><button onClick={() => changeReel(-1)} aria-label="Previous reel"><Icon name="arrow" className="flip" /></button><button className="reel-next" onClick={() => changeReel(1)}>Next reel <Icon name="arrow" /></button></div>
                  <a className="footage-credit" href={activeReel.creditUrl} target="_blank" rel="noreferrer">{activeReel.credit} <Icon name="external" size={12} /></a>
                </div>
              </div>
              <div className="reel-filmstrip">{reels.map((reel, index) => <button key={reel.id} onClick={() => selectReel(index)} className={index === reelIndex ? "active" : ""} aria-label={`Show reel ${index + 1}: ${reel.label}`}><img src={reel.poster} alt="" /><span>0{index + 1}</span><i /></button>)}</div>
            </div>
          </section>

          {/* <section className="section work-section" id="work">
            <div className="container">
              <div className="section-heading work-heading" data-reveal>
                <div><SectionLabel index="05">SELECTED ARCHIVE</SectionLabel><h2>Work that lives<br /><em>beyond the launch.</em></h2></div>
                <p>Commerce, operations and booking systems designed around real user behaviour. Hover a sleeve to separate the stack, tap to expand, or open the complete case notes.</p>
              </div>
              <div className="work-toolbar" data-reveal>
                <div className="filter-tabs" role="tablist" aria-label="Filter projects">{projectCategories.map((category) => <button key={category} role="tab" aria-selected={projectFilter === category} className={projectFilter === category ? "active" : ""} onClick={() => { setProjectFilter(category); setExpandedProject(null); }}>{category}<span>{category === "All Projects" ? projects.length : projects.filter((project) => project.category === category).length}</span></button>)}</div>
                <div className="rack-navigation"><span className="rack-instruction">DRAG TO BROWSE / TAP TO EXPAND</span><div className="rack-controls"><button onClick={() => scrollRack(-1)} aria-label="Previous projects"><Icon name="arrow" className="flip" size={15} /></button><button onClick={() => scrollRack(1)} aria-label="Next projects"><Icon name="arrow" size={15} /></button></div></div>
              </div>
              <div
                className="archive-rack"
                ref={rackRef}
                onPointerDown={rackPointerDown}
                onPointerMove={rackPointerMove}
                onPointerUp={rackPointerEnd}
                onPointerCancel={rackPointerEnd}
                onClickCapture={(event) => { if (rackDrag.current.moved) { event.preventDefault(); event.stopPropagation(); rackDrag.current.moved = false; } }}
              >
                {filteredProjects.map((project, index) => (
                  <article className={`project-sleeve ${expandedProject === project.id ? "is-expanded" : ""}`} key={project.id} style={{ "--rack-index": index } as React.CSSProperties}>
                    <button className="project-cover" onClick={() => setExpandedProject((current) => current === project.id ? null : project.id)} aria-expanded={expandedProject === project.id}>
                      <ProjectVisual type={project.visual} />
                      <div className="project-cover-meta"><span>{project.type}</span><span>{project.year}</span></div>
                      <div className="project-title-row"><h3>{project.name}</h3><span className="project-expand"><Icon name={expandedProject === project.id ? "close" : "plus"} /></span></div>
                    </button>
                    <div className="project-details">
                      <p>{project.summary}</p>
                      <div className="project-metric"><b>{project.metric}</b><span>{project.metricLabel}</span></div>
                      <div className="tool-tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                      <div className="project-card-actions"><button onClick={() => setCaseStudy(project)}>Full case notes <Icon name="arrow" size={15} /></button>{project.link && <a href={project.link} target="_blank" rel="noreferrer" aria-label={`Launch ${project.name} website`}><Icon name="external" size={16} /></a>}</div>
                    </div>
                  </article>
                ))}
              </div>
              <div className="archive-footer"><span>{String(filteredProjects.length).padStart(2, "0")} PROJECTS IN VIEW</span><i /><span>PUBLIC LAUNCH LINKS SHOWN WHERE VERIFIED</span></div>
            </div>
          </section> */}
          {/* workstation added */}
                              <section className="section work-section" id="work">
            <div className="container">
              {/* Section Heading */}
              <div className="section-heading work-heading" data-reveal>
                <div>
                  <SectionLabel index="05">SELECTED ARCHIVE</SectionLabel>
                  <h2>
                    Work that lives<br />
                    <em>beyond the launch.</em>
                  </h2>
                </div>
                <p>
                  Commerce, operations and booking systems designed around real user behaviour.
                  Hover a sleeve to separate the stack, tap to expand, or open verified live deployments.
                </p>
              </div>

              {/* Toolbar & Category Filters */}
              <div className="work-toolbar" data-reveal>
                <div className="filter-tabs" role="tablist" aria-label="Filter projects">
                  {projectCategories.map((category) => (
                    <button
                      key={category}
                      role="tab"
                      aria-selected={projectFilter === category}
                      className={projectFilter === category ? "active" : ""}
                      onClick={() => {
                        setProjectFilter(category);
                        setExpandedProject(null);
                      }}
                    >
                      {category}
                      <span>
                        {category === "All Projects"
                          ? projects.length
                          : projects.filter((project) => project.category === category).length}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="rack-navigation">
                  <span className="rack-instruction">DRAG TO BROWSE / TAP TO EXPAND</span>
                  <div className="rack-controls">
                    <button onClick={() => scrollRack(-1)} aria-label="Previous projects">
                      <Icon name="arrow" className="flip" size={15} />
                    </button>
                    <button onClick={() => scrollRack(1)} aria-label="Next projects">
                      <Icon name="arrow" size={15} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Interactive Archive Carousel */}
              <div
                className="archive-rack"
                ref={rackRef}
                onPointerDown={(e) => {
                  // Prevent carousel drag if clicking on links or action buttons
                  const target = e.target as HTMLElement;
                  if (target.closest("a, button.action-btn, .project-card-actions")) {
                    return;
                  }
                  rackPointerDown(e);
                }}
                onPointerMove={rackPointerMove}
                onPointerUp={rackPointerEnd}
                onPointerCancel={rackPointerEnd}
                onClickCapture={(event) => {
                  // Only swallow click if user genuinely dragged the carousel
                  if (rackDrag.current.moved) {
                    event.preventDefault();
                    event.stopPropagation();
                    rackDrag.current.moved = false;
                  }
                }}
              >
                {filteredProjects.map((project, index) => (
                  <article
                    className={`project-sleeve ${expandedProject === project.id ? "is-expanded" : ""}`}
                    key={project.id}
                    style={{ "--rack-index": index } as React.CSSProperties}
                  >
                    <div className="project-cover-wrap">
                      <button
                        type="button"
                        className="project-cover"
                        onClick={() =>
                          setExpandedProject((current) => (current === project.id ? null : project.id))
                        }
                        aria-expanded={expandedProject === project.id}
                      >
                        {/* Live Website Preview or Fallback Graphic */}
                        {project.visual === "live-preview" && project.link ? (
                          <div className="project-art site-preview-art">
                            {/* Browser Top Chrome */}
                            <div className="preview-browser-chrome">
                              <div className="preview-browser-dots">
                                <i />
                                <i />
                                <i />
                              </div>

                              {/* Direct Clickable Domain Link */}
                              <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="preview-browser-address"
                                title={`Open ${project.link}`}
                                onPointerDown={(e) => e.stopPropagation()}
                                onClick={(e) => e.stopPropagation()}
                              >
                                <span>{project.link.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
                                <Icon name="external" size={10} />
                              </a>

                              {/* Direct Clickable Live Badge */}
                              <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="preview-live-badge"
                                title="Launch live site in new tab"
                                onPointerDown={(e) => e.stopPropagation()}
                                onClick={(e) => e.stopPropagation()}
                              >
                                LIVE ↗
                              </a>
                            </div>

                            {/* GPU Accelerated Viewport */}
                            <div className="site-preview-viewport">
                              <img
                                src={`https://s0.wp.com/mshots/v1/${encodeURIComponent(project.link)}?w=1280`}
                                alt={`${project.name} preview`}
                                className="site-preview-fallback"
                                loading="lazy"
                              />
                              <iframe
                                src={project.link}
                                title={`${project.name} Webpage`}
                                className="site-preview-iframe"
                                loading="lazy"
                                tabIndex={-1}
                                aria-hidden="true"
                              />
                              <div className="site-preview-shield" />
                            </div>
                          </div>
                        ) : (
                          <ProjectVisual type={project.visual} />
                        )}

                        <div className="project-cover-meta">
                          <span>{project.type}</span>
                          <span>{project.year}</span>
                        </div>

                        <div className="project-title-row">
                          <h3>{project.name}</h3>
                          <span className="project-expand">
                            <Icon name={expandedProject === project.id ? "close" : "plus"} />
                          </span>
                        </div>
                      </button>
                    </div>

                    {/* Expanded Project Details */}
                    <div className="project-details">
                      <p>{project.summary}</p>

                      <div className="project-metric">
                        <b>{project.metric}</b>
                        <span>{project.metricLabel}</span>
                      </div>

                      <div className="tool-tags">
                        {project.stack.map((item) => (
                          <span key={item}>{item}</span>
                        ))}
                      </div>

                      <div className="project-card-actions">
                        <button
                          type="button"
                          className="action-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            setCaseStudy(project);
                          }}
                          onPointerDown={(e) => e.stopPropagation()}
                        >
                          Full case notes <Icon name="arrow" size={15} />
                        </button>

                        {project.link && (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-live-link"
                            aria-label={`Launch ${project.name} website`}
                            onPointerDown={(e) => e.stopPropagation()}
                            onClick={(e) => e.stopPropagation()}
                          >
                            {/* <span>Open Site</span> */}
                            <Icon name="external" size={14} />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              <div className="archive-footer">
                <span>{String(filteredProjects.length).padStart(2, "0")} PROJECTS IN VIEW</span>
                <i />
                <span>PUBLIC LAUNCH LINKS SHOWN WHERE VERIFIED</span>
              </div>
            </div>
          </section>
        </div>

        <section className="section estimator-section" id="estimator">
          <div className="estimator-grid-bg" aria-hidden="true" />
          <div className="container">
            <div className="section-heading estimator-heading" data-reveal>
              <div><SectionLabel index="06">PROJECT BLUEPRINT WORKSPACE</SectionLabel><h2>Shape the scope.<br /><em>See the investment.</em></h2></div>
              <p>No forms disappearing into a void. Configure a real starting scope, calculate the PKR range instantly and send the exact same breakdown to our studio.</p>
            </div>
            <div className="estimator-workspace" data-reveal>
              <div className="estimator-config">
                <div className="workspace-top"><div><span>CONFIGURATION CONSOLE</span><b>01 / SELECT CORE TRACK</b></div><span className={`save-state ${locked ? "locked" : ""}`}><i />{locked ? `${estimateRef} · SAVED LOCALLY` : "LIVE WORKING DRAFT"}</span></div>
                <fieldset className="track-selector" disabled={locked}>
                  <legend className="sr-only">Choose your core service</legend>
                  {tracks.map((track) => <label className={`track-card ${selectedTrack === track.id ? "selected" : ""}`} key={track.id}><input type="radio" name="track" value={track.id} checked={selectedTrack === track.id} onChange={() => setSelectedTrack(track.id)} /><span className="track-code">{track.code}</span><span className="track-copy"><b>{track.name}</b><small>{track.note}</small></span><span className="track-price"><small>FROM</small><b>{money(track.price)}</b><i>{track.timeline}</i></span><span className="radio-indicator"><i /></span></label>)}
                </fieldset>
                <div className="addon-heading"><div><span>02 / TECHNICAL ADD-ONS</span><b>Drag tiles into your blueprint</b></div><small>OR TAP TO TOGGLE</small></div>
                <div className="addon-grid">
                  {addons.map((addon) => {
                    const selected = selectedAddons.includes(addon.id);
                    return <button
                      key={addon.id}
                      className={`addon-tile ${selected ? "selected" : ""} ${draggingAddon === addon.id ? "is-dragging" : ""}`}
                      draggable={!locked}
                      disabled={locked}
                      onClick={() => toggleAddon(addon.id)}
                      onDragStart={(event) => { setDraggingAddon(addon.id); event.dataTransfer.setData("text/sio-addon", addon.id); event.dataTransfer.effectAllowed = "copy"; }}
                      onDragEnd={() => { setDraggingAddon(null); setDropActive(false); }}
                      aria-pressed={selected}
                    ><span className="addon-grip"><Icon name="grip" size={17} /></span><span className="addon-code">{addon.code}</span><b>{addon.name}</b><small>{addon.short}</small><span className="addon-price">+{money(addon.price)}<i>{selected ? <Icon name="check" size={14} /> : <Icon name="plus" size={14} />}</i></span></button>;
                  })}
                </div>
                <p className="estimator-disclaimer">Planning estimate in PKR, excluding third-party licences, media spend and applicable taxes. Final scope is itemised after discovery.</p>
              </div>

              <aside
                className={`blueprint-receipt ${dropActive ? "drop-active" : ""} ${locked ? "is-locked" : ""}`}
                onDragOver={(event) => { if (!locked) { event.preventDefault(); event.dataTransfer.dropEffect = "copy"; setDropActive(true); } }}
                onDragLeave={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node)) setDropActive(false); }}
                onDrop={(event) => { event.preventDefault(); const id = (event.dataTransfer.getData("text/sio-addon") || draggingAddon) as AddonId; if (id && addons.some((addon) => addon.id === id) && !selectedAddons.includes(id)) toggleAddon(id); setDropActive(false); setDraggingAddon(null); if (id) notify(`${addons.find((addon) => addon.id === id)?.name} added to your blueprint.`); }}
              >
                <div className="receipt-accent" /><div className="receipt-top"><div><BrandMark /><span>PROJECT<br />BLUEPRINT</span></div><span>{estimateRef || "LIVE / DRAFT"}</span></div>
                <div className="drop-zone"><Icon name="plus" size={20} /><span>{dropActive ? "RELEASE TO ADD MODULE" : selectedAddons.length ? `${selectedAddons.length} MODULE${selectedAddons.length > 1 ? "S" : ""} ATTACHED · DROP TO ADD MORE` : "DRAG ADD-ONS INTO THIS BLUEPRINT"}</span></div>
                <div className="receipt-lines"><div><span>Core track</span><b>{currentTrack.name}</b></div><div><span>Base investment</span><b>{money(currentTrack.price)}</b></div>{selectedAddons.map((id) => { const addon = addons.find((item) => item.id === id)!; return <div className="receipt-addon" key={id}><span><i />{addon.name}</span><b>+{money(addon.price)}</b>{!locked && <button onClick={() => toggleAddon(id)} aria-label={`Remove ${addon.name}`}><Icon name="close" size={12} /></button>}</div>; })}{!selectedAddons.length && <div className="receipt-empty">No add-ons · a focused core build</div>}</div>
                <div className="receipt-total"><span>ESTIMATED INVESTMENT <small>PKR / STARTING SCOPE</small></span><b key={total}>{money(total)}</b></div>
                <div className="receipt-timeline"><Icon name="clock" /><div><span>ESTIMATED TURNAROUND</span><b>{timeline}</b></div></div>
                <div className="receipt-perks"><div><Icon name="check" size={15} /><span><b>Free preliminary code audit</b>Technical & conversion risk review</span></div><div><Icon name="shield" size={16} /><span><b>30-day support included</b>Post-launch defect & handover care</span></div></div>
                <button className="button button-ghost receipt-lock" onClick={lockEstimate}><Icon name="lock" size={16} />{locked ? "Unlock to edit" : "Lock in estimate"}</button>
                <button className="button button-primary receipt-send" onClick={sendEstimate}>Send exact breakdown <Icon name="whatsapp" size={17} /></button>
                <p className="receipt-note">Locking saves this configuration in your browser only. WhatsApp opens with your breakdown pre-filled; nothing is sent without your action.</p>
              </aside>
            </div>
          </div>
        </section>

        <section className="section faq-section" id="faq">
          <div className="container faq-layout">
            <div className="faq-intro" data-reveal><SectionLabel index="07">CLEAR BEFORE COMMITMENT</SectionLabel><h2>Good questions.<br /><em>Straight answers.</em></h2><p>Still weighing scope or fit? Bring the awkward questions to a direct strategy call with Daniyal.</p><a className="text-link" href="#contact" onClick={(event) => anchor(event, "contact")}>Ask something specific <Icon name="arrow" size={16} /></a></div>
            <div className="faq-list" data-reveal>{faqs.map((faq, index) => <article className={`faq-item ${openFaq === index ? "open" : ""}`} key={faq.question}><button onClick={() => setOpenFaq(openFaq === index ? -1 : index)} aria-expanded={openFaq === index} aria-controls={`faq-answer-${index}`}><span>0{index + 1}</span><b>{faq.question}</b><i><Icon name="plus" /></i></button><div className="faq-answer" id={`faq-answer-${index}`}><div><p>{faq.answer}</p></div></div></article>)}</div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="contact-orb" aria-hidden="true" />
          <div className="container">
            <div className="contact-heading" data-reveal><SectionLabel index="08">OPEN A PROJECT CHANNEL</SectionLabel><h2>Your next move<br />starts <em>inside out.</em></h2><p>Share the goal, the constraint and where you are stuck. You will reach a technical founder—not a sales queue.</p></div>
            <div className="contact-grid">
              <div className="contact-aside" data-reveal>
                <div className="contact-availability"><i /><div><b>Q3/Q4 project slots are open</b><span>Typical reply within one business day</span></div></div>
                <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" className="contact-direct"><span><Icon name="whatsapp" />WHATSAPP DIRECT</span><b>+92 334 3808790</b><Icon name="arrow" /></a>
                <a href={`mailto:${EMAIL}`} className="contact-direct"><span><Icon name="mail" />EMAIL THE STUDIO</span><b>{EMAIL}</b><Icon name="arrow" /></a>
                <div className="nda-badge"><Icon name="shield" size={26} /><div><b>Your idea stays yours.</b><p>NDA-friendly discovery. We only use the details you share to assess and discuss your project.</p></div></div>
                <div className="contact-clock"><span>KARACHI / UTC+5</span><b>{clock}</b><small>Local studio time · Remote worldwide</small></div>
              </div>
              <form className="inquiry-form" onSubmit={submitInquiry} noValidate data-reveal>
                <div className="form-top"><span>STRATEGY CALL REQUEST</span><span>SECURE / NDA FRIENDLY</span></div>
                <div className={`field ${formErrors.name ? "has-error" : ""}`}><label htmlFor="name">01 / Your name</label><input id="name" name="name" autoComplete="name" value={form.name} onChange={(event) => { setForm({ ...form, name: event.target.value }); setFormErrors({ ...formErrors, name: "" }); }} placeholder="How should we address you?" />{formErrors.name && <small>{formErrors.name}</small>}</div>
                <div className={`field ${formErrors.contact ? "has-error" : ""}`}><label htmlFor="contact-info">02 / Email or WhatsApp</label><input id="contact-info" name="contact" autoComplete="email" value={form.contact} onChange={(event) => { setForm({ ...form, contact: event.target.value }); setFormErrors({ ...formErrors, contact: "" }); }} placeholder="you@company.com or +92…" />{formErrors.contact && <small>{formErrors.contact}</small>}</div>
                <div className="field"><label htmlFor="service">03 / Service needed</label><div className="select-wrap"><select id="service" name="service" value={form.service} onChange={(event) => setForm({ ...form, service: event.target.value })}>{tracks.map((track) => <option key={track.id}>{track.name}</option>)}<option>Not sure — help me scope it</option></select><Icon name="chevron" size={16} /></div></div>
                <div className={`field ${formErrors.details ? "has-error" : ""}`}><label htmlFor="details">04 / Project details</label><textarea id="details" name="details" rows={4} value={form.details} onChange={(event) => { setForm({ ...form, details: event.target.value }); setFormErrors({ ...formErrors, details: "" }); }} placeholder="What are you building, what is not working today, and what would a great outcome look like?" />{formErrors.details && <small>{formErrors.details}</small>}<span className="character-count">{form.details.length} CHARACTERS</span></div>
                {estimateRef && <div className="attached-estimate"><Icon name="check" size={15} />Saved estimate {estimateRef} · {money(total)} will be attached to your message.</div>}
                <div className="form-actions"><button className="button button-primary" type="submit">Send via WhatsApp <Icon name="whatsapp" size={17} /></button><button className="button button-ghost" type="button" onClick={() => sendInquiry("email")}>Send via Email <Icon name="mail" size={16} /></button></div>
                <p className="form-honesty">These actions open your own WhatsApp or email app with the inquiry pre-filled. You stay in control of sending.</p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-top"><a className="brand footer-brand" href="#home" onClick={(event) => anchor(event, "home")}>
            {/* <BrandMark /> */}
            <img src={brandMark} alt="brand mark" className="logo"/ >
          <span>SOLUTIONS<small>INSIDE OUT</small></span></a><p>Software, growth and media systems<br />engineered from the inside out.</p><button className="back-top" onClick={() => goTo("home")}><span>BACK TO TOP</span><Icon name="arrowUp" /></button></div>
          <div className="footer-watermark" aria-hidden="true">SIO</div>
          <div className="footer-bottom"><span>© {new Date().getFullYear()} Solutions Inside Out. Karachi, Pakistan.</span><div><a href="#services" onClick={(event) => anchor(event, "services")}>Capabilities</a><a href="#work" onClick={(event) => anchor(event, "work")}>Archive</a><a href="#faq" onClick={(event) => anchor(event, "faq")}>FAQ</a></div><span className="footer-live"><i />STUDIO CLOCK {clock} PKT</span></div>
        </div>
      </footer>

      {caseStudy && (
        <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setCaseStudy(null); }}>
          <section className="case-modal" role="dialog" aria-modal="true" aria-labelledby="case-title">
            <button ref={modalCloseRef} className="modal-close" onClick={() => setCaseStudy(null)} aria-label="Close case study"><Icon name="close" /></button>
            <div className="case-modal-visual"><ProjectVisual type={caseStudy.visual} /><div className="case-modal-visual-meta"><span>{caseStudy.category}</span><span>{caseStudy.year} / ARCHIVE</span></div></div>
            <div className="case-modal-content"><SectionLabel index={caseStudy.id.toUpperCase()}>PROJECT CASE NOTES</SectionLabel><h2 id="case-title">{caseStudy.name}</h2><p className="case-type">{caseStudy.type}</p><p className="case-summary">{caseStudy.summary}</p><div className="case-narrative"><div><span>THE CHALLENGE</span><p>{caseStudy.challenge}</p></div><div><span>THE SYSTEM</span><p>{caseStudy.solution}</p></div></div><div className="case-features"><span>DELIVERED MODULES</span><ul>{caseStudy.features.map((feature) => <li key={feature}><Icon name="check" size={14} />{feature}</li>)}</ul></div><div className="tool-tags">{caseStudy.stack.map((item) => <span key={item}>{item}</span>)}</div><div className="case-modal-actions">{caseStudy.link ? <a className="button button-primary" href={caseStudy.link} target="_blank" rel="noreferrer">Launch live website <Icon name="external" size={16} /></a> : <a className="button button-primary" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hello Daniyal, I would like a private walkthrough of the ${caseStudy.name} project.`)}`} target="_blank" rel="noreferrer">Request private walkthrough <Icon name="whatsapp" size={16} /></a>}<span>{caseStudy.availability}</span></div></div>
          </section>
        </div>
      )}

      <div className={`toast ${toast ? "show" : ""}`} role="status" aria-live="polite"><span><Icon name="check" size={16} /></span>{toast}<button onClick={() => setToast("")} aria-label="Dismiss notification"><Icon name="close" size={14} /></button></div>
    </div>
  );
}
