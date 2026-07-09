import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import { HOW_IT_WORKS_STEPS } from "@/lib/data";

export const metadata: Metadata = {
  title: "How Eazy Plots Works — Structured Valuation & Selling Process",
  description:
    "A structured valuation and selling process for Tricity property owners: submission, team review, property audit, market benchmarking, site visit, valuation guidance and optional sell support.",
};

const AUDIT_POINTS = [
  "Location quality",
  "Property type and use",
  "Local demand",
  "Property condition / profile",
  "Ownership & document readiness signals",
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="The process"
        title={
          <>
            How <span className="text-brass-600">Eazy Plots</span> works
          </>
        }
        subtitle="A structured valuation and selling process for Tricity property owners. Simple on the surface — rigorous underneath."
      >
        <Link href="/get-valued" className="btn-primary">
          Get My Property Valued <ArrowRight size={16} />
        </Link>
      </PageHero>

      <section className="py-20 lg:py-28">
        <div className="container-site max-w-4xl">
          <div className="relative">
            {/* vertical line */}
            <div className="absolute left-[27px] top-4 bottom-4 w-px bg-gradient-to-b from-brass-300 via-stone-200 to-stone-200 hidden sm:block" />
            <div className="space-y-6">
              {HOW_IT_WORKS_STEPS.map((s, i) => (
                <Reveal key={s.step} delay={i * 0.05}>
                  <div className="relative flex gap-6 sm:gap-8">
                    <div className="hidden sm:flex shrink-0 h-14 w-14 items-center justify-center rounded-2xl bg-navy-950 text-brass-300 font-display text-lg font-semibold z-10 shadow-card">
                      {i + 1}
                    </div>
                    <div className="flex-1 bg-white border border-stone-200 rounded-3xl p-7 sm:p-8 shadow-card hover:border-brass-300 hover:shadow-card-hover transition-all duration-300">
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-brass-600 mb-2">{s.step}</p>
                      <h3 className="font-display text-xl font-semibold text-navy-950">{s.title}</h3>
                      <p className="text-[15px] text-ink-muted leading-relaxed mt-3">{s.desc}</p>
                      {i === 2 && (
                        <div className="mt-5 flex flex-wrap gap-2.5">
                          {AUDIT_POINTS.map((a) => (
                            <span key={a} className="text-[13px] font-semibold bg-stone-50 border border-stone-200 text-ink-soft rounded-full px-3.5 py-1.5">
                              {a}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.15} className="mt-16 text-center">
            <div className="rounded-4xl bg-navy-deep text-white p-10 lg:p-14">
              <h2 className="font-display text-2xl md:text-3xl font-medium tracking-tight text-balance">
                Ready to see the process in action?
              </h2>
              <p className="text-white/60 mt-3">Most straightforward properties are reviewed within a few working days.</p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link href="/get-valued" className="btn-gold">
                  Start Property Submission <ArrowRight size={16} />
                </Link>
                <Link href="/faq" className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-white/25 text-white font-semibold text-[15px] hover:bg-white/10 transition-all duration-200">
                  Read the FAQ
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
