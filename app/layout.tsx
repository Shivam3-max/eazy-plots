import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  axes: ["opsz"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Eazy Plots — Know the Right Value of Your Property Before You Sell",
  description:
    "Expert-led property valuation and selling support for owners in Chandigarh, Panchkula, Mohali, Zirakpur and nearby Tricity areas. Plots, apartments, kothis, builder floors and commercial spaces.",
  keywords:
    "property valuation Chandigarh, plot valuation Mohali, sell property Panchkula, property valuation Tricity, sell plot Zirakpur, real estate advisory Chandigarh",
  openGraph: {
    title: "Eazy Plots — Tricity Property Valuation & Sell-Assist Platform",
    description:
      "Know the right value of your property. Then sell it the right way. Expert-led valuation for Tricity owners.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${fraunces.variable} ${manrope.variable} font-sans antialiased`}>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
