import type { Metadata, Viewport } from "next";
import "./globals.css";
import { cormorant, dmSans, script } from "./fonts";
import { SmoothScroll } from "@/lib/lenis";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Cursor } from "@/components/motion/Cursor";
import { Preloader } from "@/components/layout/Preloader";
import { contact } from "@/content/site";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://posteandco.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Poste and Co | Brand, content and design studio, Mumbai",
    template: "%s | Poste and Co",
  },
  description:
    "Poste and Co is a boutique brand, content and design studio in Mumbai, est. 2018. Brand strategy, identity, social media, film, websites and experiences.",
  openGraph: { type: "website", locale: "en_IN", siteName: "Poste and Co" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#173F37" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  name: "Poste and Co",
  url: SITE_URL,
  foundingDate: "2018",
  founder: { "@type": "Person", name: "Riddhika Shah", sameAs: ["https://in.linkedin.com/in/riddhikashah"] },
  sameAs: ["https://www.instagram.com/posteandco_/", "https://www.facebook.com/PosteandCo.India/"],
  email: contact.email,
  telephone: contact.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "267, Pushpanjali",
    addressLocality: "Khar (W), Mumbai",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  description: "Brand, content and design studio.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable} ${script.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:bg-forest focus:px-4 focus:py-2 focus:text-cream">
          Skip to content
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <SmoothScroll>
          <Preloader />
          <Nav />
          <main id="main">{children}</main>
          <Footer />
        </SmoothScroll>
        <Cursor />
        <div className="grain" aria-hidden />
      </body>
    </html>
  );
}
