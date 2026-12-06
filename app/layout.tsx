import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Manrope, Syne } from "next/font/google";
import ChatWidget from "@/components/chat/ChatWidget";
import Preloader from "@/components/motion/Preloader";
import SmoothScroll from "@/components/motion/SmoothScroll";
import Footer from "@/components/ui/Footer";
import MobileCtaBar from "@/components/ui/MobileCtaBar";
import Navbar from "@/components/ui/Navbar";
import { brand } from "@/content/site";
import { siteUrl } from "@/lib/site";
import { colors } from "@/lib/tokens";
import "./globals.css";

const syne = Syne({ variable: "--font-syne", subsets: ["latin"], weight: ["700", "800"], display: "swap" });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], weight: ["400", "500"], display: "swap" });

const title = `${brand.full} | PPF, Ceramic Coating, Paint Correction`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description: brand.description,
  applicationName: brand.full,
  category: "automotive",
  keywords: ["PPF", "paint protection film", "ceramic coating", "paint correction", "car detailing", "detailing studio", "colour wrap"],
  alternates: { canonical: "/" },
  formatDetection: { telephone: false },
  openGraph: {
    title,
    description: brand.description,
    siteName: brand.full,
    url: "/",
    type: "website",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title, description: brand.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: colors.ink,
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${syne.variable} ${manrope.variable} ${jetbrains.variable}`}>
      <body>
        <noscript>
          <style>{"[data-preloader]{display:none}"}</style>
        </noscript>
        <a
          href="#main"
          className="text-label sr-only z-50 bg-bone px-4 py-3 text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <Preloader />
        <SmoothScroll />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <MobileCtaBar />
        <ChatWidget />
      </body>
    </html>
  );
}
