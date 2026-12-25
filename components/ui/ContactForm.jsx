"use client";

import { useState } from "react";
import { Send, Mail } from "lucide-react";
import { whatsappLink, CONTACT_EMAIL } from "@/lib/site";

const services = [
  "Web Development",
  "E-Commerce Store",
  "Software & SaaS",
  "Branding & UI/UX",
  "SEO & Digital Ads",
  "Content & Video",
  "Other",
];

/**
 * Inline lead-capture form. No backend needed: submitting composes a
 * WhatsApp message (primary channel for PK clients) with a mailto
 * fallback, so every inquiry actually reaches the team.
 */
export default function ContactForm() {
  const [form, setForm] = useState({ name: "", contact: "", service: services[0], message: "" });

  const composed = () =>
    `Hi Solutions Inside Out,\n\nName: ${form.name}\nContact: ${form.contact}\nService: ${form.service}\n\n${form.message}`;

  const inputCls =
    "h-12 w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 text-sm text-white outline-none transition-all duration-300 focus:border-red-500/50 focus:bg-white/[0.06]";
  const labelCls = "block text-[11px] font-mono uppercase tracking-wider text-white/50 mb-1.5 text-left";

  return (
    <form
      className="mx-auto mt-12 max-w-2xl space-y-4 text-left"
      onSubmit={(e) => {
        e.preventDefault();
        window.open(whatsappLink(composed()), "_blank", "noopener,noreferrer");
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className={labelCls}>Your Name</label>
          <input id="cf-name" required value={form.name} placeholder="e.g. Ahmed Raza"
            onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="cf-contact" className={labelCls}>Email or WhatsApp Number</label>
          <input id="cf-contact" required value={form.contact} placeholder="you@company.com / 03xx-xxxxxxx"
            onChange={(e) => setForm({ ...form, contact: e.target.value })} className={inputCls} />
        </div>
      </div>
      <div>
        <label htmlFor="cf-service" className={labelCls}>Service Needed</label>
        <select id="cf-service" value={form.service}
          onChange={(e) => setForm({ ...form, service: e.target.value })}
          className={`${inputCls} appearance-none [&>option]:bg-[#0a0a0d]`}>
          {services.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="cf-message" className={labelCls}>Project Details</label>
        <textarea id="cf-message" required rows={4} value={form.message}
          placeholder="Tell us about your project, goals, and timeline..."
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm text-white outline-none transition-all duration-300 focus:border-red-500/50 focus:bg-white/[0.06]" />
      </div>
      <div className="flex flex-wrap gap-3">
        <button type="submit"
          className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-red-600 to-rose-600 px-6 py-4 text-sm font-bold text-white shadow-[0_0_30px_rgba(220,38,38,0.3)] transition-all duration-300 hover:scale-[1.01]">
          <Send size={16} /> Send via WhatsApp
        </button>
        <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Project inquiry — ${form.service}`)}&body=${encodeURIComponent(composed())}`}
          className="flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-6 py-4 text-sm font-semibold text-white/90 transition hover:bg-white/10">
          <Mail size={16} /> Send via Email
        </a>
      </div>
    </form>
  );
}
