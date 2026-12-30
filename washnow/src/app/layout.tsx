import type { Metadata, Viewport } from "next";
import "@fontsource-variable/figtree";
import "@fontsource-variable/bricolage-grotesque";
import "./globals.css";
import { business } from "@/data/business";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBar } from "@/components/MobileBar";

export const metadata: Metadata = { metadataBase: new URL(business.url) };
export const viewport: Viewport = { themeColor: "#f3f5f0" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: business.name,
  description: business.tagline,
  url: business.url,
  telephone: `+${business.whatsappNumber}`,
  email: business.email,
  address: { "@type": "PostalAddress", addressLocality: business.city, addressRegion: business.state, postalCode: business.pincode, addressCountry: "IN" },
  areaServed: "Mira-Bhayander",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="btn btn-dark sr-only focus:not-sr-only focus:!fixed focus:top-3 focus:left-3 focus:z-50">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileBar />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
