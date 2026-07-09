"use client";

import Link from "next/link";
import { LayoutDashboard, ExternalLink, Building2 } from "lucide-react";
import type { ReactNode } from "react";

export default function AdminShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-stone-50">
      <header className="sticky top-0 z-40 bg-navy-950 text-white">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <Link href="/admin" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10">
              <Building2 size={16} className="text-brass-300" />
            </span>
            <span className="font-display text-lg font-semibold tracking-tight">
              Eazy<span className="text-brass-300">Plots</span>
              <span className="ml-2.5 text-[11px] font-sans font-bold uppercase tracking-[0.18em] text-white/50 bg-white/10 rounded-full px-2.5 py-1">
                Team Console
              </span>
            </span>
          </Link>
          <nav className="flex items-center gap-2">
            <Link href="/admin" className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-white/80 hover:text-white hover:bg-white/10 transition-colors">
              <LayoutDashboard size={15} /> Pipeline
            </Link>
            <Link href="/" className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-brass-300 hover:bg-white/10 transition-colors">
              <ExternalLink size={14} /> View Site
            </Link>
          </nav>
        </div>
      </header>
      <main className="max-w-[1400px] mx-auto px-5 sm:px-8 py-8">{children}</main>
    </div>
  );
}
