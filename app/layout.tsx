import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import { Analytics } from "@/components/Analytics";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://whaticrammedtoday.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "What I Crammed Today — Long-form ideas, tested against markets",
    template: "%s — What I Crammed Today",
  },
  description:
    "Important podcasts and interviews reconstructed as clear arguments, tested against evidence, prediction markets and public markets.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "What I Crammed Today",
    title: "Long-form ideas, tested against markets.",
    description: "Clear arguments from important conversations, tested against evidence and markets.",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "What I Crammed Today",
    description: "Long-form ideas, tested against markets.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className={`${inter.variable} ${newsreader.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
