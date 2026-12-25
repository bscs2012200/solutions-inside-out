// Central site config. When the custom domain is connected on Vercel,
// set NEXT_PUBLIC_SITE_URL=https://solutionsinsideout.com in Vercel env
// vars and redeploy — metadata, sitemap and robots all follow.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://solutions-inside-out.vercel.app";

export const WHATSAPP_NUMBER = "923343808790";
export const CONTACT_EMAIL = "solutionsio.pk@gmail.com";

export function whatsappLink(message) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
