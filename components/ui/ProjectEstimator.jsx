"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calculator,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Clock,
  Layers,
  Zap,
} from "lucide-react";

const serviceOptions = [
  {
    id: "web-dev",
    name: "Web Development",
    basePrice: 1200,
    time: "2-4 Weeks",
    desc: "Custom Next.js website with high-performance UI & SEO",
  },
  {
    id: "software",
    name: "Software & SaaS",
    basePrice: 2800,
    time: "4-8 Weeks",
    desc: "Full-stack scalable web app or enterprise platform",
  },
  {
    id: "branding",
    name: "Branding & UI/UX",
    basePrice: 800,
    time: "1-3 Weeks",
    desc: "Visual identity, design system & Figma prototypes",
  },
  {
    id: "marketing",
    name: "SEO & Digital Ads",
    basePrice: 600,
    time: "Monthly Growth",
    desc: "Full-funnel campaign, organic growth & audit",
  },
  {
    id: "content",
    name: "Content & Video",
    basePrice: 900,
    time: "Flexible Pack",
    desc: "High-retention Reels, YouTube edits & management",
  },
];

const scopeAddons = [
  { id: "cms", name: "Custom CMS & Admin Panel", price: 400 },
  { id: "animations", name: "3D & Advanced Micro-animations", price: 350 },
  { id: "payments", name: "E-Commerce & Payment Gateway", price: 500 },
  { id: "seo-boost", name: "Pro SEO & Speed Optimization", price: 300 },
  { id: "priority", name: "Express Rush Delivery (2x Speed)", price: 600 },
];

export default function ProjectEstimator({ onOpenContact }) {
  const [selectedService, setSelectedService] = useState(serviceOptions[0]);
  const [selectedAddons, setSelectedAddons] = useState([]);

  const toggleAddon = (id) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const calculatedTotal =
    selectedService.basePrice +
    selectedAddons.reduce((sum, addonId) => {
      const found = scopeAddons.find((a) => a.id === addonId);
      return sum + (found ? found.price : 0);
    }, 0);

  return (
    <div className="relative mx-auto w-full max-w-5xl rounded-[32px] border border-white/10 bg-gradient-to-b from-white/[0.04] to-black/80 p-6 backdrop-blur-2xl md:p-10 shadow-[0_0_80px_rgba(220,38,38,0.08)]">
      {/* Top Header */}
      <div className="mb-8 flex flex-col items-start justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-3.5 py-1 text-xs font-semibold text-red-400">
            <Calculator size={14} /> Interactive Cost Calculator
          </div>
          <h3 className="mt-2 text-2xl font-bold text-white md:text-3xl">
            Estimate Your Project Scope & Investment
          </h3>
          <p className="mt-1 text-sm text-white/50">
            Select your requirements to receive an instant estimate & turnaround estimate.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-black/60 px-5 py-3 text-right">
          <p className="text-[11px] font-mono uppercase tracking-wider text-white/40">
            Estimated Investment
          </p>
          <p className="text-3xl font-extrabold text-red-500">
            ${calculatedTotal.toLocaleString()}
            <span className="text-xs font-normal text-white/40"> USD</span>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Step 1: Select Service */}
        <div className="lg:col-span-7">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-white/60">
            1. Select Core Service Category
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {serviceOptions.map((srv) => {
              const isSelected = selectedService.id === srv.id;
              return (
                <button
                  key={srv.id}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedService(srv)}
                  className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-300 ${
                    isSelected
                      ? "border-red-500 bg-red-500/10 shadow-[0_0_20px_rgba(220,38,38,0.15)]"
                      : "border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.05]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-base font-bold text-white">
                      {srv.name}
                    </span>
                    {isSelected && (
                      <CheckCircle2 size={18} className="text-red-500" />
                    )}
                  </div>
                  <p className="mt-2 text-xs text-white/60 line-clamp-2">
                    {srv.desc}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-2.5 text-[11px]">
                    <span className="font-mono text-red-400">
                      From ${srv.basePrice}
                    </span>
                    <span className="text-white/40">{srv.time}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Step 2: Select Addons */}
          <p className="mb-3 mt-8 text-xs font-semibold uppercase tracking-wider text-white/60">
            2. Recommended Technical Addons
          </p>
          <div className="space-y-2">
            {scopeAddons.map((addon) => {
              const isChecked = selectedAddons.includes(addon.id);
              return (
                <button
                  key={addon.id}
                  aria-pressed={isChecked}
                  onClick={() => toggleAddon(addon.id)}
                  className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition-all duration-200 ${
                    isChecked
                      ? "border-red-500/40 bg-red-500/5 text-white"
                      : "border-white/10 bg-white/[0.015] text-white/70 hover:bg-white/[0.04]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-5 w-5 items-center justify-center rounded-md border ${
                        isChecked
                          ? "border-red-500 bg-red-500 text-white"
                          : "border-white/30 bg-transparent"
                      }`}
                    >
                      {isChecked && <CheckCircle2 size={14} />}
                    </div>
                    <span className="text-sm font-medium">{addon.name}</span>
                  </div>
                  <span className="font-mono text-xs text-red-400">
                    +${addon.price}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Summary Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-black/90 p-6 lg:col-span-5">
          <div>
            <div className="flex items-center gap-2 border-b border-white/10 pb-4">
              <Zap size={18} className="text-red-500" />
              <h4 className="text-lg font-bold text-white">Project Blueprint</h4>
            </div>

            <div className="mt-4 space-y-3 text-xs">
              <div className="flex justify-between text-white/70">
                <span>Selected Service:</span>
                <span className="font-semibold text-white">
                  {selectedService.name}
                </span>
              </div>
              <div className="flex justify-between text-white/70">
                <span>Estimated Turnaround:</span>
                <span className="font-semibold text-red-400">
                  {selectedService.time}
                </span>
              </div>
              <div className="flex justify-between text-white/70">
                <span>Selected Addons:</span>
                <span className="font-semibold text-white">
                  {selectedAddons.length} Selected
                </span>
              </div>

              <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.02] p-3 text-[11px] text-white/50 space-y-1">
                <p className="flex items-center gap-1.5 text-white/80">
                  <ShieldCheck size={14} className="text-emerald-400" /> Free
                  Code Audit & Architecture Review
                </p>
                <p className="flex items-center gap-1.5 text-white/80">
                  <Clock size={14} className="text-cyan-400" /> 30-Day Post-Launch
                  Dedicated Support
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <button
              onClick={() =>
                onOpenContact &&
                onOpenContact({
                  service: selectedService.name,
                  estimate: calculatedTotal,
                })
              }
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-red-600 to-rose-600 px-6 py-4 text-sm font-bold text-white shadow-[0_0_30px_rgba(220,38,38,0.3)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_45px_rgba(220,38,38,0.5)] active:scale-[0.98]"
            >
              Lock In Estimate & Start <ArrowRight size={18} />
            </button>
            <a
              href={`https://wa.me/923343808790?text=${encodeURIComponent(`Hi Solutions Inside Out, I used your cost calculator: ${selectedService.name}, estimated $${calculatedTotal.toLocaleString()} USD, ${selectedAddons.length} add-on(s). I'd like to discuss this project.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 px-6 py-3.5 text-sm font-bold text-emerald-400 transition-all duration-300 hover:bg-emerald-500/20"
            >
              Send This Estimate on WhatsApp
            </a>
            <p className="mt-2 text-center text-[10px] text-white/40">
              No immediate payment required. Non-binding preliminary estimate.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
