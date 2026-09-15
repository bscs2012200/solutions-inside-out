"use client";

import { useState, useEffect } from "react";
import { ArrowUpRight, ArrowUp, Clock, Globe2, ShieldCheck, Mail, Phone } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

const socialLinks = [
  {
    name: "LinkedIn",
    href: "#",
    svg: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
        <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V24h-4V8zm7.5 0h3.8v2.2h.1c.5-1 1.9-2.2 4-2.2 4.3 0 5.1 2.8 5.1 6.5V24h-4v-8.4c0-2 0-4.6-2.8-4.6s-3.2 2.2-3.2 4.4V24H8V8z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/solutions.io/",
    svg: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
        <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm0 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm4.75-3.25a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/solutionsiopak",
    svg: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
        <path d="M14 8h3V4h-3c-3.3 0-5 2-5 5v3H6v4h3v8h4v-8h3.2l.8-4H13V9c0-.7.3-1 1-1z" />
      </svg>
    ),
  },
  {
    name: "X",
    href: "#",
    svg: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
        <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-5-7.2L6.2 22H3.1l7.3-8.4L2.8 2h6.4l4.5 6.5L18.9 2zm-1.1 18h1.7L8.2 3.9H6.4L17.8 20z" />
      </svg>
    ),
  },
];

export default function Footer() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options = {
        timeZone: "Asia/Karachi",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      };
      setTime(now.toLocaleTimeString("en-US", options));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#030305] text-white">
      {/* Glow highlight bar */}
      <div className="absolute top-0 left-1/2 h-[1px] w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-red-500/40 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 py-16 md:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Col */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <Image
                src="/assets/Picture1.png"
                alt="Logo"
                width={56}
                height={56}
                priority
                className="h-14 w-14 object-contain drop-shadow-[0_0_25px_rgba(220,38,38,0.4)]"
              />
              <div>
                <p className="text-base font-bold tracking-[0.25em] text-white">
                  SOLUTIONS
                </p>
                <p className="-mt-1 text-xs font-semibold tracking-[0.3em] text-red-500">
                  INSIDE OUT
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/60">
              High-performance digital engineering agency building world-class websites,
              scalable SaaS software, viral content strategies, and strategic brand systems.
            </p>

            {/* System Status & Time badges */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-400">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                All Systems Operational
              </div>

              {time && (
                <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-mono text-white/70">
                  <Clock size={13} className="text-red-400" />
                  <span>PK {time} (UTC+5)</span>
                </div>
              )}
            </div>

            {/* Social Icons */}
            <div className="mt-8 flex items-center gap-3">
              {socialLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  className="group flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-white/60 transition-all duration-300 hover:border-red-500/40 hover:bg-red-500/15 hover:text-red-400 hover:scale-110"
                >
                  {item.svg}
                </a>
              ))}
            </div>
          </div>

          {/* Links Col 1 */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.25em] text-white/40">
              Navigation
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/60">
              <li>
                <a href="#home" className="transition hover:text-red-400">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="transition hover:text-red-400">
                  Services
                </a>
              </li>
              <li>
                <a href="#estimator" className="transition hover:text-red-400">
                  Project Estimator
                </a>
              </li>
              <li>
                <a href="#content" className="transition hover:text-red-400">
                  Content Creation
                </a>
              </li>
              <li>
                <a href="#work" className="transition hover:text-red-400">
                  Featured Work
                </a>
              </li>
              <li>
                <a href="#process" className="transition hover:text-red-400">
                  Agency Process
                </a>
              </li>
            </ul>
          </div>

          {/* Links Col 2: Contact */}
          <div className="lg:col-span-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.25em] text-white/40">
              Get In Touch
            </h4>
            <div className="mt-4 space-y-3">
              <a
                href="mailto:solutionsio.pk@gmail.com"
                className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-3.5 text-sm text-white/80 transition hover:border-red-500/40 hover:bg-white/[0.06]"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
                  <Mail size={16} />
                </div>
                <div>
                  <p className="text-[10px] font-mono text-white/40 uppercase">
                    Email Inquiry
                  </p>
                  <p className="font-medium text-white group-hover:text-red-400 transition">
                    solutionsio.pk@gmail.com
                  </p>
                </div>
                <ArrowUpRight size={16} className="ml-auto text-white/40 group-hover:text-white" />
              </a>

              <a
                href="tel:+923343808790"
                className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-3.5 text-sm text-white/80 transition hover:border-red-500/40 hover:bg-white/[0.06]"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
                  <Phone size={16} />
                </div>
                <div>
                  <p className="text-[10px] font-mono text-white/40 uppercase">
                    Direct Call / WhatsApp
                  </p>
                  <p className="font-medium text-white group-hover:text-red-400 transition">
                    +92-334-3808790
                  </p>
                </div>
                <ArrowUpRight size={16} className="ml-auto text-white/40 group-hover:text-white" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-white/40 text-center sm:text-left">
            © {new Date().getFullYear()} Solutions Inside Out. Engineered for high impact.
          </p>

          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-white/80 transition hover:border-red-500/40 hover:bg-red-500/20 hover:text-white"
          >
            <span>Back to top</span>
            <ArrowUp size={14} className="transition-transform group-hover:-translate-y-1" />
          </button>
        </div>
      </div>
    </footer>
  );
}
