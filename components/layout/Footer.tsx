"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { CONTACT } from "@/lib/data";

const MAIN_LINKS = [
  { label: "Home", href: "/" },
  { label: "Get Property Valued", href: "/get-valued" },
  { label: "Sell Through Eazy Plots", href: "/sell" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const SERVICE_LINKS = [
  { label: "Property Valuation in Chandigarh", href: "/areas#chandigarh" },
  { label: "Property Valuation in Mohali", href: "/areas#mohali" },
  { label: "Property Valuation in Panchkula", href: "/areas#panchkula" },
  { label: "Property Valuation in Zirakpur", href: "/areas#zirakpur" },
  { label: "Property Types We Value", href: "/property-types" },
  { label: "FAQ", href: "/faq" },
];

export default function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  return (
    <footer className="bg-navy-deep text-white">
      <div className="container-site pt-20 pb-10">
        <div className="grid lg:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5 mb-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
                  <path d="M4 20V9.5L12 4l8 5.5V20" stroke="#D5BA82" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M9 20v-6h6v6" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="font-display text-[1.35rem] font-semibold tracking-tight">
                Eazy<span className="text-brass-300">Plots</span>
              </span>
            </div>
            <p className="text-white/60 leading-relaxed max-w-md text-[15px]">
              Eazy Plots helps Tricity property owners understand the right value of their
              property and move toward a smarter sale through a structured, expert-led process.
            </p>
            <div className="flex flex-col gap-3 mt-8 text-[15px]">
              <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 text-white/70 hover:text-brass-300 transition-colors">
                <Phone size={16} className="text-brass-400" /> {CONTACT.phone}
              </a>
              <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white/70 hover:text-brass-300 transition-colors">
                <MessageCircle size={16} className="text-brass-400" /> WhatsApp the team
              </a>
              <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-3 text-white/70 hover:text-brass-300 transition-colors">
                <Mail size={16} className="text-brass-400" /> {CONTACT.email}
              </a>
              <span className="flex items-center gap-3 text-white/70">
                <MapPin size={16} className="text-brass-400" /> {CONTACT.address}
              </span>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold uppercase tracking-[0.16em] text-brass-300 mb-6">Platform</h4>
            <ul className="space-y-3.5">
              {MAIN_LINKS.map((l) => (
                <li key={l.href + l.label}>
                  <Link href={l.href} className="text-white/65 hover:text-white text-[15px] transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h4 className="text-sm font-bold uppercase tracking-[0.16em] text-brass-300 mb-6">Services</h4>
            <ul className="space-y-3.5">
              {SERVICE_LINKS.map((l) => (
                <li key={l.href + l.label}>
                  <Link href={l.href} className="text-white/65 hover:text-white text-[15px] transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} Eazy Plots. Property valuation & sell support across Tricity.
          </p>
          <div className="flex items-center gap-6 text-sm text-white/40">
            <Link href="/contact" className="hover:text-white/70 transition-colors">Privacy Policy</Link>
            <Link href="/contact" className="hover:text-white/70 transition-colors">Terms</Link>
            <Link href="/contact" className="hover:text-white/70 transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
