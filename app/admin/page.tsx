"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Search,
  Flag,
  ArrowUpRight,
  Inbox,
  Scale,
  Handshake,
  Clock,
} from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import { getSubmissions, type Submission } from "@/lib/store";
import { PIPELINE_STAGES } from "@/lib/data";
import clsx from "clsx";

function stageColor(stage: string) {
  if (stage === "New submission") return "bg-blue-50 text-blue-700 border-blue-200";
  if (["Valuation prepared", "Shared with owner"].includes(stage))
    return "bg-emerald-50 text-emerald-700 border-emerald-200";
  if (["Sell-assist discussion", "Selling support active"].includes(stage))
    return "bg-brass-50 text-brass-700 border-brass-200";
  if (stage === "Closed / on hold") return "bg-stone-100 text-ink-muted border-stone-200";
  return "bg-navy-50 text-navy-700 border-navy-200";
}

function timeAgo(iso: string) {
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  return `${days}d ago`;
}

export default function AdminPage() {
  const [subs, setSubs] = useState<Submission[]>([]);
  const [q, setQ] = useState("");
  const [stageFilter, setStageFilter] = useState("All");

  useEffect(() => {
    setSubs(getSubmissions());
  }, []);

  const filtered = subs.filter((s) => {
    const matchQ =
      !q ||
      [s.id, s.name, s.city, s.locality, s.propertyType].join(" ").toLowerCase().includes(q.toLowerCase());
    const matchStage = stageFilter === "All" || s.stage === stageFilter;
    return matchQ && matchStage;
  });

  const stats = [
    { label: "Total submissions", value: subs.length, icon: Inbox, tone: "text-navy-700 bg-navy-50" },
    { label: "New this week", value: subs.filter((s) => Date.now() - new Date(s.createdAt).getTime() < 7 * 86400000).length, icon: Clock, tone: "text-blue-700 bg-blue-50" },
    { label: "Valuations in progress", value: subs.filter((s) => ["Market review in progress", "Site visit required", "Site visit completed", "Valuation prepared"].includes(s.stage)).length, icon: Scale, tone: "text-brass-700 bg-brass-50" },
    { label: "Sell-assist active", value: subs.filter((s) => ["Sell-assist discussion", "Selling support active"].includes(s.stage)).length, icon: Handshake, tone: "text-emerald-700 bg-emerald-50" },
  ];

  return (
    <AdminShell>
      <div className="flex items-end justify-between flex-wrap gap-4 mb-8">
        <div>
          <h1 className="font-display text-3xl font-semibold text-navy-950">Property Submissions</h1>
          <p className="text-ink-muted mt-1 text-[15px]">Valuation pipeline across Tricity — newest first.</p>
        </div>
      </div>

      {/* stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((s) => (
          <div key={s.label} className="bg-white rounded-2xl border border-stone-200 p-5 shadow-card">
            <div className="flex items-center justify-between">
              <span className={clsx("flex h-10 w-10 items-center justify-center rounded-xl", s.tone)}>
                <s.icon size={18} />
              </span>
              <span className="font-display text-3xl font-semibold text-navy-950">{s.value}</span>
            </div>
            <p className="text-[13px] font-semibold text-ink-muted mt-3">{s.label}</p>
          </div>
        ))}
      </div>

      {/* filters */}
      <div className="flex flex-wrap items-center gap-3 mb-5">
        <div className="relative flex-1 min-w-[220px] max-w-sm">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-faint" />
          <input
            className="input-field !pl-11 !py-2.5"
            placeholder="Search by name, ID, area…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <select
          className="input-field !py-2.5 !w-auto"
          value={stageFilter}
          onChange={(e) => setStageFilter(e.target.value)}
        >
          <option>All</option>
          {PIPELINE_STAGES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>

      {/* table */}
      <div className="bg-white rounded-2xl border border-stone-200 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-stone-200 bg-stone-50">
                {["Lead", "Property", "Location", "Timeline", "Stage", "Assigned", "Submitted", ""].map((h) => (
                  <th key={h} className="px-5 py-3.5 text-[11.5px] font-bold uppercase tracking-[0.12em] text-ink-muted whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((s) => (
                <tr key={s.id} className="border-b border-stone-100 last:border-0 hover:bg-brass-50/30 transition-colors group">
                  <td className="px-5 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2.5">
                      {s.priority && <Flag size={13} className="text-red-500 fill-red-500" />}
                      <div>
                        <p className="font-bold text-navy-950 text-[14.5px]">{s.name || "—"}</p>
                        <p className="text-xs text-ink-faint font-semibold">{s.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    <p className="font-semibold text-ink text-[14px]">{s.propertyType}</p>
                    <p className="text-xs text-ink-muted">{s.size ? `${s.size} ${s.sizeUnit}` : ""}</p>
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    <p className="font-semibold text-ink text-[14px]">{s.city}</p>
                    <p className="text-xs text-ink-muted max-w-[180px] truncate">{s.locality}</p>
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap text-[13.5px] font-medium text-ink-soft">{s.timeline || "—"}</td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    <span className={clsx("inline-block text-[12px] font-bold border rounded-full px-3 py-1", stageColor(s.stage))}>
                      {s.stage}
                    </span>
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap text-[13.5px] font-semibold text-ink-soft">
                    {s.assignedTo || <span className="text-ink-faint">Unassigned</span>}
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap text-[13.5px] text-ink-muted">{timeAgo(s.createdAt)}</td>
                  <td className="px-5 py-4">
                    <Link
                      href={`/admin/${s.id}`}
                      className="inline-flex items-center gap-1.5 text-[13px] font-bold text-navy-800 bg-navy-50 hover:bg-navy-950 hover:text-white rounded-full px-4 py-2 transition-colors whitespace-nowrap"
                    >
                      Open <ArrowUpRight size={13} />
                    </Link>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-5 py-16 text-center text-ink-muted">
                    No submissions match your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
