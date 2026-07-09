import Link from "next/link";
import { ArrowRight, MapPin, Phone, CheckCircle2 } from "lucide-react";
import Hero from "@/components/home/Hero";
import Reveal from "@/components/ui/Reveal";
import ValueFactors from "@/components/home/ValueFactors";
import {
  PROCESS_STEPS,
  PROPERTY_TYPES,
  VALUATION_INCLUDES,
  WHY_CHOOSE,
  AREAS,
} from "@/lib/data";

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* ticker */}
      <div className="bg-navy-950 py-3.5 overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee">
          {[0, 1].map((i) => (
            <div key={i} className="flex items-center gap-10 pr-10 text-[13px] font-semibold tracking-[0.14em] uppercase text-white/60">
              {["Chandigarh", "Panchkula", "Mohali", "Zirakpur", "New Chandigarh", "Kharar", "Derabassi", "Airport Road belt", "PR7 corridor"].map((c) => (
                <span key={c} className="flex items-center gap-10">
                  <span>{c}</span>
                  <span className="text-brass-400">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Section 2 — problem */}
      <section className="py-24 lg:py-32">
        <div className="container-site grid lg:grid-cols-12 gap-12 items-start">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow">The problem we solve</p>
            <h2 className="section-title text-balance">
              Most owners don&rsquo;t know the real value of their property.
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="lg:col-span-6 lg:pt-14">
            <p className="text-lg text-ink-muted leading-relaxed">
              Many owners either underprice their asset, overprice it based on hearsay, or
              enter the market without understanding the right selling range, buyer demand,
              or legal readiness.
            </p>
            <p className="text-lg text-navy-900 font-medium leading-relaxed mt-5">
              Eazy Plots helps you understand what your property can realistically sell for —
              and what should happen before it goes to market.
            </p>
            <div className="mt-8 grid sm:grid-cols-3 gap-4">
              {[
                { stat: "Underpricing", label: "leaves lakhs on the table" },
                { stat: "Overpricing", label: "means months without offers" },
                { stat: "Unready papers", label: "kill deals at the last step" },
              ].map((s) => (
                <div key={s.stat} className="border-l-2 border-brass-300 pl-4">
                  <p className="font-display text-lg font-semibold text-navy-950">{s.stat}</p>
                  <p className="text-sm text-ink-muted mt-1">{s.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 3 — how it works */}
      <section className="py-24 lg:py-32 bg-stone-50 border-y border-stone-200/60 relative overflow-hidden">
        <div className="absolute inset-0 bg-grain opacity-50 pointer-events-none" />
        <div className="container-site relative">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">How Eazy Plots works</p>
            <h2 className="section-title">A simple, expert-led process</h2>
            <p className="section-subtitle">
              One clear journey from submission to a realistic value range — and onward to a
              guided sale if you choose.
            </p>
          </Reveal>
          <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.08}>
                <div className="card-premium p-7 h-full group">
                  <div className="flex items-center justify-between mb-7">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-navy-950 text-brass-300 group-hover:bg-brass-500 group-hover:text-white transition-colors duration-300">
                      <s.icon size={19} />
                    </span>
                    <span className="font-display text-4xl font-medium text-stone-200 group-hover:text-brass-200 transition-colors duration-300">
                      {s.n}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-navy-950 leading-snug">{s.title}</h3>
                  <p className="text-[14.5px] text-ink-muted leading-relaxed mt-2.5">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2} className="mt-12 text-center">
            <Link href="/how-it-works" className="btn-secondary">
              See the full process <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Section 4 — what we value */}
      <section className="py-24 lg:py-32">
        <div className="container-site">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">What we value</p>
            <h2 className="section-title">Every asset class that matters in Tricity</h2>
          </Reveal>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROPERTY_TYPES.map((t, i) => (
              <Reveal key={t.id} delay={i * 0.06}>
                <Link href="/property-types" className="card-premium p-7 flex flex-col h-full group cursor-pointer">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brass-50 border border-brass-200/60 text-brass-600 mb-6 group-hover:bg-navy-950 group-hover:text-brass-300 group-hover:border-navy-950 transition-colors duration-300">
                    <t.icon size={21} />
                  </span>
                  <h3 className="font-display text-xl font-semibold text-navy-950">{t.label}</h3>
                  <p className="text-[14.5px] text-ink-muted leading-relaxed mt-2.5 flex-1">{t.desc}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brass-600 group-hover:gap-3 transition-all duration-200">
                    Learn more <ArrowRight size={14} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5 — what's included */}
      <section className="py-24 lg:py-32 bg-navy-deep text-white relative overflow-hidden">
        <div className="container-site relative">
          <Reveal className="max-w-2xl">
            <p className="eyebrow !text-brass-300">What&rsquo;s included</p>
            <h2 className="font-display text-3xl md:text-[2.75rem] md:leading-[1.15] font-medium tracking-tight">
              A valuation that actually earns your trust
            </h2>
            <p className="text-lg text-white/60 leading-relaxed max-w-2xl mt-5">
              Not a number from a calculator — a structured review conducted by people who
              work in this market every day.
            </p>
          </Reveal>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 rounded-3xl overflow-hidden border border-white/10">
            {VALUATION_INCLUDES.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.05} y={16}>
                <div className="bg-navy-950/80 backdrop-blur p-7 h-full hover:bg-navy-900/80 transition-colors duration-300 group">
                  <v.icon size={20} className="text-brass-400 mb-5 group-hover:scale-110 transition-transform duration-300" />
                  <h3 className="text-[15.5px] font-bold">{v.title}</h3>
                  <p className="text-sm text-white/55 leading-relaxed mt-2">{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6 — why choose */}
      <section className="py-24 lg:py-32">
        <div className="container-site grid lg:grid-cols-12 gap-14">
          <div className="lg:col-span-4">
            <Reveal className="lg:sticky lg:top-28">
              <p className="eyebrow">Why owners choose us</p>
              <h2 className="section-title">Advisory first. Transaction second.</h2>
              <p className="section-subtitle">
                Eazy Plots was built for owners who want clarity, trust, and the right sale
                outcome — not portal clutter.
              </p>
              <Link href="/about" className="btn-secondary mt-8">
                About Eazy Plots <ArrowRight size={16} />
              </Link>
            </Reveal>
          </div>
          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-5">
            {WHY_CHOOSE.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.06}>
                <div className="border border-stone-200 rounded-3xl p-7 h-full hover:border-brass-300 hover:shadow-card transition-all duration-300">
                  <CheckCircle2 size={20} className="text-brass-500 mb-4" />
                  <h3 className="font-display text-[17px] font-semibold text-navy-950 leading-snug">{w.title}</h3>
                  <p className="text-[14.5px] text-ink-muted leading-relaxed mt-2">{w.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7 — sell through */}
      <section className="pb-24 lg:pb-32">
        <div className="container-site">
          <Reveal>
            <div className="relative rounded-4xl bg-stone-50 border border-stone-200 p-10 lg:p-16 overflow-hidden">
              <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brass-200/40 blur-3xl" />
              <div className="absolute -left-16 -bottom-24 h-64 w-64 rounded-full bg-navy-200/40 blur-3xl" />
              <div className="relative grid lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7">
                  <p className="eyebrow">Sell through Eazy Plots</p>
                  <h2 className="section-title text-balance">
                    Once you know the value, we can help you sell it the right way.
                  </h2>
                  <p className="text-lg text-ink-muted leading-relaxed mt-5 max-w-xl">
                    After valuation, owners can choose to list and sell through Eazy Plots. We
                    help with pricing, property presentation, buyer handling, and transaction
                    coordination.
                  </p>
                  <Link href="/sell" className="btn-gold mt-9">
                    Sell Through Eazy Plots <ArrowRight size={17} />
                  </Link>
                </div>
                <div className="lg:col-span-5">
                  <div className="space-y-3">
                    {["Pricing strategy", "Buyer handling & site visits", "Negotiation support", "Transaction coordination"].map((s, i) => (
                      <Reveal key={s} delay={0.1 + i * 0.07} y={14}>
                        <div className="flex items-center gap-4 bg-white rounded-2xl border border-stone-200 px-5 py-4 shadow-card">
                          <span className="font-display text-brass-500 font-semibold">{String(i + 1).padStart(2, "0")}</span>
                          <span className="font-semibold text-navy-950 text-[15px]">{s}</span>
                        </div>
                      </Reveal>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 8 — coverage */}
      <section className="py-24 lg:py-32 bg-stone-50 border-y border-stone-200/60">
        <div className="container-site">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Tricity market coverage</p>
            <h2 className="section-title">Local depth in every valuation</h2>
            <p className="section-subtitle">
              We focus on the Tricity market and surrounding growth corridors, bringing local
              understanding into every valuation and sale conversation.
            </p>
          </Reveal>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {AREAS.slice(0, 8).map((a, i) => (
              <Reveal key={a.id} delay={i * 0.05}>
                <Link href={`/areas#${a.id}`} className="card-premium p-6 block group h-full">
                  <div className="flex items-center justify-between mb-4">
                    <MapPin size={18} className="text-brass-500" />
                    <ArrowRight size={15} className="text-ink-faint group-hover:text-brass-500 group-hover:translate-x-1 transition-all duration-200" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-navy-950">{a.name}</h3>
                  <p className="text-[13px] font-semibold text-brass-600 mt-0.5">{a.tagline}</p>
                  <p className="text-[13.5px] text-ink-muted leading-relaxed mt-2.5">{a.desc}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section — value factors interactive */}
      <ValueFactors />

      {/* Section 9 — credibility */}
      <section className="pb-24 lg:pb-32">
        <div className="container-site">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-stone-200 rounded-3xl overflow-hidden border border-stone-200">
            {[
              "Built for Tricity owners",
              "Expert-led valuation process",
              "Plots, residential & commercial",
              "Manual review before pricing",
            ].map((c, i) => (
              <Reveal key={c} delay={i * 0.06} y={12}>
                <div className="bg-white px-8 py-10 text-center h-full">
                  <p className="font-display text-2xl text-brass-500 mb-2">✦</p>
                  <p className="font-semibold text-navy-950 text-[15px]">{c}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 10 — final CTA */}
      <section className="pb-28">
        <div className="container-site">
          <Reveal>
            <div className="relative rounded-4xl bg-navy-deep text-white p-10 lg:p-20 text-center overflow-hidden">
              <div className="absolute inset-0 bg-grain opacity-30 pointer-events-none" />
              <div className="relative max-w-3xl mx-auto">
                <p className="eyebrow !text-brass-300 justify-center">Before you list</p>
                <h2 className="font-display text-3xl md:text-5xl font-medium tracking-tight leading-[1.12] text-balance">
                  Before you list your property, know what it&rsquo;s actually worth.
                </h2>
                <p className="text-lg text-white/60 mt-6">
                  A structured, expert-led review — free of gimmicks, built on the real Tricity market.
                </p>
                <div className="mt-10 flex flex-wrap justify-center gap-4">
                  <Link href="/get-valued" className="btn-gold">
                    Get My Property Valued <ArrowRight size={17} />
                  </Link>
                  <Link href="/contact" className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-white/25 text-white font-semibold text-[15px] hover:bg-white/10 transition-all duration-200">
                    <Phone size={16} /> Talk to Our Team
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
