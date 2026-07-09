"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, ArrowRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import FadeIn from "@/components/ui/FadeIn";
import { FAQS } from "@/lib/data";
import clsx from "clsx";

export default function FaqPage() {
  const [activeCat, setActiveCat] = useState(FAQS[0].cat);
  const [open, setOpen] = useState<string | null>(null);
  const current = FAQS.find((f) => f.cat === activeCat)!;

  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title={
          <>
            Questions owners <span className="text-brass-600">actually ask</span>
          </>
        }
        subtitle="Everything about the valuation process, selling through Eazy Plots, and what happens after you submit."
      />

      <section className="py-16 lg:py-24">
        <div className="container-site max-w-4xl">
          <Reveal className="flex flex-wrap gap-3 justify-center mb-12">
            {FAQS.map((f) => (
              <button
                key={f.cat}
                onClick={() => {
                  setActiveCat(f.cat);
                  setOpen(null);
                }}
                className={activeCat === f.cat ? "chip-active !px-6" : "chip-idle !px-6"}
              >
                {f.cat}
              </button>
            ))}
          </Reveal>

          <FadeIn key={activeCat} y={14} className="space-y-3.5">
              {current.items.map((item) => {
                const isOpen = open === item.q;
                return (
                  <div
                    key={item.q}
                    className={clsx(
                      "border rounded-2xl transition-all duration-300 overflow-hidden",
                      isOpen ? "border-brass-300 shadow-card bg-white" : "border-stone-200 bg-white hover:border-brass-200"
                    )}
                  >
                    <button
                      onClick={() => setOpen(isOpen ? null : item.q)}
                      className="w-full flex items-center justify-between gap-5 px-6 sm:px-7 py-5 text-left cursor-pointer"
                    >
                      <span className="font-semibold text-navy-950 text-[15.5px]">{item.q}</span>
                      <span
                        className={clsx(
                          "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                          isOpen
                            ? "bg-navy-950 border-navy-950 text-brass-300 rotate-45"
                            : "border-stone-200 text-ink-muted"
                        )}
                      >
                        <Plus size={16} />
                      </span>
                    </button>
                    <div
                      className="grid transition-all duration-300 ease-out"
                      style={{ gridTemplateRows: isOpen ? "1fr" : "0fr", opacity: isOpen ? 1 : 0 }}
                    >
                      <div className="overflow-hidden">
                        <p className="px-6 sm:px-7 pb-6 text-[15px] text-ink-muted leading-relaxed max-w-2xl">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
          </FadeIn>

          <Reveal delay={0.1} className="mt-16">
            <div className="rounded-4xl bg-stone-50 border border-stone-200 p-10 text-center">
              <h2 className="font-display text-2xl font-semibold text-navy-950">Still have a question?</h2>
              <p className="text-ink-muted mt-2">Our team answers every query personally.</p>
              <div className="mt-7 flex flex-wrap justify-center gap-4">
                <Link href="/contact" className="btn-primary">
                  Talk to Our Team <ArrowRight size={16} />
                </Link>
                <Link href="/get-valued" className="btn-secondary">
                  Get My Property Valued
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
