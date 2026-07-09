"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { NAV_LINKS, CONTACT } from "@/lib/data";
import clsx from "clsx";

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 group">
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-navy-950 overflow-hidden">
        <span className="absolute inset-0 bg-gradient-to-br from-brass-400/30 to-transparent" />
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <path d="M4 20V9.5L12 4l8 5.5V20" stroke="#D5BA82" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9 20v-6h6v6" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="font-display text-[1.35rem] font-semibold tracking-tight text-navy-950">
        Eazy<span className="text-brass-500">Plots</span>
      </span>
    </Link>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  if (pathname.startsWith("/admin")) return null;

  return (
    <header
      className={clsx(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/90 backdrop-blur-xl border-b border-stone-200/80 shadow-[0_1px_20px_rgba(16,29,44,0.05)]"
          : "bg-transparent"
      )}
    >
      <div className="container-site flex items-center justify-between" style={{ height: "var(--navbar-height)" }}>
        <Logo />

        <nav className="hidden lg:flex items-center gap-0.5">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={clsx(
                "px-3.5 py-2 rounded-full text-[14.5px] font-medium transition-colors duration-150",
                pathname === l.href
                  ? "text-navy-950 bg-brass-100/70"
                  : "text-ink-soft hover:text-navy-950 hover:bg-stone-100"
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className="btn-ghost !px-3">
            <Phone size={16} />
            <span className="text-sm">{CONTACT.phone}</span>
          </a>
          <Link href="/get-valued" className="btn-primary !px-6 !py-2.5 text-sm">
            Get My Property Valued
          </Link>
        </div>

        <button
          className="lg:hidden p-2 rounded-lg hover:bg-stone-100 text-navy-950"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-white border-t border-stone-200 shadow-premium">
          <nav className="container-site py-4 flex flex-col gap-1">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={clsx(
                  "px-4 py-3 rounded-xl text-[15px] font-medium",
                  pathname === l.href ? "bg-brass-50 text-navy-950" : "text-ink-soft hover:bg-stone-50"
                )}
              >
                {l.label}
              </Link>
            ))}
            <Link href="/get-valued" className="btn-primary mt-3">
              Get My Property Valued
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
