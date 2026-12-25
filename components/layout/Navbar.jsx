"use client";

import { useState, useEffect } from "react";
import { Menu, X, ArrowRight, Sparkles } from "lucide-react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import Image from "next/image";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Estimator", href: "#estimator" },
  { label: "Content", href: "#content" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ onOpenContact }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 40);
  });

  // Track active section on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { threshold: 0.3, rootMargin: "-80px 0px 0px 0px" }
    );

    const sections = document.querySelectorAll("section[id]");
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed left-0 top-0 z-50 w-full transition-all duration-500"
    >
      <div
        className={`mx-auto transition-all duration-500 ${
          scrolled
            ? "mt-3 max-w-6xl rounded-full border border-white/10 bg-black/75 px-4 shadow-[0_8px_32px_rgba(0,0,0,0.5)] backdrop-blur-2xl"
            : "w-full border-b border-white/5 bg-black/40 px-6 backdrop-blur-xl"
        }`}
      >
        <nav className="flex h-20 items-center justify-between">
          <a href="#home" className="group flex items-center gap-3">
            <div className="relative">
              <Image
                src="/assets/Picture1.png"
                alt="Solutions Inside Out logo"
                width={44}
                height={44}
                priority
                className="h-11 w-11 object-contain drop-shadow-[0_0_20px_rgba(220,38,38,0.3)] transition-transform duration-300 group-hover:scale-110"
              />
            </div>
            <div>
              <p className="text-sm font-bold tracking-[0.25em] text-white">
                SOLUTIONS
              </p>
              <p className="-mt-1 text-[11px] font-medium tracking-[0.3em] text-red-500/80">
                INSIDE OUT
              </p>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden items-center gap-6 lg:flex">
            {navLinks.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.2 + i * 0.06,
                  duration: 0.4,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`relative px-2 py-1 text-xs font-medium tracking-wide transition-colors duration-300 ${
                  activeSection === link.href
                    ? "text-white"
                    : "text-white/60 hover:text-white"
                }`}
              >
                {link.label}
                {activeSection === link.href && (
                  <motion.span
                    layoutId="activeNav"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-gradient-to-r from-red-600 via-rose-500 to-red-400 shadow-[0_0_12px_rgba(220,38,38,0.8)]"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </motion.a>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="hidden items-center gap-4 md:flex">
            <div className="hidden xl:flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-medium text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Available for Q3/Q4
            </div>

            <motion.button
              onClick={() => onOpenContact && onOpenContact()}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, duration: 0.4 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative flex items-center gap-2 overflow-hidden rounded-full border border-red-500/40 bg-gradient-to-r from-red-600/20 via-red-500/10 to-transparent px-5 py-2.5 text-xs font-semibold text-white shadow-[0_0_20px_rgba(220,38,38,0.15)] transition-all duration-300 hover:border-red-500 hover:shadow-[0_0_30px_rgba(220,38,38,0.35)]"
            >
              <span>Start Project</span>
              <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpen(!open)}
            className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-white transition hover:bg-white/10 md:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-white/10 bg-black/95 px-6 py-6 backdrop-blur-2xl md:hidden"
          >
            <div className="flex flex-col gap-2">
              <div className="mb-2 flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400 w-fit">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                Available for Q3/Q4 Projects
              </div>

              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.3 }}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm transition-all duration-200 ${
                    activeSection === link.href
                      ? "bg-red-500/15 font-semibold text-white border border-red-500/30"
                      : "text-white/70 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowRight size={14} className="opacity-50" />
                </motion.a>
              ))}

              <button
                onClick={() => {
                  setOpen(false);
                  if (onOpenContact) onOpenContact();
                }}
                className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-red-600 font-semibold text-white shadow-lg transition active:scale-95"
              >
                Start Your Project <ArrowRight size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}