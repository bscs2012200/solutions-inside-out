import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/ui/WhatsAppFloat";
import { SITE_URL, CONTACT_EMAIL } from "@/lib/site";

const description =
  "Solutions Inside Out is a Karachi, Pakistan digital agency building high-converting websites, WooCommerce stores, SaaS platforms, and viral video content for brands worldwide.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Solutions Inside Out | Digital Agency in Karachi, Pakistan",
    template: "%s | Solutions Inside Out",
  },
  description,
  keywords: [
    "Solutions Inside Out",
    "Digital Agency Karachi",
    "Web Development Agency Pakistan",
    "WooCommerce Store Development",
    "SaaS Development",
    "Next.js Agency",
    "SEO Services Pakistan",
    "Video Production",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Solutions Inside Out | Digital Agency in Karachi, Pakistan",
    description,
    url: SITE_URL,
    siteName: "Solutions Inside Out",
    type: "website",
    locale: "en_PK",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Solutions Inside Out — Digital Agency & Software Studio, Karachi, Pakistan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Solutions Inside Out | Digital Agency in Karachi, Pakistan",
    description,
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Solutions Inside Out",
  description,
  url: SITE_URL,
  logo: `${SITE_URL}/assets/Picture1.png`,
  image: `${SITE_URL}/og-image.png`,
  email: CONTACT_EMAIL,
  telephone: "+92-334-3808790",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Karachi",
    addressCountry: "PK",
  },
  areaServed: "Worldwide",
  sameAs: [
    "https://www.facebook.com/solutionsiopak",
    "https://www.instagram.com/solutions.io/",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
