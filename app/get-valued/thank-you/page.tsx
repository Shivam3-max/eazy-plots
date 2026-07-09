"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, PhoneCall, MessageCircle, Home } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import { CONTACT } from "@/lib/data";
import clsx from "clsx";

const TIMELINE = [
  { label: "Submission received", done: true },
  { label: "Initial review by team", done: false },
  { label: "Call / detail confirmation", done: false },
  { label: "Valuation assessment", done: false },
  { label: "Report & recommendation shared", done: false },
];

function ThankYouInner() {
  const params = useSearchParams();
  const id = params.get("id");

  return (
    <section className="bg-hero-wash min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 bg-grain opacity-50 pointer-events-none" />
      <div
        className="container-site relative max-w-3xl pb-24"
        style={{ paddingTop: "calc(var(--navbar-height) + 4.5rem)" }}
      >
        <FadeIn className="text-center">
          <span className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 mb-8">
            <CheckCircle2 size={38} />
          </span>
          <h1 className="font-display text-3xl md:text-[2.75rem] md:leading-[1.12] font-medium text-navy-950 tracking-tight text-balance">
            Your property has been submitted for valuation review
          </h1>
          {id && (
            <p className="mt-4 inline-flex items-center gap-2 bg-white border border-stone-200 rounded-full px-5 py-2 text-sm font-bold text-navy-900 shadow-sm">
              Reference ID: <span className="text-brass-600">{id}</span>
            </p>
          )}
          <p className="text-lg text-ink-muted leading-relaxed mt-6 max-w-xl mx-auto">
            Our team will review your property details and contact you for the next steps.
            Depending on the property type and complexity, we may request additional details,
            documents, or schedule a discussion or site visit before sharing valuation guidance.
          </p>
        </FadeIn>

        {/* timeline */}
        <FadeIn
          delay={0.2}
          className="mt-12 bg-white rounded-3xl border border-stone-200 shadow-card p-8"
        >
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-brass-600 mb-6">
            What happens next
          </p>
          <div className="space-y-0">
            {TIMELINE.map((t, i) => (
              <div key={t.label} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <span
                    className={clsx(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold",
                      t.done
                        ? "bg-emerald-500 border-emerald-500 text-white"
                        : "bg-white border-stone-200 text-ink-faint"
                    )}
                  >
                    {t.done ? <CheckCircle2 size={15} /> : i + 1}
                  </span>
                  {i < TIMELINE.length - 1 && (
                    <span className={clsx("w-0.5 flex-1 min-h-[24px]", t.done ? "bg-emerald-300" : "bg-stone-200")} />
                  )}
                </div>
                <p
                  className={clsx(
                    "pb-6 pt-1 font-semibold text-[15px]",
                    t.done ? "text-navy-950" : "text-ink-muted"
                  )}
                >
                  {t.label}
                  {t.done && <span className="ml-2 text-xs font-bold text-emerald-600 uppercase tracking-wide">Done</span>}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.35} className="mt-10 flex flex-wrap justify-center gap-4">
          <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn-gold">
            <MessageCircle size={17} /> Connect on WhatsApp
          </a>
          <Link href="/contact" className="btn-secondary">
            <PhoneCall size={16} /> Book a Call Now
          </Link>
          <Link href="/" className="btn-ghost">
            <Home size={16} /> Back to Homepage
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}

export default function ThankYouPage() {
  return (
    <Suspense>
      <ThankYouInner />
    </Suspense>
  );
}
