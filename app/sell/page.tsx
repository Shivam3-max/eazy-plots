import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, PhoneCall, CheckCircle2 } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import { SELL_SERVICES, SELL_PROCESS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Sell Your Property Through Eazy Plots — Tricity Sell-Assist",
  description:
    "From pricing guidance to buyer conversations, Eazy Plots supports owners across the selling journey in the Tricity market.",
};

const IDEAL_FOR = [
  "Owners who want to sell but don't know the right price",
  "Outstation and NRI owners who need an on-ground team",
  "Plot owners who want local support and serious buyers",
  "Inherited property owners seeking clarity before sale",
  "Premium property owners who want guided, discreet selling",
];

export default function SellPage() {
  return (
    <>
      <PageHero
        eyebrow="Sell-assist"
        title={
          <>
            Sell your property through <span className="text-brass-600">Eazy Plots</span>
          </>
        }
        subtitle="From pricing guidance to buyer conversations, Eazy Plots supports owners across the selling journey in the Tricity market."
      >
        <Link href="/get-valued" className="btn-primary">
          Submit Property <ArrowRight size={16} />
        </Link>
        <Link href="/contact" className="btn-secondary">
          <PhoneCall size={16} /> Speak to Team
        </Link>
      </PageHero>

      {/* what we help with */}
      <section className="py-20 lg:py-28">
        <div className="container-site">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">What we help with</p>
            <h2 className="section-title">End-to-end support, anchored to your valuation</h2>
          </Reveal>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SELL_SERVICES.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.06}>
                <div className="card-premium p-7 h-full group">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brass-50 border border-brass-200/60 text-brass-600 mb-6 group-hover:bg-navy-950 group-hover:text-brass-300 group-hover:border-navy-950 transition-colors duration-300">
                    <s.icon size={20} />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-navy-950">{s.title}</h3>
                  <p className="text-[14.5px] text-ink-muted leading-relaxed mt-2.5">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* process */}
      <section className="py-20 lg:py-28 bg-navy-deep text-white relative overflow-hidden">
        <div className="container-site relative">
          <Reveal className="max-w-2xl">
            <p className="eyebrow !text-brass-300">Our sell-assist process</p>
            <h2 className="font-display text-3xl md:text-[2.75rem] md:leading-[1.15] font-medium tracking-tight">
              Six stages, one guided journey
            </h2>
          </Reveal>
          <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SELL_PROCESS.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06}>
                <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur p-7 h-full hover:bg-white/10 transition-colors duration-300">
                  <span className="font-display text-3xl font-medium text-brass-400">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="font-semibold text-[16px] mt-4">{p.title}</h3>
                  <p className="text-sm text-white/55 leading-relaxed mt-2">{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ideal for */}
      <section className="py-20 lg:py-28">
        <div className="container-site grid lg:grid-cols-12 gap-14 items-center">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">Who this is ideal for</p>
            <h2 className="section-title">Built for owners who value guidance</h2>
            <p className="section-subtitle">
              If any of these sound like you, the Eazy Plots sell-assist journey was designed
              with you in mind.
            </p>
          </Reveal>
          <div className="lg:col-span-7 space-y-4">
            {IDEAL_FOR.map((t, i) => (
              <Reveal key={t} delay={i * 0.07} y={14}>
                <div className="flex items-center gap-4 bg-white rounded-2xl border border-stone-200 px-6 py-5 shadow-card hover:border-brass-300 transition-colors">
                  <CheckCircle2 size={20} className="text-brass-500 shrink-0" />
                  <p className="font-semibold text-navy-950 text-[15.5px]">{t}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24">
        <div className="container-site">
          <Reveal>
            <div className="rounded-4xl bg-stone-50 border border-stone-200 p-10 lg:p-16 text-center">
              <h2 className="section-title text-balance">Want us to help sell your property too?</h2>
              <p className="text-lg text-ink-muted mt-4">It starts with knowing what it&rsquo;s worth.</p>
              <div className="mt-9 flex flex-wrap justify-center gap-4">
                <Link href="/get-valued" className="btn-primary">
                  Get Property Valued <ArrowRight size={16} />
                </Link>
                <Link href="/contact" className="btn-secondary">
                  Talk to Our Team
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
