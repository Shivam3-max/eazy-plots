"use client";

import type { PipelineStage } from "./data";

export type Submission = {
  id: string;
  createdAt: string;
  stage: PipelineStage;
  priority: boolean;
  assignedTo: string;
  // Step 1
  propertyType: string;
  city: string;
  locality: string;
  address: string;
  // Step 2
  size: string;
  sizeUnit: string;
  bedrooms: string;
  bathrooms: string;
  floor: string;
  age: string;
  furnishing: string;
  facing: string;
  plotKind: string;
  cornerPlot: string;
  roadWidth: string;
  possession: string;
  currentUse: string;
  leaseStatus: string;
  expectedRent: string;
  // Step 3
  ownership: string;
  occupancy: string;
  reason: string;
  timeline: string;
  // Step 4
  registryAvailable: string;
  homeLoan: string;
  ownershipClear: string;
  legalNotes: string;
  // Step 5
  expectedPrice: string;
  notes: string;
  name: string;
  mobile: string;
  whatsapp: string;
  email: string;
  callbackTime: string;
  // Admin
  internalNotes: { at: string; text: string }[];
  valuation: {
    range: string;
    listingRange: string;
    quickSaleNote: string;
    marketComments: string;
    concerns: string;
    nextStep: string;
  };
  siteVisit: { required: string; date: string; assignee: string; notes: string };
  documents: { name: string; status: string }[];
  sellIntent: string;
};

const KEY = "eazyplots_submissions";

export const EMPTY_VALUATION = {
  range: "",
  listingRange: "",
  quickSaleNote: "",
  marketComments: "",
  concerns: "",
  nextStep: "",
};

const SEED: Submission[] = [
  {
    id: "EZ-2417",
    createdAt: "2026-07-06T10:20:00.000Z",
    stage: "Market review in progress",
    priority: true,
    assignedTo: "Rohit",
    propertyType: "Plot",
    city: "Mohali",
    locality: "Sector 91, IT City belt",
    address: "",
    size: "256",
    sizeUnit: "sq yd",
    bedrooms: "",
    bathrooms: "",
    floor: "",
    age: "",
    furnishing: "",
    facing: "Park facing",
    plotKind: "Residential",
    cornerPlot: "Yes",
    roadWidth: "40 ft",
    possession: "Possession taken",
    currentUse: "",
    leaseStatus: "",
    expectedRent: "",
    ownership: "Owner",
    occupancy: "Vacant",
    reason: "Planning to sell",
    timeline: "Within 1–3 months",
    registryAvailable: "Yes",
    homeLoan: "No",
    ownershipClear: "Yes",
    legalNotes: "",
    expectedPrice: "₹1.4 Cr",
    notes: "Corner plot near upcoming commercial pocket.",
    name: "Harpreet Singh",
    mobile: "98150 22110",
    whatsapp: "98150 22110",
    email: "harpreet.s@example.com",
    callbackTime: "Evening (5–8 pm)",
    internalNotes: [
      { at: "2026-07-07T09:00:00.000Z", text: "Owner expects ₹1.4 Cr. Recent comparable on 200 sq yd went ~₹52k/sq yd. Corner + 40ft road supports premium." },
    ],
    valuation: { ...EMPTY_VALUATION },
    siteVisit: { required: "Yes", date: "2026-07-11", assignee: "Rohit", notes: "" },
    documents: [
      { name: "Registry / Sale deed", status: "Received" },
      { name: "Possession letter", status: "Requested" },
    ],
    sellIntent: "Undecided",
  },
  {
    id: "EZ-2416",
    createdAt: "2026-07-05T15:40:00.000Z",
    stage: "Valuation prepared",
    priority: false,
    assignedTo: "Simran",
    propertyType: "Apartment",
    city: "Zirakpur",
    locality: "VIP Road, high-rise society",
    address: "",
    size: "1745",
    sizeUnit: "sq ft",
    bedrooms: "3",
    bathrooms: "3",
    floor: "9 of 14",
    age: "6 years",
    furnishing: "Semi-furnished",
    facing: "",
    plotKind: "",
    cornerPlot: "",
    roadWidth: "",
    possession: "",
    currentUse: "",
    leaseStatus: "",
    expectedRent: "",
    ownership: "Co-owner",
    occupancy: "Rented",
    reason: "Investor exit planning",
    timeline: "Within 3–6 months",
    registryAvailable: "Yes",
    homeLoan: "Yes",
    ownershipClear: "Yes",
    legalNotes: "",
    expectedPrice: "₹95 L",
    notes: "",
    name: "Meera Kapoor",
    mobile: "99880 11223",
    whatsapp: "99880 11223",
    email: "meera.k@example.com",
    callbackTime: "Morning (9–12)",
    internalNotes: [
      { at: "2026-07-06T11:30:00.000Z", text: "Society trading ₹5.1–5.4k/sq ft. Rented status narrows buyer pool to investors; suggest ₹88–93L band." },
    ],
    valuation: {
      range: "₹88 L – ₹93 L",
      listingRange: "₹95 L asking",
      quickSaleNote: "₹86–88 L likely for a 30-day close given tenancy.",
      marketComments: "Steady demand on VIP Road; tenanted units transact ~5% below vacant comparables.",
      concerns: "Active home loan — closure letter needed before agreement.",
      nextStep: "Share range on call, propose sell-assist with investor targeting.",
    },
    siteVisit: { required: "No", date: "", assignee: "", notes: "" },
    documents: [
      { name: "Registry / Sale deed", status: "Received" },
      { name: "Loan statement", status: "Requested" },
    ],
    sellIntent: "Listing support",
  },
  {
    id: "EZ-2415",
    createdAt: "2026-07-04T09:05:00.000Z",
    stage: "New submission",
    priority: false,
    assignedTo: "",
    propertyType: "Commercial",
    city: "Chandigarh",
    locality: "Sector 22, showroom row",
    address: "",
    size: "1120",
    sizeUnit: "sq ft",
    bedrooms: "",
    bathrooms: "",
    floor: "Ground",
    age: "20+ years",
    furnishing: "",
    facing: "",
    plotKind: "",
    cornerPlot: "",
    roadWidth: "",
    possession: "",
    currentUse: "Retail — leased",
    leaseStatus: "Leased",
    expectedRent: "₹1.1 L / month",
    ownership: "Family representative",
    occupancy: "Rented",
    reason: "Inherited / family property",
    timeline: "Just exploring",
    registryAvailable: "Not sure",
    homeLoan: "No",
    ownershipClear: "Not sure",
    legalNotes: "Property held jointly by three siblings.",
    expectedPrice: "",
    notes: "Family wants clarity before deciding between hold vs sell.",
    name: "Arjun Malhotra",
    mobile: "98722 33445",
    whatsapp: "98722 33445",
    email: "arjun.m@example.com",
    callbackTime: "Afternoon (12–5)",
    internalNotes: [],
    valuation: { ...EMPTY_VALUATION },
    siteVisit: { required: "", date: "", assignee: "", notes: "" },
    documents: [],
    sellIntent: "",
  },
];

function read(): Submission[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) {
      localStorage.setItem(KEY, JSON.stringify(SEED));
      return SEED;
    }
    return JSON.parse(raw);
  } catch {
    return SEED;
  }
}

function write(subs: Submission[]) {
  localStorage.setItem(KEY, JSON.stringify(subs));
}

export function getSubmissions(): Submission[] {
  return read().sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export function getSubmission(id: string): Submission | undefined {
  return read().find((s) => s.id === id);
}

export function addSubmission(data: Partial<Submission>): Submission {
  const subs = read();
  const num = 2400 + subs.length + Math.floor(Math.random() * 60);
  const sub: Submission = {
    id: `EZ-${num}`,
    createdAt: new Date().toISOString(),
    stage: "New submission",
    priority: false,
    assignedTo: "",
    propertyType: "",
    city: "",
    locality: "",
    address: "",
    size: "",
    sizeUnit: "sq yd",
    bedrooms: "",
    bathrooms: "",
    floor: "",
    age: "",
    furnishing: "",
    facing: "",
    plotKind: "",
    cornerPlot: "",
    roadWidth: "",
    possession: "",
    currentUse: "",
    leaseStatus: "",
    expectedRent: "",
    ownership: "",
    occupancy: "",
    reason: "",
    timeline: "",
    registryAvailable: "",
    homeLoan: "",
    ownershipClear: "",
    legalNotes: "",
    expectedPrice: "",
    notes: "",
    name: "",
    mobile: "",
    whatsapp: "",
    email: "",
    callbackTime: "",
    internalNotes: [],
    valuation: { ...EMPTY_VALUATION },
    siteVisit: { required: "", date: "", assignee: "", notes: "" },
    documents: [],
    sellIntent: "",
    ...data,
  };
  write([...subs, sub]);
  return sub;
}

export function updateSubmission(id: string, patch: Partial<Submission>) {
  const subs = read().map((s) => (s.id === id ? { ...s, ...patch } : s));
  write(subs);
}
