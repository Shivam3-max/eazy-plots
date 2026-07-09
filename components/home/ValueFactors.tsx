"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { VALUE_FACTORS } from "@/lib/data";
import Reveal from "@/components/ui/Reveal";
import FadeIn from "@/components/ui/FadeIn";
import clsx from "clsx";

type Key = keyof typeof VALUE_FACTORS;

export default function ValueFactors() {
  const [active, setActive] = useState<Key>("plot");
  const current = VALUE_FACTORS[active];

  return (
    <section className="py-24 lg:py-32">
      <div className="container-site grid lg:grid-cols-12 gap-14 items-start">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow">Interactive guide</p>
          <h2 className="section-title">What affects my property&rsquo;s value?</h2>
          <p className="section-subtitle">
            Different assets are priced by different forces. Pick your property type to see
            what our team weighs when valuing it.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {(Object.keys(VALUE_FACTORS) as Key[]).map((k) => (
              <button
                key={k}
                onClick={() => setActive(k)}
                className={active === k ? "chip-active" : "chip-idle"}
              >
                {VALUE_FACTORS[k].label}
              </button>
            ))}
          </div>
          <Link href="/get-valued" className="btn-primary mt-10">
            Get a real valuation instead <ArrowRight size={16} />
          </Link>
        </Reveal>

        <div className="lg:col-span-7">
          <FadeIn key={active} y={14} className="grid sm:grid-cols-2 gap-4">
              {current.factors.map((f, i) => (
                <div
                  key={f}
                  className={clsx(
                    "rounded-2xl border p-5 flex items-start gap-4",
                    i === 0
                      ? "bg-navy-950 border-navy-950 text-white"
                      : "bg-white border-stone-200 hover:border-brass-300 transition-colors"
                  )}
                >
                  <span
                    className={clsx(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold font-display",
                      i === 0 ? "bg-brass-500 text-white" : "bg-brass-50 text-brass-600"
                    )}
                  >
                    {i + 1}
                  </span>
                  <div>
                    <p className={clsx("font-semibold text-[15px]", i === 0 ? "text-white" : "text-navy-950")}>
                      {f}
                    </p>
                    {i === 0 && (
                      <p className="text-[13px] text-white/60 mt-1 flex items-center gap-1.5">
                        <Sparkles size={12} className="text-brass-300" /> Usually the biggest driver
                      </p>
                    )}
                  </div>
                </div>
              ))}
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
