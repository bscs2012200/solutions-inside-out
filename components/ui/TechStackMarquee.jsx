"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  Layout,
  Palette,
  Server,
  Zap,
  Smartphone,
  Shield,
  Search,
} from "lucide-react";

const techItems = [
  { name: "Next.js 16", category: "Framework", icon: Globe, color: "#ffffff" },
  { name: "React 19", category: "Frontend", icon: Code2, color: "#61dafb" },
  { name: "TypeScript", category: "Language", icon: Cpu, color: "#3178c6" },
  { name: "Tailwind CSS v4", category: "Styling", icon: Palette, color: "#38bdf8" },
  { name: "Framer Motion", category: "Animation", icon: Zap, color: "#e1567c" },
  { name: "Node.js", category: "Backend", icon: Server, color: "#22c55e" },
  { name: "GSAP", category: "FX & Scroll", icon: Layers, color: "#84cc16" },
  { name: "PostgreSQL", category: "Database", icon: Database, color: "#336791" },
  { name: "React Native", category: "Mobile", icon: Smartphone, color: "#61dafb" },
  { name: "SEO & Analytics", category: "Growth", icon: Search, color: "#a855f7" },
  { name: "UI/UX Design", category: "Product", icon: Layout, color: "#f43f5e" },
  { name: "Cloud & DevSec", category: "Infrastructure", icon: Shield, color: "#f59e0b" },
];

export default function TechStackMarquee() {
  return (
    <div className="relative w-full overflow-hidden bg-black/40 py-12 border-y border-white/5 backdrop-blur-md">
      {/* Gradient Fades for left & right sides */}
      <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-[#050505] to-transparent" />
      <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-[#050505] to-transparent" />

      <div className="mb-4 text-center">
        <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-red-500/80">
          Powered By Modern Engineering
        </span>
      </div>

      <div className="flex w-full overflow-hidden">
        <div className="flex shrink-0 animate-marquee space-x-6 items-center">
          {[...techItems, ...techItems].map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={`${item.name}-${index}`}
                className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-3.5 transition-all duration-300 hover:border-red-500/40 hover:bg-white/[0.08] hover:shadow-[0_0_25px_rgba(220,38,38,0.15)]"
              >
                <div
                  className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/5 transition-transform duration-300 group-hover:scale-110"
                  style={{ color: item.color }}
                >
                  <Icon size={18} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white transition-colors duration-200 group-hover:text-red-400">
                    {item.name}
                  </p>
                  <p className="text-[10px] font-mono text-white/40 uppercase tracking-wider">
                    {item.category}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex shrink-0 animate-marquee space-x-6 items-center" aria-hidden="true">
          {[...techItems, ...techItems].map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={`dup-${item.name}-${index}`}
                className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-3.5 transition-all duration-300 hover:border-red-500/40 hover:bg-white/[0.08] hover:shadow-[0_0_25px_rgba(220,38,38,0.15)]"
              >
                <div
                  className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/5 transition-transform duration-300 group-hover:scale-110"
                  style={{ color: item.color }}
                >
                  <Icon size={18} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white transition-colors duration-200 group-hover:text-red-400">
                    {item.name}
                  </p>
                  <p className="text-[10px] font-mono text-white/40 uppercase tracking-wider">
                    {item.category}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
