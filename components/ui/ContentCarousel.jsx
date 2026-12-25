"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Play, Film, ExternalLink, Sparkles, Video } from "lucide-react";

// Inline SVG Icon Components for Facebook and YouTube
const FacebookIcon = ({ className = "h-5 w-5 fill-current" }) => (
  <svg viewBox="0 0 24 24" className={className}>
    <path d="M14 8h3V4h-3c-3.3 0-5 2-5 5v3H6v4h3v8h4v-8h3.2l.8-4H13V9c0-.7.3-1 1-1z" />
  </svg>
);

const YoutubeIcon = ({ className = "h-5 w-5 fill-current" }) => (
  <svg viewBox="0 0 24 24" className={className}>
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

/**
 * SHOWCASE VIDEOS — edit here.
 * Facebook reel embeds show "Video unavailable" to logged-out visitors
 * (and break completely when a reel is deleted), so reels are shown as
 * thumbnail cards that link out to Facebook instead of iframes.
 * To add a reel: copy an entry, set `link` to the reel URL, and
 * optionally `thumbnail` to an image in /public/assets (e.g.
 * "/assets/reel-1.webp"). Without a thumbnail a branded play card shows.
 * Removed 2026-12-25: reel 990960046891744 (deleted/unavailable).
 */
export const defaultVideos = [
  {
    id: "fb-reel-1",
    title: "Bao's World — Facebook Reel",
    subtitle: "High-Engagement Short-Form Video",
    platform: "Facebook Reel",
    Icon: FacebookIcon,
    accent: "#1877F2",
    link: "https://www.facebook.com/reel/866788526296379/",
    thumbnail: "",
    isReelCard: true,
  },
  {
    id: "fb-reel-2",
    title: "Nature's Fury — Facebook Reel",
    subtitle: "Viral Content & Audience Engagement",
    platform: "Facebook Reel",
    Icon: FacebookIcon,
    accent: "#1877F2",
    link: "https://www.facebook.com/reel/4354714588076674/",
    thumbnail: "",
    isReelCard: true,
  },
  {
    id: "youtube-channel-highlight",
    title: "Personal Finance With Hamza",
    subtitle: "Long-form content & full video production",
    platform: "YouTube",
    Icon: YoutubeIcon,
    accent: "#FF0000",
    link: "https://www.youtube.com/@PersonalFinanceWithHamza",
    isChannelCard: true,
    description: "All videos conceptualized, scripted, filmed, and edited by Solutions Inside Out.",
  },
];

export default function ContentCarousel({ videos = defaultVideos }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? videos.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === videos.length - 1 ? 0 : prev + 1));
  };

  const currentVideo = videos[currentIndex];
  const IconComponent = currentVideo.Icon || Film;

  return (
    <div className="relative mx-auto w-full max-w-5xl">
      {/* Carousel Main Container */}
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-black/80 p-6 backdrop-blur-xl md:p-10">
        
        {/* Top Header inside Carousel */}
        <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-lg"
              style={{ backgroundColor: `${currentVideo.accent || "#ef4444"}` }}
            >
              <IconComponent className="h-5 w-5 fill-current text-white" />
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-white/50">
                {currentVideo.platform} • Video {currentIndex + 1} of {videos.length}
              </span>
              <h3 className="text-lg font-bold text-white md:text-xl">
                {currentVideo.title}
              </h3>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-2">
            <button
              onClick={prevSlide}
              aria-label="Previous video"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:bg-white/15 active:scale-95"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={nextSlide}
              aria-label="Next video"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:bg-white/15 active:scale-95"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Video Frame Display */}
        <div className="relative flex flex-col items-center justify-center min-h-[500px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentVideo.id}
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="flex flex-col items-center justify-center w-full"
            >
              {currentVideo.isReelCard ? (
                <a
                  href={currentVideo.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Watch ${currentVideo.title} on Facebook (opens in a new tab)`}
                  className="group relative flex aspect-[9/16] w-[267px] max-w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-[#1877F2]/30 via-black/70 to-black shadow-2xl"
                >
                  {currentVideo.thumbnail ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={currentVideo.thumbnail}
                      alt=""
                      className="absolute inset-0 h-full w-full object-cover"
                      onError={(e) => { e.currentTarget.style.display = "none"; }}
                    />
                  ) : null}
                  <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-[#1877F2] text-white shadow-lg shadow-[#1877F2]/40 transition group-hover:scale-110">
                    <Play size={28} className="ml-1 fill-current" />
                  </span>
                  <span className="relative z-10 mt-5 px-6 text-center text-sm font-semibold text-white">
                    Watch on Facebook
                  </span>
                  <span className="relative z-10 mt-1 flex items-center gap-1 text-xs text-white/60">
                    Opens in a new tab <ExternalLink size={12} />
                  </span>
                </a>
              ) : currentVideo.iframeSrc ? (
                <div className="relative rounded-2xl overflow-hidden border border-white/15 shadow-2xl bg-black flex justify-center items-center p-2">
                  <iframe
                    src={currentVideo.iframeSrc}
                    width={currentVideo.width || 267}
                    height={currentVideo.height || 476}
                    style={{ border: "none", overflow: "hidden", borderRadius: "12px" }}
                    scrolling="no"
                    frameBorder="0"
                    allowFullScreen={true}
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                    title={currentVideo.title}
                    className="max-w-full"
                  />
                </div>
              ) : currentVideo.isChannelCard ? (
                <div className="flex flex-col items-center text-center max-w-lg p-8 rounded-2xl border border-red-500/30 bg-gradient-to-b from-red-950/30 to-black/60 shadow-2xl">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-red-600 text-white shadow-lg mb-4">
                    <YoutubeIcon className="h-9 w-9 fill-current text-white" />
                  </div>
                  <h4 className="text-2xl font-bold text-white mb-2">
                    {currentVideo.title}
                  </h4>
                  <p className="text-sm text-white/70 mb-6">
                    {currentVideo.description}
                  </p>
                  <a
                    href={currentVideo.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-red-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-red-500 hover:scale-105"
                  >
                    Visit YouTube Channel <ExternalLink size={16} />
                  </a>
                </div>
              ) : (
                <div className="flex flex-col items-center text-center max-w-md p-8 rounded-2xl border border-dashed border-white/20 bg-white/[0.02]">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/10 text-white/60 mb-4">
                    <Play size={28} />
                  </div>
                  <h4 className="text-lg font-semibold text-white mb-2">
                    {currentVideo.title}
                  </h4>
                  <p className="text-xs text-white/50 mb-4">
                    {currentVideo.description}
                  </p>
                  <div className="rounded-lg bg-black/60 border border-white/10 px-4 py-2 text-[11px] font-mono text-white/70">
                    Replace item in `defaultVideos` array with your video iframe
                  </div>
                </div>
              )}

              {currentVideo.subtitle && (
                <p className="mt-4 text-xs font-medium text-white/60 text-center">
                  {currentVideo.subtitle}
                </p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Mobile Navigation Controls & Dots */}
        <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-4">
          <button
            onClick={prevSlide}
            aria-label="Previous slide"
            className="sm:hidden flex items-center gap-1 text-xs text-white/70 hover:text-white"
          >
            <ChevronLeft size={16} /> Prev
          </button>

          {/* Dots Indicator */}
          <div className="flex items-center justify-center gap-2 mx-auto">
            {videos.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  currentIndex === idx
                    ? "w-8 bg-red-500"
                    : "w-2.5 bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            aria-label="Next slide"
            className="sm:hidden flex items-center gap-1 text-xs text-white/70 hover:text-white"
          >
            Next <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
