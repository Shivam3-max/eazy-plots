"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, MessageCircle, CheckCircle2, Send } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import { CONTACT, CITIES } from "@/lib/data";
import clsx from "clsx";

const PURPOSES = [
  "Value my property",
  "Sell my property",
  "Commercial asset discussion",
  "Inherited property consultation",
];

export default function ContactPage() {
  const [f, setF] = useState({ name: "", mobile: "", email: "", city: "", purpose: "", message: "" });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!f.name.trim()) return setError("Please enter your name.");
    if (!f.mobile.trim() || f.mobile.replace(/\D/g, "").length < 10)
      return setError("Please enter a valid 10-digit mobile number.");
    if (!f.purpose) return setError("Please select a purpose so the right person calls you.");
    setError("");
    setSent(true);
  }

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Talk to the <span className="text-brass-600">Eazy Plots</span> team
          </>
        }
        subtitle="Whether you want a valuation, are ready to sell, or just want a sense of the market — we're a call away."
      />

      <section className="py-20 lg:py-28">
        <div className="container-site grid lg:grid-cols-12 gap-12">
          {/* contact options */}
          <div className="lg:col-span-5 space-y-5">
            <Reveal>
              <a
                href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}
                className="card-premium p-7 flex items-center gap-5 group"
              >
                <span className="flex h-13 w-13 p-3.5 items-center justify-center rounded-2xl bg-navy-950 text-brass-300">
                  <Phone size={22} />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink-faint">Call us</p>
                  <p className="font-display text-xl font-semibold text-navy-950 group-hover:text-brass-600 transition-colors">
                    {CONTACT.phone}
                  </p>
                  <p className="text-sm text-ink-muted mt-0.5">9 am – 8 pm, all 7 days</p>
                </div>
              </a>
            </Reveal>
            <Reveal delay={0.08}>
              <a
                href={`https://wa.me/${CONTACT.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="card-premium p-7 flex items-center gap-5 group"
              >
                <span className="flex p-3.5 items-center justify-center rounded-2xl bg-emerald-500 text-white">
                  <MessageCircle size={22} />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink-faint">WhatsApp</p>
                  <p className="font-display text-xl font-semibold text-navy-950 group-hover:text-brass-600 transition-colors">
                    Message the team
                  </p>
                  <p className="text-sm text-ink-muted mt-0.5">Share property details & documents easily</p>
                </div>
              </a>
            </Reveal>
            <Reveal delay={0.16}>
              <a href={`mailto:${CONTACT.email}`} className="card-premium p-7 flex items-center gap-5 group">
                <span className="flex p-3.5 items-center justify-center rounded-2xl bg-brass-100 text-brass-700">
                  <Mail size={22} />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink-faint">Email</p>
                  <p className="font-display text-xl font-semibold text-navy-950 group-hover:text-brass-600 transition-colors">
                    {CONTACT.email}
                  </p>
                </div>
              </a>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="card-premium p-7 flex items-center gap-5">
                <span className="flex p-3.5 items-center justify-center rounded-2xl bg-stone-100 text-navy-900">
                  <MapPin size={22} />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink-faint">Office</p>
                  <p className="font-semibold text-navy-950 text-[15.5px]">{CONTACT.address}</p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="bg-white rounded-4xl border border-stone-200 shadow-premium p-8 lg:p-10">
              {sent ? (
                <div className="text-center py-16">
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 mb-6">
                    <CheckCircle2 size={30} />
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-navy-950">Request received</h3>
                  <p className="text-ink-muted mt-3 max-w-sm mx-auto">
                    Thanks, {f.name.split(" ")[0]}. Our team will reach out
                    {f.city ? ` about your ${f.city} query` : ""} shortly — usually within a few hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-6">
                  <div>
                    <p className="font-display text-xl font-semibold text-navy-950">Request a consultation</p>
                    <p className="text-sm text-ink-muted mt-1">Fill this in and the right specialist will call you back.</p>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="input-label">Full name</label>
                      <input className="input-field" placeholder="Your name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
                    </div>
                    <div>
                      <label className="input-label">Mobile number</label>
                      <input className="input-field" placeholder="10-digit mobile" inputMode="tel" value={f.mobile} onChange={(e) => setF({ ...f, mobile: e.target.value })} />
                    </div>
                    <div>
                      <label className="input-label">Email <span className="text-ink-faint font-normal">(optional)</span></label>
                      <input className="input-field" type="email" placeholder="you@example.com" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
                    </div>
                    <div>
                      <label className="input-label">City</label>
                      <select className="input-field" value={f.city} onChange={(e) => setF({ ...f, city: e.target.value })}>
                        <option value="">Select city…</option>
                        {CITIES.map((c) => (
                          <option key={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="input-label">Purpose</label>
                    <div className="flex flex-wrap gap-2.5">
                      {PURPOSES.map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setF({ ...f, purpose: p })}
                          className={clsx(f.purpose === p ? "chip-active" : "chip-idle")}
                        >
                          {p}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="input-label">Message <span className="text-ink-faint font-normal">(optional)</span></label>
                    <textarea className="input-field min-h-[110px]" placeholder="Tell us a little about your property or question…" value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} />
                  </div>
                  {error && (
                    <p className="text-sm font-semibold text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-3">{error}</p>
                  )}
                  <button type="submit" className="btn-primary w-full">
                    Send Request <Send size={16} />
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
