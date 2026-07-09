import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, PhoneCall } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import ValuationForm from "@/components/forms/ValuationForm";

export const metadata: Metadata = {
  title: "Get Your Property Valued — Eazy Plots",
  description:
    "Submit your property details and the Eazy Plots team will review the asset, assess its market positioning, and guide you with a realistic value range based on the Tricity market.",
};

const PROCESS = [
  {
    step: "Step 1",
    title: "Property details intake",
    desc: "We collect details about your property, location, size, ownership status, and selling timeline.",
  },
  {
    step: "Step 2",
    title: "Initial review",
    desc: "Our team studies the asset, identifies the relevant micro-market, and understands the property category and potential buyer segment.",
  },
  {
    step: "Step 3",
    title: "Document & readiness review",
    desc: "Where applicable, we review key ownership and legal readiness details to understand factors that may affect pricing or saleability.",
  },
  {
    step: "Step 4",
    title: "Market benchmarking",
    desc: "We compare your property with active market listings, local demand, location quality, and nearby comparable properties.",
  },
  {
    step: "Step 5",
    title: "Site visit / expert interaction",
    desc: "For plots, independent houses, luxury homes and commercial assets, our team may schedule a site visit or call for better accuracy.",
  },
  {
    step: "Step 6",
    title: "Valuation and recommendation",
    desc: "You receive a realistic value range with guidance on pricing, sale readiness, and possible next steps if you want to sell through us.",
  },
];

export default function GetValuedPage() {
  return (
    <>
      <PageHero
        eyebrow="Property valuation"
        title={
          <>
            Get your property valued by the{" "}
            <span className="text-brass-600">Eazy Plots team</span>
          </>
        }
        subtitle="Submit your property details and our team will review the asset, assess its market positioning, and guide you with a realistic value range based on the Tricity market."
      >
        <a href="#submission-form" className="btn-primary">
          Start Property Submission <ArrowDown size={16} />
        </a>
        <Link href="/contact" className="btn-secondary">
          <PhoneCall size={16} /> Talk first instead
        </Link>
      </PageHero>

      {/* what happens after you submit */}
      <section className="py-20 lg:py-28">
        <div className="container-site">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">What happens after you submit</p>
            <h2 className="section-title">A manual process, done properly</h2>
            <p className="section-subtitle">
              No instant numbers. Every submission is reviewed by our team through six
              structured stages.
            </p>
          </Reveal>
          <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROCESS.map((p, i) => (
              <Reveal key={p.step} delay={i * 0.06}>
                <div className="relative border border-stone-200 rounded-3xl p-7 h-full hover:border-brass-300 hover:shadow-card transition-all duration-300">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-brass-600 mb-3">{p.step}</p>
                  <h3 className="font-display text-lg font-semibold text-navy-950">{p.title}</h3>
                  <p className="text-[14.5px] text-ink-muted leading-relaxed mt-2.5">{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* form */}
      <section className="pb-24 lg:pb-32 bg-stone-50 border-t border-stone-200/60 pt-20 lg:pt-24">
        <div className="container-site max-w-3xl">
          <Reveal className="text-center mb-10">
            <p className="eyebrow justify-center">The submission</p>
            <h2 className="section-title">Tell us about your property</h2>
            <p className="text-ink-muted mt-4">
              Simple for you, detailed enough for our team to start a serious review.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <ValuationForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
