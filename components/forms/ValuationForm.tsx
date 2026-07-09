"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Upload } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import { CITIES } from "@/lib/data";
import { addSubmission } from "@/lib/store";
import clsx from "clsx";

const PROPERTY_OPTIONS = [
  "Plot",
  "Apartment",
  "Builder Floor",
  "Independent House / Kothi",
  "Villa",
  "Commercial / SCO / Office / Retail",
  "Land / Other",
];

const STEPS = ["Type & Location", "Size & Basics", "Ownership & Intent", "Documents", "Contact"];

type FormData = Record<string, string>;

function Chips({
  options,
  value,
  onChange,
}: {
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2.5">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          onClick={() => onChange(o)}
          className={value === o ? "chip-active" : "chip-idle"}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

function Field({
  label,
  optional,
  children,
}: {
  label: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="input-label">
        {label}
        {optional && <span className="text-ink-faint font-normal ml-1.5">(optional)</span>}
      </label>
      {children}
    </div>
  );
}

export default function ValuationForm() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [f, setF] = useState<FormData>({ sizeUnit: "sq yd" });
  const [error, setError] = useState("");

  const set = (k: string) => (v: string) => {
    setF((p) => ({ ...p, [k]: v }));
    setError("");
  };
  const input = (k: string) => ({
    value: f[k] || "",
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      set(k)(e.target.value),
  });

  const isPlot = f.propertyType === "Plot" || f.propertyType === "Land / Other";
  const isCommercial = f.propertyType === "Commercial / SCO / Office / Retail";
  const isResidentialBuilt =
    f.propertyType &&
    !isPlot &&
    !isCommercial;

  function validate(): string {
    if (step === 0) {
      if (!f.propertyType) return "Please select your property type.";
      if (!f.city) return "Please select your city / market.";
      if (!f.locality?.trim()) return "Please enter your sector, locality or project name.";
    }
    if (step === 1) {
      if (!f.size?.trim()) return "Please enter the size of your property.";
    }
    if (step === 2) {
      if (!f.ownership) return "Please tell us your relationship to the property.";
      if (!f.reason) return "Please select why you're considering valuation.";
      if (!f.timeline) return "Please select your selling timeline.";
    }
    if (step === 4) {
      if (!f.name?.trim()) return "Please enter your full name.";
      if (!f.mobile?.trim() || f.mobile.replace(/\D/g, "").length < 10)
        return "Please enter a valid 10-digit mobile number.";
    }
    return "";
  }

  function next() {
    const err = validate();
    if (err) return setError(err);
    setDir(1);
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  }

  function back() {
    setDir(-1);
    setError("");
    setStep((s) => Math.max(s - 1, 0));
  }

  function submit() {
    const err = validate();
    if (err) return setError(err);
    const sub = addSubmission({
      propertyType: f.propertyType,
      city: f.city,
      locality: f.locality || "",
      address: f.address || "",
      size: f.size || "",
      sizeUnit: f.sizeUnit || "",
      bedrooms: f.bedrooms || "",
      bathrooms: f.bathrooms || "",
      floor: f.floor || "",
      age: f.age || "",
      furnishing: f.furnishing || "",
      facing: f.facing || "",
      plotKind: f.plotKind || "",
      cornerPlot: f.cornerPlot || "",
      roadWidth: f.roadWidth || "",
      possession: f.possession || "",
      currentUse: f.currentUse || "",
      leaseStatus: f.leaseStatus || "",
      expectedRent: f.expectedRent || "",
      ownership: f.ownership || "",
      occupancy: f.occupancy || "",
      reason: f.reason || "",
      timeline: f.timeline || "",
      registryAvailable: f.registryAvailable || "",
      homeLoan: f.homeLoan || "",
      ownershipClear: f.ownershipClear || "",
      legalNotes: f.legalNotes || "",
      expectedPrice: f.expectedPrice || "",
      notes: f.notes || "",
      name: f.name || "",
      mobile: f.mobile || "",
      whatsapp: f.whatsapp || f.mobile || "",
      email: f.email || "",
      callbackTime: f.callbackTime || "",
    });
    router.push(`/get-valued/thank-you?id=${sub.id}`);
  }

  return (
    <div id="submission-form" className="bg-white rounded-4xl border border-stone-200 shadow-premium overflow-hidden">
      {/* progress header */}
      <div className="bg-navy-950 px-7 sm:px-10 py-7">
        <div className="flex items-center justify-between mb-5">
          <p className="text-white font-display text-lg font-semibold">Property Submission</p>
          <p className="text-brass-300 text-sm font-bold">
            Step {step + 1} <span className="text-white/40 font-medium">of {STEPS.length}</span>
          </p>
        </div>
        <div className="flex gap-2">
          {STEPS.map((s, i) => (
            <div key={s} className="flex-1">
              <div
                className={clsx(
                  "h-1.5 rounded-full transition-all duration-500",
                  i < step ? "bg-brass-400" : i === step ? "bg-brass-500" : "bg-white/15"
                )}
              />
              <p
                className={clsx(
                  "hidden sm:block text-[11px] font-semibold mt-2 tracking-wide uppercase",
                  i <= step ? "text-brass-300" : "text-white/35"
                )}
              >
                {s}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="px-7 sm:px-10 py-9 min-h-[430px]">
        <FadeIn key={step} y={16} className="space-y-7">
            {step === 0 && (
              <>
                <Field label="Property type">
                  <Chips options={PROPERTY_OPTIONS} value={f.propertyType || ""} onChange={set("propertyType")} />
                </Field>
                <Field label="City / market">
                  <Chips options={CITIES} value={f.city || ""} onChange={set("city")} />
                </Field>
                <div className="grid sm:grid-cols-2 gap-5">
                  <Field label="Sector / locality / project name">
                    <input className="input-field" placeholder="e.g. Sector 91, IT City" {...input("locality")} />
                  </Field>
                  <Field label="Full property address" optional>
                    <input className="input-field" placeholder="House / plot no., street…" {...input("address")} />
                  </Field>
                </div>
              </>
            )}

            {step === 1 && (
              <>
                <div className="grid sm:grid-cols-2 gap-5">
                  <Field label={isPlot ? "Plot size" : "Built-up area"}>
                    <input className="input-field" placeholder="e.g. 250" inputMode="numeric" {...input("size")} />
                  </Field>
                  <Field label="Unit of size">
                    <Chips options={["sq ft", "sq yd", "marla", "kanal"]} value={f.sizeUnit || ""} onChange={set("sizeUnit")} />
                  </Field>
                </div>

                {isResidentialBuilt && (
                  <>
                    <div className="grid sm:grid-cols-3 gap-5">
                      <Field label="Bedrooms">
                        <Chips options={["1", "2", "3", "4", "5+"]} value={f.bedrooms || ""} onChange={set("bedrooms")} />
                      </Field>
                      <Field label="Bathrooms" optional>
                        <Chips options={["1", "2", "3", "4+"]} value={f.bathrooms || ""} onChange={set("bathrooms")} />
                      </Field>
                      <Field label="Floor / total floors" optional>
                        <input className="input-field" placeholder="e.g. 3 of 12" {...input("floor")} />
                      </Field>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-5">
                      <Field label="Age of property" optional>
                        <Chips options={["Under construction", "0–5 yrs", "5–10 yrs", "10–20 yrs", "20+ yrs"]} value={f.age || ""} onChange={set("age")} />
                      </Field>
                      <Field label="Furnishing" optional>
                        <Chips options={["Furnished", "Semi-furnished", "Unfurnished"]} value={f.furnishing || ""} onChange={set("furnishing")} />
                      </Field>
                    </div>
                    <Field label="Facing / corner / park facing" optional>
                      <input className="input-field" placeholder="e.g. East facing, park facing" {...input("facing")} />
                    </Field>
                  </>
                )}

                {isPlot && (
                  <>
                    <div className="grid sm:grid-cols-2 gap-5">
                      <Field label="Plot category">
                        <Chips options={["Residential", "Commercial"]} value={f.plotKind || ""} onChange={set("plotKind")} />
                      </Field>
                      <Field label="Corner plot?">
                        <Chips options={["Yes", "No"]} value={f.cornerPlot || ""} onChange={set("cornerPlot")} />
                      </Field>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-5">
                      <Field label="Road width / access" optional>
                        <input className="input-field" placeholder="e.g. 40 ft road" {...input("roadWidth")} />
                      </Field>
                      <Field label="Possession status" optional>
                        <Chips options={["Possession taken", "Offered", "Awaited"]} value={f.possession || ""} onChange={set("possession")} />
                      </Field>
                    </div>
                    <Field label="Dimensions if known" optional>
                      <input className="input-field" placeholder="e.g. 30 × 75 ft" {...input("facing")} />
                    </Field>
                  </>
                )}

                {isCommercial && (
                  <>
                    <div className="grid sm:grid-cols-2 gap-5">
                      <Field label="Current use">
                        <input className="input-field" placeholder="e.g. Retail showroom, office" {...input("currentUse")} />
                      </Field>
                      <Field label="Leased or vacant?">
                        <Chips options={["Leased", "Vacant", "Self-used"]} value={f.leaseStatus || ""} onChange={set("leaseStatus")} />
                      </Field>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-5">
                      <Field label="Floor / frontage" optional>
                        <input className="input-field" placeholder="e.g. Ground, 20 ft frontage" {...input("floor")} />
                      </Field>
                      <Field label="Current / expected rent" optional>
                        <input className="input-field" placeholder="e.g. ₹80,000 / month" {...input("expectedRent")} />
                      </Field>
                    </div>
                  </>
                )}
              </>
            )}

            {step === 2 && (
              <>
                <Field label="Your relationship to the property">
                  <Chips options={["Owner", "Co-owner", "Family representative", "Investor"]} value={f.ownership || ""} onChange={set("ownership")} />
                </Field>
                <Field label="Current status of the property">
                  <Chips options={["Self-occupied", "Vacant", "Rented", "Under construction"]} value={f.occupancy || ""} onChange={set("occupancy")} />
                </Field>
                <Field label="Why are you considering valuation?">
                  <Chips
                    options={["Planning to sell", "Want to know current market value", "Inherited / family property", "Investor exit planning", "Commercial review"]}
                    value={f.reason || ""}
                    onChange={set("reason")}
                  />
                </Field>
                <Field label="Selling timeline">
                  <Chips options={["Immediately", "Within 1–3 months", "Within 3–6 months", "Just exploring"]} value={f.timeline || ""} onChange={set("timeline")} />
                </Field>
              </>
            )}

            {step === 3 && (
              <>
                <p className="text-sm text-ink-muted -mt-1 bg-brass-50 border border-brass-200/60 rounded-xl px-4 py-3">
                  Keep this light — a quick snapshot helps our team give sharper guidance. Nothing here is a legal opinion.
                </p>
                <div className="grid sm:grid-cols-3 gap-5">
                  <Field label="Registry / sale deed available?">
                    <Chips options={["Yes", "No", "Not sure"]} value={f.registryAvailable || ""} onChange={set("registryAvailable")} />
                  </Field>
                  <Field label="Any home loan on the property?">
                    <Chips options={["Yes", "No"]} value={f.homeLoan || ""} onChange={set("homeLoan")} />
                  </Field>
                  <Field label="Is ownership clear?">
                    <Chips options={["Yes", "No", "Not sure"]} value={f.ownershipClear || ""} onChange={set("ownershipClear")} />
                  </Field>
                </div>
                <Field label="Any legal / family / documentation notes" optional>
                  <textarea className="input-field min-h-[96px]" placeholder="Anything our team should know before reviewing…" {...input("legalNotes")} />
                </Field>
                <Field label="Upload key documents" optional>
                  <label className="flex items-center justify-center gap-3 border-2 border-dashed border-stone-200 rounded-2xl px-6 py-8 text-ink-muted hover:border-brass-300 hover:bg-brass-50/40 transition-colors cursor-pointer">
                    <Upload size={18} className="text-brass-500" />
                    <span className="text-sm font-medium">Drop files here or click to browse — you can also share later on WhatsApp</span>
                    <input type="file" className="hidden" multiple />
                  </label>
                </Field>
              </>
            )}

            {step === 4 && (
              <>
                <div className="grid sm:grid-cols-2 gap-5">
                  <Field label="Expected price range" optional>
                    <input className="input-field" placeholder="e.g. ₹1.2 – 1.4 Cr" {...input("expectedPrice")} />
                  </Field>
                  <Field label="Preferred time for callback" optional>
                    <Chips options={["Morning (9–12)", "Afternoon (12–5)", "Evening (5–8)"]} value={f.callbackTime || ""} onChange={set("callbackTime")} />
                  </Field>
                </div>
                <Field label="Additional notes about the property" optional>
                  <textarea className="input-field min-h-[80px]" placeholder="Anything else worth knowing…" {...input("notes")} />
                </Field>
                <div className="grid sm:grid-cols-2 gap-5">
                  <Field label="Full name">
                    <input className="input-field" placeholder="Your name" {...input("name")} />
                  </Field>
                  <Field label="Mobile number">
                    <input className="input-field" placeholder="10-digit mobile" inputMode="tel" {...input("mobile")} />
                  </Field>
                  <Field label="WhatsApp number" optional>
                    <input className="input-field" placeholder="Same as mobile if blank" inputMode="tel" {...input("whatsapp")} />
                  </Field>
                  <Field label="Email" optional>
                    <input className="input-field" type="email" placeholder="you@example.com" {...input("email")} />
                  </Field>
                </div>
              </>
            )}
        </FadeIn>
      </div>

      {/* footer */}
      <div className="px-7 sm:px-10 pb-8">
        {error && (
          <p className="text-sm font-semibold text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-3 mb-5">
            {error}
          </p>
        )}
        <div className="flex items-center justify-between gap-4 border-t border-stone-100 pt-6">
          {step > 0 ? (
            <button onClick={back} className="btn-ghost">
              <ArrowLeft size={16} /> Back
            </button>
          ) : (
            <span className="text-sm text-ink-faint">Takes about 2 minutes</span>
          )}
          {step < STEPS.length - 1 ? (
            <button onClick={next} className="btn-primary">
              Continue <ArrowRight size={16} />
            </button>
          ) : (
            <button onClick={submit} className="btn-gold">
              Submit for Valuation Review <CheckCircle2 size={17} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
