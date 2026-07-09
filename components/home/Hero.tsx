import Link from "next/link";
import FadeIn from "@/components/ui/FadeIn";
import TricityMap from "@/components/home/TricityMap";
import { ArrowRight, MapPin } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative bg-hero-wash overflow-hidden">
      <div className="absolute inset-0 bg-grain opacity-60 pointer-events-none" />
      <div
        className="container-site relative grid lg:grid-cols-12 gap-14 items-center pb-20 lg:pb-28"
        style={{ paddingTop: "calc(var(--navbar-height) + 3.5rem)" }}
      >
        {/* Left — copy */}
        <div className="lg:col-span-6">
          <FadeIn>
            <span className="inline-flex items-center gap-2 bg-white border border-brass-200 rounded-full pl-2 pr-4 py-1.5 text-sm font-semibold text-navy-900 shadow-sm mb-8">
              <span className="bg-brass-100 text-brass-700 rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider">
                Tricity
              </span>
              Expert-led valuation. No fake instant estimates.
            </span>
          </FadeIn>

          <FadeIn delay={0.08}>
            <h1 className="font-display text-[2.6rem] leading-[1.08] sm:text-5xl lg:text-[3.6rem] font-medium text-navy-950 tracking-tight text-balance">
              Know the right value of your property{" "}
              <em className="not-italic relative inline-block text-brass-600">
                before
                <svg className="absolute -bottom-1.5 left-0 w-full" viewBox="0 0 120 8" fill="none" preserveAspectRatio="none">
                  <path d="M2 6C30 2 60 2 118 5" stroke="#C4A05C" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </em>{" "}
              you sell.
            </h1>
          </FadeIn>

          <FadeIn delay={0.16}>
            <p className="mt-7 text-lg text-ink-muted leading-relaxed max-w-xl">
              Expert-led property valuation and selling support for owners in Chandigarh,
              Panchkula, Mohali, Zirakpur and nearby areas — through a structured, human-led
              process built on local market intelligence.
            </p>
          </FadeIn>

          <FadeIn delay={0.24}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link href="/get-valued" className="btn-primary">
                Get My Property Valued <ArrowRight size={17} />
              </Link>
              <Link href="/contact" className="btn-secondary">
                Book a Consultation
              </Link>
            </div>
          </FadeIn>

          <FadeIn delay={0.32}>
            <p className="mt-9 text-[13.5px] font-semibold tracking-[0.14em] uppercase text-ink-faint">
              Apartments&ensp;•&ensp;Plots&ensp;•&ensp;Kothis&ensp;•&ensp;Builder Floors&ensp;•&ensp;Commercial
            </p>
          </FadeIn>
        </div>

        {/* Right — Tricity map visual */}
        <div className="lg:col-span-6 relative">
          <FadeIn delay={0.2} className="relative">
            <TricityMap />

            {/* floating: on-ground card */}
            <FadeIn
              delay={0.55}
              className="absolute -left-3 sm:-left-8 -bottom-8"
            >
              <div className="bg-white rounded-2xl border border-stone-200 shadow-card-hover px-5 py-4 flex items-center gap-3.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-950 text-brass-300">
                  <MapPin size={18} />
                </span>
                <div>
                  <p className="text-sm font-bold text-navy-950">On-ground in all 7 markets</p>
                  <p className="text-xs text-ink-muted">Sector-level comparables & site visits</p>
                </div>
              </div>
            </FadeIn>

            {/* floating: human badge */}
            <FadeIn delay={0.7} className="absolute -right-2 sm:-right-6 -top-6">
              <div className="bg-navy-950 text-white rounded-2xl shadow-premium px-5 py-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brass-300">Valued by humans</p>
                <p className="text-sm font-semibold mt-0.5">Local experts. Real comparables.</p>
              </div>
            </FadeIn>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
