"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const backdropVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1 },
  exit: { opacity: 0 },
};

const modalVariants = {
  hidden: {
    opacity: 0,
    scale: 0.9,
    y: 30,
    filter: "blur(10px)",
  },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.06,
      delayChildren: 0.15,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.92,
    y: 20,
    filter: "blur(6px)",
    transition: {
      duration: 0.3,
      ease: [0.4, 0, 1, 1],
    },
  },
};

const fieldVariants = {
  hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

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

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="contact-backdrop"
          variants={backdropVariants}
          initial="hidden"
          animate="show"
          exit="exit"
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[999] flex items-center justify-center bg-black/70 backdrop-blur-md"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="show"
            exit="exit"
            className="relative w-full max-w-xl rounded-[32px] border border-white/10 bg-[#0a0a0a] p-8 shadow-[0_0_80px_rgba(220,38,38,0.15)]"
          >
            <motion.button
              onClick={() => setOpen(false)}
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="absolute right-5 top-5 text-white/40 transition hover:text-white"
            >
              <X />
            </motion.button>

            <motion.h2
              variants={fieldVariants}
              className="text-3xl font-bold text-white"
            >
              Start Your Project
            </motion.h2>

            <motion.p
              variants={fieldVariants}
              className="mt-3 text-white/50"
            >
              Tell us about your idea and we&apos;ll get back to you.
            </motion.p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <motion.div variants={fieldVariants}>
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
                  className="h-14 w-full rounded-2xl border border-white/10 bg-white/[0.03] px-5 text-white outline-none transition-all duration-300 focus:border-red-500/40 focus:shadow-[0_0_20px_rgba(220,38,38,0.08)]"
                />
              </motion.div>

              <motion.div variants={fieldVariants}>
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
                  className="h-14 w-full rounded-2xl border border-white/10 bg-white/[0.03] px-5 text-white outline-none transition-all duration-300 focus:border-red-500/40 focus:shadow-[0_0_20px_rgba(220,38,38,0.08)]"
                />
              </motion.div>

              <motion.div variants={fieldVariants}>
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
                  className="w-full rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-white outline-none transition-all duration-300 focus:border-red-500/40 focus:shadow-[0_0_20px_rgba(220,38,38,0.08)]"
                />
              </motion.div>

              <motion.div variants={fieldVariants}>
                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ scale: 1.02, boxShadow: "0 0 40px rgba(220,38,38,0.3)" }}
                  whileTap={{ scale: 0.98 }}
                  className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-red-600 font-semibold text-white transition-colors duration-300 hover:bg-red-500 disabled:opacity-60"
                >
                  {loading ? (
                    <span className="loading-spinner" />
                  ) : (
                    "Send Message"
                  )}
                </motion.button>
              </motion.div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}