import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import ValueFactors from "@/components/home/ValueFactors";
import { PROPERTY_TYPES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Property Types We Value — Plots, Apartments, Kothis, Commercial | Eazy Plots",
  description:
    "We value and support the sale of residential plots, apartments, builder floors, kothis, villas, commercial spaces and select land parcels across Tricity.",
};

const DETAILS: Record<string, string[]> = {
  plot: ["Sector & locality strength", "Corner / road width / access", "Shape & frontage", "Surrounding development", "Residential vs commercial potential", "Nearby transactions & inventory tone"],
  apartment: ["Project / society / sector quality", "Floor level and age", "Built-up efficiency", "Furnishing & condition", "Parking / facing / corner benefits", "Neighbourhood demand"],
  "builder-floor": ["Floor-level market understanding", "Sector & pocket quality", "Independent access & parking", "Construction quality & age", "Comparable floor transactions", "Buyer profile mapping"],
  kothi: ["Plot size & construction quality", "Sector prestige & street quality", "Renovation vs rebuild positioning", "Corner / park facing advantage", "Comparable kothi transactions", "End-user vs builder demand"],
  commercial: ["Visibility & frontage", "Rental potential & yield", "Current occupancy / lease", "Street commercial strength", "Investor vs owner-user demand", "Compliance & usage clarity"],
  land: ["Land use & zoning context", "Access & approach quality", "Parcel size & divisibility", "Development activity nearby", "Title & possession clarity", "Guided consultation review"],
};

export default function PropertyTypesPage() {
  return (
    <>
      <PageHero
        eyebrow="Property types"
        title={
          <>
            We value and support the sale of{" "}
            <span className="text-brass-600">every major asset type</span> in Tricity
          </>
        }
        subtitle="From a residential plot in Mohali to an SCO in Sector 17 — one structured, expert-led process, tuned to each asset class."
      >
        <Link href="/get-valued" className="btn-primary">
          Get My Property Valued <ArrowRight size={16} />
        </Link>
      </PageHero>

      <section className="py-20 lg:py-28">
        <div className="container-site space-y-6">
          {PROPERTY_TYPES.map((t, i) => (
            <Reveal key={t.id} delay={0.04 * i}>
              <div id={t.id} className="grid lg:grid-cols-12 gap-8 border border-stone-200 rounded-4xl p-8 lg:p-10 hover:border-brass-300 hover:shadow-card transition-all duration-300 bg-white">
                <div className="lg:col-span-5">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-950 text-brass-300 mb-6">
                    <t.icon size={24} />
                  </span>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-brass-600 mb-2">
                    {String.fromCharCode(65 + i)}. {t.short}
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-navy-950">{t.label}</h2>
                  <p className="text-[15px] text-ink-muted leading-relaxed mt-3">{t.desc}</p>
                  <Link href="/get-valued" className="inline-flex items-center gap-2 text-sm font-bold text-brass-600 mt-5 hover:gap-3.5 transition-all">
                    Value this property <ArrowRight size={14} />
                  </Link>
                </div>
                <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3 content-start">
                  {(DETAILS[t.id] || []).map((d) => (
                    <div key={d} className="flex items-center gap-3 bg-stone-50 border border-stone-200/70 rounded-xl px-4 py-3.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-brass-500 shrink-0" />
                      <span className="text-[14px] font-semibold text-ink-soft">{d}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="bg-stone-50 border-y border-stone-200/60">
        <ValueFactors />
      </div>
    </>
  );
}
