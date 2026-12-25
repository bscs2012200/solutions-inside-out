"use client";

import { useState } from "react";
import { X, CheckCircle2, Sparkles, Send } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const budgetRanges = [
  "$500 - $1,500",
  "$1,500 - $3,000",
  "$3,000 - $5,000",
  "$5,000+",
];

export default function ContactModal({ open, setOpen, prefilledData }) {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    budget: "$1,500 - $3,000",
    message: "",
  });

  // Apply calculator/service prefill when it changes (render-time
  // state adjustment, per React docs — avoids an effect cascade).
  const [lastPrefill, setLastPrefill] = useState(null);
  if (prefilledData && prefilledData !== lastPrefill) {
    setLastPrefill(prefilledData);
    if (prefilledData.service) {
      setFormData((prev) => ({
        ...prev,
        message: `Hi Solutions Inside Out team,\n\nI'm interested in ${
          prefilledData.service
        } (Estimated budget: $${
          prefilledData.estimate
            ? prefilledData.estimate.toLocaleString()
            : "custom"
        }).\n\nHere are details about my project: `,
      }));
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const combinedMessage = `[Budget: ${formData.budget}]\n\n${formData.message}`;

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: combinedMessage,
        }),
      });

      if (res.ok) {
        setSubmitted(true);
        setTimeout(() => {
          setSubmitted(false);
          setFormData({
            name: "",
            email: "",
            budget: "$1,500 - $3,000",
            message: "",
          });
          setOpen(false);
        }, 3000);
      } else {
        alert("Submission failed. Please try again or email us directly.");
      }
    } catch (err) {
      alert("Something went wrong. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="contact-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[999] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-xl rounded-[32px] border border-white/10 bg-[#0a0a0d] p-6 sm:p-8 shadow-[0_0_90px_rgba(220,38,38,0.2)]"
          >
            <button
              aria-label="Close contact form"
              onClick={() => setOpen(false)}
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/50 transition hover:bg-white/15 hover:text-white"
            >
              <X size={18} />
            </button>

            {submitted ? (
              <div className="py-12 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 mb-4">
                  <CheckCircle2 size={36} />
                </div>
                <h3 className="text-2xl font-bold text-white">Message Delivered!</h3>
                <p className="mt-2 text-sm text-white/60">
                  Thank you for reaching out. Our strategy team will review your inquiry
                  and respond within 12 hours.
                </p>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-3.5 py-1 text-xs font-semibold text-red-400 w-fit mb-2">
                  <Sparkles size={14} /> Start A Conversation
                </div>
                <h2 className="text-2xl font-bold text-white sm:text-3xl">
                  Let’s Build Something Exceptional
                </h2>
                <p className="mt-1 text-xs text-white/50">
                  Tell us about your project goals and we will craft a tailored execution roadmap.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label htmlFor="cm-name" className="block text-[11px] font-mono uppercase tracking-wider text-white/50 mb-1.5">
                      Your Name
                    </label>
                    <input
                      id="cm-name"
                      type="text"
                      placeholder="e.g. Sarah Jenkins"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="h-12 w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 text-sm text-white outline-none transition-all duration-300 focus:border-red-500/50 focus:bg-white/[0.06]"
                    />
                  </div>

                  <div>
                    <label htmlFor="cm-email" className="block text-[11px] font-mono uppercase tracking-wider text-white/50 mb-1.5">
                      Work Email
                    </label>
                    <input
                      id="cm-email"
                      type="email"
                      placeholder="sarah@company.com"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="h-12 w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 text-sm text-white outline-none transition-all duration-300 focus:border-red-500/50 focus:bg-white/[0.06]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-white/50 mb-1.5">
                      Estimated Investment Budget
                    </label>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {budgetRanges.map((b) => (
                        <button
                          type="button"
                          key={b}
                          onClick={() => setFormData({ ...formData, budget: b })}
                          className={`rounded-xl border py-2 text-center text-xs transition-all ${
                            formData.budget === b
                              ? "border-red-500 bg-red-500/20 font-semibold text-white"
                              : "border-white/10 bg-white/[0.02] text-white/60 hover:bg-white/5"
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="cm-message" className="block text-[11px] font-mono uppercase tracking-wider text-white/50 mb-1.5">
                      Project Details
                    </label>
                    <textarea
                      id="cm-message"
                      placeholder="Describe your vision, goals, and target launch timeframe..."
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="w-full rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm text-white outline-none transition-all duration-300 focus:border-red-500/50 focus:bg-white/[0.06]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-red-600 to-rose-600 font-bold text-white shadow-[0_0_30px_rgba(220,38,38,0.3)] transition-all duration-300 hover:scale-[1.01] hover:shadow-[0_0_40px_rgba(220,38,38,0.5)] disabled:opacity-60"
                  >
                    {loading ? (
                      <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    ) : (
                      <>
                        <span>Submit Project Proposal</span>
                        <Send size={16} />
                      </>
                    )}
                  </button>

                  <a
                    href={`https://wa.me/923343808790?text=${encodeURIComponent(`Hi Solutions Inside Out, I'm ${formData.name || "..."}. Budget: ${formData.budget}. ${formData.message}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 font-bold text-emerald-400 transition-all duration-300 hover:bg-emerald-500/20"
                  >
                    Or Send via WhatsApp
                  </a>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}