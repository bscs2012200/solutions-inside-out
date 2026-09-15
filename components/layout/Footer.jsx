"use client";

import { ArrowUpRight } from "lucide-react";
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

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-50px" }}
        className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-3 md:px-8"
      >
        <motion.div variants={itemVariants}>
          <Image
            src="/assets/Picture1.png"
            alt="Logo"
            width={90}
            height={90}
            priority
            className="h-20 w-20 object-contain drop-shadow-[0_0_25px_rgba(255,255,255,0.2)]"
          />

          <p className="mt-4 max-w-sm text-sm leading-6 text-white/55">
            Premium digital experiences, brand systems, websites, automation,
            and growth solutions built with strategy first.
          </p>

          <div className="mt-6 flex items-center gap-3">
            {socialLinks.map((item, i) => (
              <motion.a
                key={item.name}
                href={item.href}
                aria-label={item.name}
                initial={{ opacity: 0, scale: 0.7 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  delay: 0.3 + i * 0.08,
                  duration: 0.4,
                  type: "spring",
                  stiffness: 300,
                  damping: 20,
                }}
                whileHover={{
                  scale: 1.15,
                  y: -2,
                  transition: { duration: 0.2 },
                }}
                whileTap={{ scale: 0.9 }}
                className="group flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-white/50 transition duration-300 hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-400"
              >
                <span className="transition duration-300 group-hover:scale-110">
                  {item.svg}
                </span>
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.div variants={itemVariants}>
          <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-white/40">
            Company
          </h4>

          <div className="mt-4 flex flex-col gap-3 text-sm text-white/60">
            <a href="#services" className="transition-colors duration-200 hover:text-white">
              Services
            </a>
            <a href="#content" className="transition-colors duration-200 hover:text-white">
              Content Creation
            </a>
            <a href="#work" className="transition-colors duration-200 hover:text-white">
              Work
            </a>
            <a href="#process" className="transition-colors duration-200 hover:text-white">
              Process
            </a>
          </div>
        </motion.div>

        <motion.div variants={itemVariants}>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-white/40">
              Contact
            </h4>

            <div className="mt-4 flex flex-col gap-3">
              <a
                href="mailto:solutionsio.pk@gmail.com"
                className="inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-white"
              >
                solutionsio.pk@gmail.com
                <ArrowUpRight size={16} />
              </a>

              <a
                href="tel:+923343808790"
                className="inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-white"
              >
                +92-334-3808790
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Animated divider */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-7xl origin-center"
      >
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="py-5 text-center text-xs text-white/35"
      >
        © {new Date().getFullYear()} Solutions Inside Out. All rights reserved.
      </motion.div>
    </footer>
  );
}
