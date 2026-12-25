# Pricing changed to PKR

All site pricing is now in Pakistani Rupees, using local-market round
figures (not a straight USD exchange-rate conversion). Web Development
is anchored at Rs 150,000; other services/add-ons keep their previous
relative ratios, rounded to the nearest Rs 5,000.

**Edit prices in one place: `lib/pricing.js`** — calculator services,
add-ons, contact-modal budget ranges, and the `formatPKR()` formatter
(`Rs 150,000`, en-PK grouping) all live there.

## Price table

### Services (calculator base, "starting from")
| Service | Was (USD) | Now (PKR) |
|---|---:|---:|
| Web Development | $1,200 | Rs 150,000 |
| Software & SaaS | $2,800 | Rs 350,000 |
| Branding & UI/UX | $800 | Rs 100,000 |
| SEO & Digital Ads | $600/mo | Rs 75,000/mo |
| Content & Video | $900 | Rs 110,000 |

### Add-ons
| Add-on | Was (USD) | Now (PKR) |
|---|---:|---:|
| Custom CMS & Admin Panel | $400 | Rs 50,000 |
| 3D & Advanced Micro-animations | $350 | Rs 45,000 |
| E-Commerce & Payment Gateway | $500 | Rs 60,000 |
| Pro SEO & Speed Optimization | $300 | Rs 40,000 |
| Express Rush Delivery | $600 | Rs 75,000 |

### Contact modal budget ranges
| Was | Now |
|---|---|
| $500 - $1,500 | Rs 50,000 - 150,000 |
| $1,500 - $3,000 | Rs 150,000 - 350,000 |
| $3,000 - $5,000 | Rs 350,000 - 750,000 |
| $5,000+ | Rs 750,000+ |

### Stat
"$5M+ Client Growth" → "Rs 14 Crore+ Client Growth" (approx. PKR
equivalent). This is still your claim to verify/defend — adjust or
remove in `app/page.jsx` (`statsData`) if needed.

## Files changed
- `lib/pricing.js` (new) — all prices + formatter
- `components/ui/ProjectEstimator.jsx` — imports pricing, Rs formatting,
  WhatsApp estimate message in PKR
- `components/ui/ContactModal.jsx` — PKR budget ranges, estimate prefill
- `app/page.jsx` — client-growth stat in PKR

Build and lint pass. Apply with:
`git apply solutions-inside-out-pkr-pricing.patch` then commit/push.

## Preview fixes (2026-12-25)
- Portfolio: only Khirad-O-Khaas had a preview image; Autopro.pk, BizFlow ERP and Urban Turf cards had none, so no preview showed. Added branded preview images (`public/assets/autopro.webp`, `bizflow-erp.webp`, `urban-turf.webp`) and wired them into `portfolioItems` in `app/page.jsx`. Replace any of them with a real screenshot later by overwriting the file (same name). Cards now have an accent-gradient fallback + onError hide, so a missing image never shows a broken icon.
- Reels: Facebook iframe embeds showed "Video unavailable" to logged-out visitors, and reel 990960046891744 is deleted/unavailable. Removed the deleted reel; the 2 surviving reels (Bao's World, Nature's Fury) are now thumbnail play-cards linking out to Facebook. Edit in `defaultVideos` in `components/ui/ContentCarousel.jsx` — paste new reel `link` and optional `thumbnail` image path there.
