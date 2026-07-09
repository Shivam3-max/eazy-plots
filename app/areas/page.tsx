import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import { AREAS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Areas We Serve — Property Valuation Across Tricity | Eazy Plots",
  description:
    "Property valuation and sell support across Chandigarh, Panchkula, Mohali, Zirakpur, New Chandigarh, Kharar, Derabassi and surrounding growth corridors.",
};

export default function AreasPage() {
  return (
    <>
      <PageHero
        eyebrow="Areas we serve"
        title={
          <>
            Property valuation &amp; sell support{" "}
            <span className="text-brass-600">across Tricity</span>
          </>
        }
        subtitle="We focus on the Tricity market and surrounding growth corridors, allowing us to bring local understanding into every valuation and sale conversation."
      >
        <Link href="/get-valued" className="btn-primary">
          Get Property Valued <ArrowRight size={16} />
        </Link>
      </PageHero>

      <section className="py-20 lg:py-28">
        <div className="container-site space-y-6">
          {AREAS.map((a, i) => (
            <Reveal key={a.id} delay={0.04 * i}>
              <div
                id={a.id}
                className="grid lg:grid-cols-12 gap-8 items-center border border-stone-200 rounded-4xl p-8 lg:p-10 bg-white hover:border-brass-300 hover:shadow-card transition-all duration-300 scroll-mt-24"
              >
                <div className="lg:col-span-1 hidden lg:block">
                  <span className="font-display text-4xl font-medium text-stone-200">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="lg:col-span-6">
                  <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-brass-600 mb-2">
                    <MapPin size={13} /> {a.tagline}
                  </p>
                  <h2 className="font-display text-2xl md:text-3xl font-semibold text-navy-950">{a.name}</h2>
                  <p className="text-[15px] text-ink-muted leading-relaxed mt-3 max-w-xl">{a.desc}</p>
                </div>
                <div className="lg:col-span-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-ink-faint mb-3">Key categories</p>
                  <div className="flex flex-wrap gap-2">
                    {a.categories.map((c) => (
                      <span key={c} className="text-[13px] font-semibold bg-stone-50 border border-stone-200 text-ink-soft rounded-full px-3.5 py-1.5">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="lg:col-span-2 lg:text-right">
                  <Link href="/get-valued" className="btn-secondary !px-5 !py-2.5 text-sm whitespace-nowrap">
                    Get Valued <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="pb-24">
        <div className="container-site">
          <Reveal>
            <div className="rounded-4xl bg-navy-deep text-white p-10 lg:p-16 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-grain opacity-30 pointer-events-none" />
              <div className="relative">
                <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-balance">
                  Own property in or around these belts?
                </h2>
                <p className="text-white/60 mt-4 max-w-xl mx-auto">
                  Airport Road, PR7 and PR4 corridors and nearby growth pockets are covered too.
                  If you&rsquo;re unsure, just ask.
                </p>
                <div className="mt-9 flex flex-wrap justify-center gap-4">
                  <Link href="/get-valued" className="btn-gold">
                    Get My Property Valued <ArrowRight size={16} />
                  </Link>
                  <Link href="/contact" className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-white/25 text-white font-semibold text-[15px] hover:bg-white/10 transition-all duration-200">
                    Ask About Your Area
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
