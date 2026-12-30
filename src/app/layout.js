import { Newsreader, Figtree } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { site } from "@/data/site";

const display = Newsreader({
  variable: "--font-display",
  subsets: ["latin"],
  style: ["normal", "italic"],
});
const body = Figtree({ variable: "--font-body", subsets: ["latin"] });

const description =
  "Navsaar Studio designs and builds homes, shops, salons and cafés in Mumbai. Based in Powai, working since 1996.";

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Navsaar Studio | Interior designers in Powai, Mumbai",
    template: "%s | Navsaar Studio",
  },
  description,
  openGraph: {
    siteName: site.name,
    type: "website",
    locale: "en_IN",
    images: ["/work/home-living-1.webp"],
  },
  twitter: { card: "summary_large_image" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: site.name,
  description,
  url: site.url,
  logo: `${site.url}/logo.png`,
  image: `${site.url}/work/home-living-1.webp`,
  telephone: `+91${site.phone}`,
  foundingDate: String(site.since),
  areaServed: site.city,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.area,
    addressLocality: site.city,
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  ...(site.email && { email: site.email }),
  ...(site.instagram && { sameAs: [site.instagram] }),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
