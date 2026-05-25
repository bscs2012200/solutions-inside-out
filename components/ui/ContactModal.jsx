"use client";

import { useState } from "react";
import { X } from "lucide-react";

export default function ContactModal({ open, setOpen }) {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await fetch("/api/contact", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(formData),
      });

      if (res.ok) {
        alert("Message sent successfully!");

        setFormData({
          name: "",
          email: "",
          message: "",
        });

        setOpen(false);
      }
    } catch (err) {
      alert("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/70 backdrop-blur-md">
      <div className="relative w-full max-w-xl rounded-[32px] border border-white/10 bg-[#0a0a0a] p-8 shadow-[0_0_80px_rgba(220,38,38,0.15)]">
        <button
          onClick={() => setOpen(false)}
          className="absolute right-5 top-5 text-white/40 transition hover:text-white"
        >
          <X />
        </button>

        <h2 className="text-3xl font-bold text-white">
          Start Your Project
        </h2>

        <p className="mt-3 text-white/50">
          Tell us about your idea and we’ll get back to you.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <input
            type="text"
            placeholder="Your Name"
            required
            value={formData.name}
            onChange={(e) =>
              setFormData({
                ...formData,
                name: e.target.value,
              })
            }
            className="h-14 w-full rounded-2xl border border-white/10 bg-white/[0.03] px-5 text-white outline-none transition focus:border-red-500/40"
          />

          <input
            type="email"
            placeholder="Your Email"
            required
            value={formData.email}
            onChange={(e) =>
              setFormData({
                ...formData,
                email: e.target.value,
              })
            }
            className="h-14 w-full rounded-2xl border border-white/10 bg-white/[0.03] px-5 text-white outline-none transition focus:border-red-500/40"
          />

          <textarea
            placeholder="Project Details"
            required
            rows={5}
            value={formData.message}
            onChange={(e) =>
              setFormData({
                ...formData,
                message: e.target.value,
              })
            }
            className="w-full rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-white outline-none transition focus:border-red-500/40"
          />

          <button
            type="submit"
            disabled={loading}
            className="h-14 w-full rounded-2xl bg-red-600 font-semibold text-white transition hover:bg-red-500"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </div>
  );
}