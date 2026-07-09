"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Phone,
  Mail,
  Flag,
  Plus,
  CheckCircle2,
  FileText,
  Save,
} from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import { getSubmission, updateSubmission, type Submission } from "@/lib/store";
import { PIPELINE_STAGES } from "@/lib/data";
import clsx from "clsx";

const TABS = ["Overview", "Property Details", "Documents", "Market Review", "Site Visit", "Valuation", "Sale Support"];

function Row({ label, value }: { label: string; value?: string }) {
  return (
    <div className="flex justify-between gap-6 py-3 border-b border-stone-100 last:border-0">
      <span className="text-[13.5px] font-semibold text-ink-muted">{label}</span>
      <span className="text-[14px] font-bold text-navy-950 text-right">{value || "—"}</span>
    </div>
  );
}

function Card({ title, children, action }: { title: string; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className="bg-white rounded-2xl border border-stone-200 shadow-card p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-lg font-semibold text-navy-950">{title}</h3>
        {action}
      </div>
      {children}
    </div>
  );
}

export default function LeadDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [sub, setSub] = useState<Submission | null>(null);
  const [tab, setTab] = useState(TABS[0]);
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSub(getSubmission(id) ?? null);
  }, [id]);

  function patch(p: Partial<Submission>) {
    if (!sub) return;
    const next = { ...sub, ...p };
    setSub(next);
    updateSubmission(sub.id, p);
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  }

  if (!sub) {
    return (
      <AdminShell>
        <div className="text-center py-24">
          <p className="text-ink-muted">Lead not found.</p>
          <Link href="/admin" className="btn-primary mt-6">
            <ArrowLeft size={16} /> Back to pipeline
          </Link>
        </div>
      </AdminShell>
    );
  }

  return (
    <AdminShell>
      {/* header */}
      <div className="flex items-start justify-between flex-wrap gap-4 mb-6">
        <div>
          <Link href="/admin" className="inline-flex items-center gap-1.5 text-[13px] font-bold text-ink-muted hover:text-navy-950 mb-3 transition-colors">
            <ArrowLeft size={14} /> Pipeline
          </Link>
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="font-display text-3xl font-semibold text-navy-950">{sub.name}</h1>
            <span className="text-sm font-bold text-brass-600 bg-brass-50 border border-brass-200 rounded-full px-3 py-1">{sub.id}</span>
            {sub.priority && (
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-red-600 bg-red-50 border border-red-200 rounded-full px-3 py-1">
                <Flag size={11} className="fill-red-500 text-red-500" /> Priority
              </span>
            )}
          </div>
          <p className="text-ink-muted mt-1.5 text-[15px]">
            {sub.propertyType} · {sub.size} {sub.sizeUnit} · {sub.locality}, {sub.city}
          </p>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          {saved && (
            <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-emerald-600">
              <CheckCircle2 size={14} /> Saved
            </span>
          )}
          <a href={`tel:${sub.mobile}`} className="btn-secondary !px-5 !py-2.5 text-sm">
            <Phone size={14} /> {sub.mobile}
          </a>
          <select
            className="input-field !w-auto !py-2.5 font-semibold"
            value={sub.stage}
            onChange={(e) => patch({ stage: e.target.value as Submission["stage"] })}
          >
            {PIPELINE_STAGES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <button
            onClick={() => patch({ priority: !sub.priority })}
            className={clsx(
              "px-4 py-2.5 rounded-full border text-sm font-bold transition-colors",
              sub.priority
                ? "bg-red-50 border-red-200 text-red-600"
                : "bg-white border-stone-200 text-ink-muted hover:border-red-200 hover:text-red-500"
            )}
          >
            <Flag size={14} className={sub.priority ? "fill-red-500" : ""} />
          </button>
        </div>
      </div>

      {/* tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1 mb-6">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={clsx(
              "px-4.5 py-2.5 px-5 rounded-full text-sm font-bold whitespace-nowrap transition-colors",
              tab === t ? "bg-navy-950 text-white" : "bg-white border border-stone-200 text-ink-soft hover:border-brass-300"
            )}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "Overview" && (
        <div className="grid lg:grid-cols-3 gap-5">
          <Card title="Owner">
            <Row label="Name" value={sub.name} />
            <Row label="Relationship" value={sub.ownership} />
            <Row label="Mobile" value={sub.mobile} />
            <Row label="WhatsApp" value={sub.whatsapp} />
            <Row label="Email" value={sub.email} />
            <Row label="Callback preference" value={sub.callbackTime} />
          </Card>
          <Card title="Property Summary">
            <Row label="Type" value={sub.propertyType} />
            <Row label="Size" value={`${sub.size} ${sub.sizeUnit}`} />
            <Row label="City" value={sub.city} />
            <Row label="Locality" value={sub.locality} />
            <Row label="Occupancy" value={sub.occupancy} />
            <Row label="Expected price" value={sub.expectedPrice} />
          </Card>
          <Card title="Lead Status">
            <Row label="Stage" value={sub.stage} />
            <Row label="Submitted" value={new Date(sub.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })} />
            <Row label="Reason" value={sub.reason} />
            <Row label="Timeline" value={sub.timeline} />
            <div className="pt-3">
              <label className="input-label">Assigned team member</label>
              <input
                className="input-field !py-2.5"
                placeholder="e.g. Rohit"
                value={sub.assignedTo}
                onChange={(e) => patch({ assignedTo: e.target.value })}
              />
            </div>
          </Card>
          <div className="lg:col-span-3">
            <Card title="Internal Notes & Observations">
              <div className="space-y-3 mb-5">
                {sub.internalNotes.length === 0 && (
                  <p className="text-sm text-ink-faint">No notes yet — add call notes, pricing observations, red flags.</p>
                )}
                {sub.internalNotes.map((n, i) => (
                  <div key={i} className="bg-stone-50 border border-stone-200/70 rounded-xl px-4 py-3">
                    <p className="text-[14px] text-ink leading-relaxed">{n.text}</p>
                    <p className="text-[11px] font-bold text-ink-faint mt-1.5 uppercase tracking-wide">
                      {new Date(n.at).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}
                    </p>
                  </div>
                ))}
              </div>
              <div className="flex gap-3">
                <input
                  className="input-field !py-2.5"
                  placeholder="Add a note…"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && note.trim()) {
                      patch({ internalNotes: [...sub.internalNotes, { at: new Date().toISOString(), text: note.trim() }] });
                      setNote("");
                    }
                  }}
                />
                <button
                  className="btn-primary !py-2.5 !px-5"
                  onClick={() => {
                    if (!note.trim()) return;
                    patch({ internalNotes: [...sub.internalNotes, { at: new Date().toISOString(), text: note.trim() }] });
                    setNote("");
                  }}
                >
                  <Plus size={15} /> Add
                </button>
              </div>
            </Card>
          </div>
        </div>
      )}

      {tab === "Property Details" && (
        <div className="grid lg:grid-cols-2 gap-5">
          <Card title="Location & Basics">
            <Row label="Property type" value={sub.propertyType} />
            <Row label="City / market" value={sub.city} />
            <Row label="Sector / locality" value={sub.locality} />
            <Row label="Address" value={sub.address} />
            <Row label="Size" value={`${sub.size} ${sub.sizeUnit}`} />
            <Row label="Age" value={sub.age} />
            <Row label="Furnishing" value={sub.furnishing} />
            <Row label="Facing / position" value={sub.facing} />
          </Card>
          <Card title="Type-Specific & Intent">
            {sub.plotKind && <Row label="Plot category" value={sub.plotKind} />}
            {sub.cornerPlot && <Row label="Corner plot" value={sub.cornerPlot} />}
            {sub.roadWidth && <Row label="Road width" value={sub.roadWidth} />}
            {sub.possession && <Row label="Possession" value={sub.possession} />}
            {sub.bedrooms && <Row label="Bedrooms" value={sub.bedrooms} />}
            {sub.bathrooms && <Row label="Bathrooms" value={sub.bathrooms} />}
            {sub.floor && <Row label="Floor" value={sub.floor} />}
            {sub.currentUse && <Row label="Current use" value={sub.currentUse} />}
            {sub.leaseStatus && <Row label="Lease status" value={sub.leaseStatus} />}
            {sub.expectedRent && <Row label="Rent" value={sub.expectedRent} />}
            <Row label="Occupancy" value={sub.occupancy} />
            <Row label="Reason for valuation" value={sub.reason} />
            <Row label="Selling timeline" value={sub.timeline} />
            <Row label="Expected price" value={sub.expectedPrice} />
            {sub.notes && (
              <div className="mt-4 bg-brass-50 border border-brass-200/60 rounded-xl px-4 py-3">
                <p className="text-[11px] font-bold uppercase tracking-wide text-brass-700 mb-1">Owner notes</p>
                <p className="text-[14px] text-ink">{sub.notes}</p>
              </div>
            )}
          </Card>
        </div>
      )}

      {tab === "Documents" && (
        <div className="grid lg:grid-cols-2 gap-5">
          <Card title="Readiness Snapshot">
            <Row label="Registry / sale deed" value={sub.registryAvailable} />
            <Row label="Home loan" value={sub.homeLoan} />
            <Row label="Ownership clear" value={sub.ownershipClear} />
            {sub.legalNotes && (
              <div className="mt-4 bg-red-50 border border-red-100 rounded-xl px-4 py-3">
                <p className="text-[11px] font-bold uppercase tracking-wide text-red-600 mb-1">Disclosed by owner</p>
                <p className="text-[14px] text-ink">{sub.legalNotes}</p>
              </div>
            )}
          </Card>
          <Card
            title="Document Tracking"
            action={
              <button
                className="text-[13px] font-bold text-brass-600 inline-flex items-center gap-1 hover:text-brass-700"
                onClick={() => {
                  const name = prompt("Document name (e.g. Registry / Sale deed):");
                  if (name?.trim()) patch({ documents: [...sub.documents, { name: name.trim(), status: "Requested" }] });
                }}
              >
                <Plus size={14} /> Request doc
              </button>
            }
          >
            {sub.documents.length === 0 && <p className="text-sm text-ink-faint">No documents tracked yet.</p>}
            <div className="space-y-2.5">
              {sub.documents.map((d, i) => (
                <div key={i} className="flex items-center justify-between gap-4 bg-stone-50 border border-stone-200/70 rounded-xl px-4 py-3">
                  <span className="flex items-center gap-2.5 text-[14px] font-semibold text-ink">
                    <FileText size={15} className="text-brass-500" /> {d.name}
                  </span>
                  <select
                    className="text-[13px] font-bold rounded-full border border-stone-200 px-3 py-1.5 bg-white cursor-pointer"
                    value={d.status}
                    onChange={(e) => {
                      const docs = [...sub.documents];
                      docs[i] = { ...d, status: e.target.value };
                      patch({ documents: docs });
                    }}
                  >
                    {["Requested", "Received", "Verified", "Missing"].map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {tab === "Market Review" && (
        <Card title="Comparables, Benchmarks & Area Observations">
          <p className="text-sm text-ink-muted mb-4">
            Record comparable listings, micro-market notes, benchmark comments and the site-visit decision.
          </p>
          <textarea
            className="input-field min-h-[220px] font-mono text-[13.5px]"
            placeholder={"e.g.\n• 200 sq yd, same sector — asking ₹52k/sq yd\n• Corner premium in this pocket ~8–10%\n• Inventory tone: tight, 3 active listings"}
            value={sub.valuation.marketComments}
            onChange={(e) => patch({ valuation: { ...sub.valuation, marketComments: e.target.value } })}
          />
        </Card>
      )}

      {tab === "Site Visit" && (
        <div className="grid lg:grid-cols-2 gap-5">
          <Card title="Visit Plan">
            <div className="space-y-5">
              <div>
                <label className="input-label">Visit required?</label>
                <div className="flex gap-2.5">
                  {["Yes", "No"].map((v) => (
                    <button
                      key={v}
                      onClick={() => patch({ siteVisit: { ...sub.siteVisit, required: v } })}
                      className={sub.siteVisit.required === v ? "chip-active" : "chip-idle"}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="input-label">Visit date</label>
                <input
                  type="date"
                  className="input-field"
                  value={sub.siteVisit.date}
                  onChange={(e) => patch({ siteVisit: { ...sub.siteVisit, date: e.target.value } })}
                />
              </div>
              <div>
                <label className="input-label">Assigned person</label>
                <input
                  className="input-field"
                  placeholder="Team member"
                  value={sub.siteVisit.assignee}
                  onChange={(e) => patch({ siteVisit: { ...sub.siteVisit, assignee: e.target.value } })}
                />
              </div>
            </div>
          </Card>
          <Card title="Visit Notes & Observations">
            <textarea
              className="input-field min-h-[220px]"
              placeholder="Physical condition, access, frontage, neighbourhood quality, presentation issues affecting saleability…"
              value={sub.siteVisit.notes}
              onChange={(e) => patch({ siteVisit: { ...sub.siteVisit, notes: e.target.value } })}
            />
          </Card>
        </div>
      )}

      {tab === "Valuation" && (
        <div className="grid lg:grid-cols-2 gap-5">
          <Card title="Valuation Summary">
            <div className="space-y-5">
              <div>
                <label className="input-label">Estimated value range</label>
                <input
                  className="input-field font-bold text-navy-950"
                  placeholder="e.g. ₹1.28 – 1.42 Cr"
                  value={sub.valuation.range}
                  onChange={(e) => patch({ valuation: { ...sub.valuation, range: e.target.value } })}
                />
              </div>
              <div>
                <label className="input-label">Recommended listing range</label>
                <input
                  className="input-field"
                  placeholder="e.g. ₹1.45 Cr asking"
                  value={sub.valuation.listingRange}
                  onChange={(e) => patch({ valuation: { ...sub.valuation, listingRange: e.target.value } })}
                />
              </div>
              <div>
                <label className="input-label">Quick-sale note</label>
                <input
                  className="input-field"
                  placeholder="e.g. ₹1.22 Cr likely for 30-day close"
                  value={sub.valuation.quickSaleNote}
                  onChange={(e) => patch({ valuation: { ...sub.valuation, quickSaleNote: e.target.value } })}
                />
              </div>
            </div>
          </Card>
          <Card title="Owner-Facing Summary">
            <div className="space-y-5">
              <div>
                <label className="input-label">Saleability concerns</label>
                <textarea
                  className="input-field min-h-[80px]"
                  placeholder="Factors affecting buyer confidence, transaction speed…"
                  value={sub.valuation.concerns}
                  onChange={(e) => patch({ valuation: { ...sub.valuation, concerns: e.target.value } })}
                />
              </div>
              <div>
                <label className="input-label">Next-step recommendation</label>
                <textarea
                  className="input-field min-h-[80px]"
                  placeholder="What we recommend the owner does next…"
                  value={sub.valuation.nextStep}
                  onChange={(e) => patch({ valuation: { ...sub.valuation, nextStep: e.target.value } })}
                />
              </div>
              <button
                className="btn-gold w-full"
                onClick={() => patch({ stage: "Shared with owner" })}
              >
                <Save size={16} /> Mark Valuation as Shared
              </button>
            </div>
          </Card>
        </div>
      )}

      {tab === "Sale Support" && (
        <Card title="Sell-Through-Us Conversion">
          <p className="text-sm text-ink-muted mb-5">After valuation, what does the owner want?</p>
          <div className="flex flex-wrap gap-2.5 mb-6">
            {["Valuation only", "Consultation", "Listing support", "Premium seller support", "Not interested yet", "Undecided"].map((v) => (
              <button
                key={v}
                onClick={() => patch({ sellIntent: v })}
                className={sub.sellIntent === v ? "chip-active" : "chip-idle"}
              >
                {v}
              </button>
            ))}
          </div>
          {["Listing support", "Premium seller support"].includes(sub.sellIntent) && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-5 py-4 flex items-center gap-3">
              <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
              <p className="text-[14px] font-semibold text-emerald-800">
                Conversion! Move stage to &ldquo;Sell-assist discussion&rdquo; and prepare the pricing &amp; positioning strategy.
              </p>
            </div>
          )}
        </Card>
      )}
    </AdminShell>
  );
}
