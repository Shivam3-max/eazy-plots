import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Scale, Handshake, Layers, MapPin } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "About Eazy Plots — Built to Help Owners Sell With Clarity",
  description:
    "Eazy Plots brings a structured, human-led approach to property valuation and selling support for the Tricity market.",
};

const DIFFERENT = [
  { icon: MapPin, title: "Tricity-focused understanding", desc: "We don't chase every market in India. We know Chandigarh, Panchkula, Mohali and their corridors deeply — and that depth shows in every valuation." },
  { icon: Scale, title: "Manual valuation process", desc: "Every property is reviewed by our team against real comparables, local demand and readiness factors. No instant calculators pretending to be insight." },
  { icon: Compass, title: "Seller-first advisory approach", desc: "We tell owners what's realistic — even when it isn't what they hoped to hear. Advisory comes before transaction, always." },
  { icon: Handshake, title: "Support beyond valuation", desc: "When you're ready to sell, we carry the journey: pricing, positioning, buyers, negotiation and paperwork through to close." },
  { icon: Layers, title: "Every asset class", desc: "Plots, apartments, builder floors, kothis, villas, SCOs and select land parcels — one structured process across all of them." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Eazy Plots"
        title={
          <>
            Built to help property owners sell with{" "}
            <span className="text-brass-600">more clarity</span>
          </>
        }
        subtitle="A structured, human-led approach to valuation and selling support for the Tricity market."
      />

      {/* brand story */}
      <section className="py-20 lg:py-28">
        <div className="container-site grid lg:grid-cols-12 gap-14">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">Our story</p>
            <h2 className="section-title">Why we exist</h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="space-y-6 text-lg text-ink-soft leading-relaxed">
              <p>
                Eazy Plots was created to simplify one of the biggest pain points in real
                estate: <strong className="text-navy-950 font-semibold">most owners don&rsquo;t know the right value of their property</strong>{" "}
                before entering the market.
              </p>
              <p>
                That often leads to confusion, delayed sales, poor negotiation, or unrealistic
                expectations. A plot priced on hearsay sits unsold for a year. A kothi priced
                too low leaves generational wealth on the table.
              </p>
              <p>
                Eazy Plots brings a structured, human-led approach to valuation and selling
                support for the Tricity market — so that every owner enters the market with
                clarity, and exits it with the right outcome.
              </p>
            </div>
            <blockquote className="mt-10 border-l-2 border-brass-400 pl-6 py-1">
              <p className="font-display text-xl text-navy-950 leading-relaxed">
                &ldquo;Tell us about your property. We review it properly, value it carefully,
                and help you sell it intelligently.&rdquo;
              </p>
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-brass-600 mt-4">The Eazy Plots promise</p>
            </blockquote>
          </Reveal>
        </div>
      </section>

      {/* what makes us different */}
      <section className="py-20 lg:py-28 bg-stone-50 border-y border-stone-200/60">
        <div className="container-site">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">What makes us different</p>
            <h2 className="section-title">Advisory DNA, local depth</h2>
          </Reveal>
          <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {DIFFERENT.map((d, i) => (
              <Reveal key={d.title} delay={i * 0.06}>
                <div className="card-premium p-7 h-full group">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brass-50 border border-brass-200/60 text-brass-600 mb-6 group-hover:bg-navy-950 group-hover:text-brass-300 group-hover:border-navy-950 transition-colors duration-300">
                    <d.icon size={20} />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-navy-950">{d.title}</h3>
                  <p className="text-[14.5px] text-ink-muted leading-relaxed mt-2.5">{d.desc}</p>
                </div>
              </Reveal>
            ))}
            <Reveal delay={0.3}>
              <div className="rounded-3xl bg-navy-deep text-white p-7 h-full flex flex-col justify-between">
                <p className="font-display text-xl font-medium leading-snug">
                  Clarity over complexity. Process over fake automation. Trust over gimmicks.
                </p>
                <Link href="/get-valued" className="btn-gold mt-8 self-start">
                  Submit Your Property <ArrowRight size={16} />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
