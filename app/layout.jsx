import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = {
  metadataBase: new URL("https://solutionsinsideout.com"),
  title: {
    default: "Solutions Inside Out | Digital Agency",
    template: "%s | Solutions Inside Out",
  },
  description:
    "Solutions Inside Out is a premium digital agency building futuristic websites, brand systems, automation, and growth solutions.",
  keywords: [
    "Solutions Inside Out",
    "Digital Agency",
    "Web Design",
    "Branding",
    "SEO",
    "Automation",
    "Next.js Agency",
  ],
  openGraph: {
    title: "Solutions Inside Out",
    description:
      "Premium digital agency for futuristic websites, branding, automation, and growth.",
    url: "https://solutionsinsideout.com",
    siteName: "Solutions Inside Out",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Solutions Inside Out",
    description:
      "Premium digital agency for futuristic websites, branding, automation, and growth.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}