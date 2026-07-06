/**
 * SpecMatch — Investor Demo · SINGLE SOURCE OF ALL DEMO DATA
 * =========================================================
 * Every requirement, offer fact, verdict, citation, verbatim string, chart
 * number and matrix row lives here. UI components never hardcode data inline.
 *
 * Citations verified word-for-word against the three bundled PDFs
 * (PRD Part 5). Do NOT paraphrase any `verbatim` string or change any verdict.
 *
 * Evidence-Drawer highlight rectangles (`rect`, percent-of-page units) are
 * best-effort positions measured against the bundled PDFs — the PRD leaves
 * these to the build (§5.5).
 */

export type Verdict =
  | "complies"
  | "superior"
  | "deviates"
  | "not_stated"
  | "assertion_only"
  | "needs_review"
  | "not_applicable";

export type Outcome = "acceptable" | "conditional" | "not_acceptable";

export type Category = "Electrical" | "Mechanical/Construction" | "Thermal" | "Operational";

export type VendorId = "apex" | "shakti";

export interface Rect {
  /** all values 0–100, percent of page */
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface Citation {
  pdf: string;
  page: number;
  clause: string;
  rect: Rect;
}

export interface Requirement {
  id: string;
  parameter: string;
  displayText: string;
  category: Category;
  citation: Citation;
  verbatim: string;
}

export interface VendorRow {
  reqId: string;
  offered: string;
  citation: Citation | null;
  verbatim: string | null;
  verdict: Verdict;
  note?: string;
  /** shown inline as an assumption chip on the row (Apex R1) */
  assumption?: string;
}

export interface Vendor {
  id: VendorId;
  name: string;
  shortName: string;
  docFile: string;
  docLabel: string;
  revision: string;
  outcome: Outcome;
  distribution: Partial<Record<Verdict, number>>;
  rows: VendorRow[];
  exports: { pdf: string; xlsx: string; json: string };
}

// ── Documents ────────────────────────────────────────────────
export const SPEC_DOC = {
  file: "/demo-docs/BARC_Tender.pdf",
  label: "BARC_Tender.pdf",
  title: "BARC Triplex Pump specification",
  pages: 25,
};

export const PROJECT = {
  id: "demo",
  title: "BARC Triplex Pump — Motor Package",
  subject: "motor",
};

// ── 5.1 Specification requirements (source: BARC_Tender.pdf) ──
const SPEC = SPEC_DOC.file;

export const REQUIREMENTS: Requirement[] = [
  {
    id: "R1",
    parameter: "motor_rated_output",
    displayText:
      "Motor kW rating: 110% of maximum pump kW requirement considering 120% of rated flow",
    category: "Electrical",
    citation: { pdf: SPEC, page: 22, clause: "Annexure-II 2(b)", rect: { x: 10, y: 34, w: 80, h: 6 } },
    verbatim:
      "kW/ HP rating : Should be 110% of maximum kW/HP Requirement of the pump considering 120 % of the flow corresponding to rated discharge pressure.",
  },
  {
    id: "R2",
    parameter: "efficiency_class",
    displayText: "Efficiency IE3 minimum",
    category: "Electrical",
    citation: { pdf: SPEC, page: 22, clause: "Annexure-II 2(g)", rect: { x: 10, y: 52, w: 55, h: 4.5 } },
    verbatim: "Efficiency : IE3 minimum",
  },
  {
    id: "R3",
    parameter: "enclosure_protection",
    displayText: "TEFC enclosure, degree of protection IP55",
    category: "Mechanical/Construction",
    citation: { pdf: SPEC, page: 22, clause: "Annexure-II 4", rect: { x: 10, y: 64, w: 60, h: 4.5 } },
    verbatim: "Degree of protection : TEFC, IP-55",
  },
  {
    id: "R4",
    parameter: "terminal_box_protection",
    displayText: "Terminal box protection equal to or better than IP66",
    category: "Mechanical/Construction",
    citation: { pdf: SPEC, page: 19, clause: "Section B 4.6", rect: { x: 10, y: 44, w: 78, h: 5.5 } },
    verbatim:
      "Terminal boxes should be totally water proof and protection should be equal to or better than IP 66.",
  },
  {
    id: "R5",
    parameter: "insulation_temp_rise",
    displayText: "Class F insulation; temperature rise limited to Class B",
    category: "Thermal",
    citation: { pdf: SPEC, page: 19, clause: "Section B 4.5", rect: { x: 10, y: 33, w: 80, h: 7 } },
    verbatim:
      "Motor shall be provided with Class F insulation except when stated otherwise. However the temperature rise of windings should be limited to those for Class-B for normal operation.",
  },
  {
    id: "R6",
    parameter: "starting_current",
    displayText: "Starting current not to exceed 6× full load current (DOL)",
    category: "Electrical",
    citation: { pdf: SPEC, page: 23, clause: "Annexure-II 9(c)", rect: { x: 10, y: 28, w: 78, h: 5 } },
    verbatim:
      "Maximum starting current : Not to exceed 6 times of the rated full load current under DOL starting",
  },
  {
    id: "R7",
    parameter: "supply_variation",
    displayText:
      "415 V ± 10%; sustained combined voltage+frequency variation 10% (arithmetic addition)",
    category: "Electrical",
    citation: { pdf: SPEC, page: 17, clause: "Section B 3.1", rect: { x: 10, y: 40, w: 80, h: 8.5 } },
    verbatim:
      "Rated voltage and its variation 415 V ± 10% at 50 Hz. Sustained Combined variation of frequency and voltage (arithmetic addition) 10 %",
  },
  {
    id: "R8",
    parameter: "design_ambient",
    displayText: "Suitable for ambient up to 50 °C",
    category: "Thermal",
    citation: { pdf: SPEC, page: 17, clause: "Section B 3.1", rect: { x: 10, y: 54, w: 72, h: 4.5 } },
    verbatim: "Ambient temperature at the location of motor 10 to 50 °C",
  },
  {
    id: "R9",
    parameter: "duty",
    displayText: "S1 continuous duty",
    category: "Operational",
    citation: { pdf: SPEC, page: 22, clause: "Annexure-II 6", rect: { x: 10, y: 58, w: 70, h: 4.5 } },
    verbatim: "Duty (whether any service Factor intended) : Yes, S1, Continuous",
  },
  {
    id: "R10",
    parameter: "winding_thermostat",
    displayText: "Stator winding thermostat, one per phase",
    category: "Mechanical/Construction",
    citation: { pdf: SPEC, page: 5, clause: "Section A 3.7(A)", rect: { x: 10, y: 46, w: 78, h: 5 } },
    verbatim: "Thermostat on stator winding for protection against overheating in each phase.",
  },
  {
    id: "R11",
    parameter: "bearing_type",
    displayText: "Antifriction bearing type",
    category: "Mechanical/Construction",
    citation: { pdf: SPEC, page: 23, clause: "Annexure-II 15", rect: { x: 10, y: 62, w: 55, h: 4.5 } },
    verbatim: "Bearing type : antifriction",
  },
  {
    id: "R12",
    parameter: "vibration",
    displayText: "Vibration limit as per ISO 10816",
    category: "Operational",
    citation: { pdf: SPEC, page: 23, clause: "Annexure-II 16", rect: { x: 10, y: 68, w: 60, h: 4.5 } },
    verbatim: "Vibration limit : as per ISO 10816",
  },
  {
    id: "R13",
    parameter: "painting",
    displayText: "One coat primer + two coats paint per industrial standard and site condition",
    category: "Mechanical/Construction",
    citation: { pdf: SPEC, page: 20, clause: "Section B 5", rect: { x: 10, y: 50, w: 82, h: 6 } },
    verbatim:
      "treated with one coat of primer and finished with two coats of paint as per the industrial standard and as per the site condition.",
  },
];

// ── 5.2 Vendor A — Apex Motors India Pvt. Ltd. ───────────────
const APEX = "/demo-docs/Apex_Motors_Technical_Offer_AMX-225M-4.pdf";

const APEX_ROWS: VendorRow[] = [
  {
    reqId: "R1",
    offered: "22 kW",
    citation: { pdf: APEX, page: 1, clause: "2.1", rect: { x: 8, y: 26, w: 84, h: 5 } },
    verbatim: "Rated output: 22 kW at 415 V, 50 Hz, 4 pole, 1475 rpm (synchronous 1500 rpm).",
    verdict: "complies",
    assumption:
      "Assumption: pump maximum requirement ~19 kW → 1.1 × 19 ≈ 21 kW → 22 kW next standard rating",
  },
  {
    reqId: "R2",
    offered: "IE4, FL eff. 93.3%",
    citation: { pdf: APEX, page: 1, clause: "2.2", rect: { x: 8, y: 31, w: 86, h: 6 } },
    verbatim:
      "Efficiency class: IE4 (Super Premium Efficiency) as per IS 12615 / IEC 60034-30-1. Full load efficiency 93.3 percent.",
    verdict: "superior",
    note: "IE4 exceeds IE3 minimum",
  },
  {
    reqId: "R3",
    offered: "TEFC IP55",
    citation: { pdf: APEX, page: 1, clause: "2.3", rect: { x: 8, y: 38, w: 80, h: 4.5 } },
    verbatim: "Enclosure: TEFC, degree of protection IP55 as per IS/IEC 60034-5.",
    verdict: "complies",
  },
  {
    reqId: "R4",
    offered: "IP66 cast iron",
    citation: { pdf: APEX, page: 1, clause: "2.4", rect: { x: 8, y: 43, w: 86, h: 6 } },
    verbatim:
      "Terminal box: cast iron, degree of protection IP66, rotatable in steps of 90 degrees, positioned right hand side viewed from driving end.",
    verdict: "complies",
  },
  {
    reqId: "R5",
    offered: "Class F / rise Class B",
    citation: { pdf: APEX, page: 1, clause: "2.5", rect: { x: 8, y: 50, w: 84, h: 5 } },
    verbatim:
      "Insulation: Class F insulation system with temperature rise limited to Class B limits at rated output.",
    verdict: "complies",
  },
  {
    reqId: "R6",
    offered: "5.8 × FLC",
    citation: { pdf: APEX, page: 1, clause: "2.6", rect: { x: 8, y: 56, w: 78, h: 4.5 } },
    verbatim: "Starting: direct on line (DOL). Starting current 5.8 times full load current.",
    verdict: "complies",
    note: "5.8 ≤ 6.0",
  },
  {
    reqId: "R7",
    offered: "Combined ±10% stated",
    citation: { pdf: APEX, page: 1, clause: "2.7", rect: { x: 8, y: 61, w: 88, h: 6 } },
    verbatim:
      "Supply system: 415 V plus/minus 10 percent, 50 Hz plus/minus 5 percent, combined variation plus/minus 10 percent (absolute sum).",
    verdict: "complies",
  },
  {
    reqId: "R8",
    offered: "50 °C",
    citation: { pdf: APEX, page: 1, clause: "2.8", rect: { x: 8, y: 68, w: 76, h: 4.5 } },
    verbatim: "Design ambient temperature: 50 deg C, altitude up to 1000 m above MSL.",
    verdict: "complies",
  },
  {
    reqId: "R9",
    offered: "S1",
    citation: { pdf: APEX, page: 1, clause: "2.9", rect: { x: 8, y: 73, w: 60, h: 4.5 } },
    verbatim: "Duty: S1 (continuous running duty).",
    verdict: "complies",
  },
  {
    reqId: "R10",
    offered: "Thermostats, 1 per phase",
    citation: { pdf: APEX, page: 1, clause: "2.14", rect: { x: 8, y: 78, w: 88, h: 6 } },
    verbatim:
      "Winding protection: stator winding fitted with thermostats, one per phase, wired to the auxiliary terminal box for connection to the purchaser control circuit.",
    verdict: "complies",
  },
  {
    reqId: "R11",
    offered: "Antifriction ball bearings 6312/6309",
    citation: { pdf: APEX, page: 1, clause: "2.11", rect: { x: 8, y: 84, w: 86, h: 5 } },
    verbatim:
      "Bearings: grease lubricated deep groove antifriction ball bearings, DE 6312 ZZ C3 and NDE 6309 ZZ C3.",
    verdict: "complies",
  },
  {
    reqId: "R12",
    offered: "ISO 10816-1 Zone A, 1.8 mm/s RMS",
    citation: { pdf: APEX, page: 1, clause: "2.12", rect: { x: 8, y: 89, w: 88, h: 5.5 } },
    verbatim:
      "Vibration: vibration severity within Zone A limits as per ISO 10816-1. Measured vibration velocity 1.8 mm/s RMS at rated speed, no load.",
    verdict: "complies",
  },
  {
    reqId: "R13",
    offered: "Epoxy primer + two coats epoxy, RAL 5012, 120 µm",
    citation: { pdf: APEX, page: 1, clause: "2.13", rect: { x: 8, y: 20, w: 88, h: 5.5 } },
    verbatim:
      "Painting: surface treated with one coat of epoxy primer and finished with two coats of epoxy paint suitable for industrial site conditions, final shade RAL 5012 blue, total dry film thickness 120 microns minimum.",
    verdict: "complies",
  },
];

// ── 5.3 Vendor B — Shakti Electricals & Engineering Co. ──────
const SHAKTI = "/demo-docs/Shakti_Electricals_Quotation_SE-200L-4.pdf";

const SHAKTI_ROWS: VendorRow[] = [
  {
    reqId: "R1",
    offered: "18.5 kW",
    citation: { pdf: SHAKTI, page: 1, clause: "2.1", rect: { x: 8, y: 26, w: 84, h: 5 } },
    verbatim: "Rated output: 18.5 kW, 415 V, 50 Hz, 4 pole, 1470 rpm, from our standard range.",
    verdict: "deviates",
    note: "Below the 110%-rule rating (≈22 kW required under same assumption)",
  },
  {
    reqId: "R2",
    offered: "IE3, 91.2%",
    citation: { pdf: SHAKTI, page: 1, clause: "2.2", rect: { x: 8, y: 32, w: 78, h: 4.5 } },
    verbatim: "Efficiency class: IE3 as per IS 12615. Full load efficiency 91.2 percent.",
    verdict: "complies",
  },
  {
    reqId: "R3",
    offered: "TEFC IP54",
    citation: { pdf: SHAKTI, page: 1, clause: "2.3", rect: { x: 8, y: 38, w: 80, h: 4.5 } },
    verbatim: "Enclosure: totally enclosed fan cooled, degree of protection IP54.",
    verdict: "deviates",
    note: "IP54 < IP55",
  },
  {
    reqId: "R4",
    offered: "IP55 sheet steel",
    citation: { pdf: SHAKTI, page: 1, clause: "2.4", rect: { x: 8, y: 43, w: 82, h: 4.5 } },
    verbatim: "Terminal box: sheet steel terminal box, degree of protection IP55, top mounted.",
    verdict: "deviates",
    note: "IP55 < IP66",
  },
  {
    reqId: "R5",
    offered: "Class F / rise Class F",
    citation: { pdf: SHAKTI, page: 1, clause: "2.5", rect: { x: 8, y: 49, w: 80, h: 4.5 } },
    verbatim: "Insulation: Class F insulation. Temperature rise within Class F limits at rated output.",
    verdict: "deviates",
    note: "Rise not limited to Class B",
  },
  {
    reqId: "R6",
    offered: "7.0 × FLC",
    citation: { pdf: SHAKTI, page: 1, clause: "2.6", rect: { x: 8, y: 55, w: 76, h: 4.5 } },
    verbatim: "Starting current: 7.0 times full load current at DOL starting.",
    verdict: "deviates",
    note: "7.0 > 6.0",
  },
  {
    reqId: "R7",
    offered: "±10% V, ±5% Hz only",
    citation: { pdf: SHAKTI, page: 1, clause: "2.7", rect: { x: 8, y: 60, w: 82, h: 4.5 } },
    verbatim: "Supply: suitable for 415 V plus/minus 10 percent, 50 Hz plus/minus 5 percent.",
    verdict: "needs_review",
    note: "Combined variation not addressed",
  },
  {
    reqId: "R8",
    offered: "45 °C",
    citation: { pdf: SHAKTI, page: 1, clause: "2.8", rect: { x: 8, y: 66, w: 74, h: 4.5 } },
    verbatim: "Design ambient temperature: 45 deg C, altitude up to 1000 m.",
    verdict: "deviates",
    note: "Below required 50 °C",
  },
  {
    reqId: "R9",
    offered: "S1",
    citation: { pdf: SHAKTI, page: 1, clause: "2.9", rect: { x: 8, y: 71, w: 58, h: 4.5 } },
    verbatim: "Duty: S1 continuous duty.",
    verdict: "complies",
  },
  {
    reqId: "R10",
    offered: "—",
    citation: null,
    verbatim: null,
    verdict: "not_stated",
    note: "Thermostat never mentioned; silence is not compliance",
  },
  {
    reqId: "R11",
    offered: "Ball bearings, reputed make",
    citation: { pdf: SHAKTI, page: 1, clause: "2.11", rect: { x: 8, y: 77, w: 80, h: 4.5 } },
    verbatim: "Bearings: ball bearings at both ends, grease lubricated, of reputed make.",
    verdict: "complies",
    note: "Ball bearings are antifriction type; make/model not specified (noted)",
  },
  {
    reqId: "R12",
    offered: "— (noise figure only)",
    citation: null,
    verbatim: null,
    verdict: "not_stated",
    note: "Vibration per ISO 10816 not addressed",
  },
  {
    reqId: "R13",
    offered: "Synthetic enamel, standard shade",
    citation: { pdf: SHAKTI, page: 1, clause: "2.13", rect: { x: 8, y: 82, w: 82, h: 4.5 } },
    verbatim: "Painting: synthetic enamel paint, manufacturer standard shade (Siemens grey).",
    verdict: "needs_review",
    note: "Enamel offered; suitability for site condition to be confirmed",
  },
];

export const VENDORS: Record<VendorId, Vendor> = {
  apex: {
    id: "apex",
    name: "Apex Motors India Pvt. Ltd.",
    shortName: "Apex Motors",
    docFile: APEX,
    docLabel: "Apex_Motors_Technical_Offer_AMX-225M-4.pdf",
    revision: "Rev 1",
    outcome: "acceptable",
    distribution: { complies: 12, superior: 1 },
    rows: APEX_ROWS,
    exports: {
      pdf: "/demo-exports/SpecMatch_Report_Apex.pdf",
      xlsx: "/demo-exports/SpecMatch_Report_Apex.xlsx",
      json: "/demo-exports/SpecMatch_Report_Apex.json",
    },
  },
  shakti: {
    id: "shakti",
    name: "Shakti Electricals & Engineering Co.",
    shortName: "Shakti Electricals",
    docFile: SHAKTI,
    docLabel: "Shakti_Electricals_Quotation_SE-200L-4.pdf",
    revision: "Rev 1",
    outcome: "not_acceptable",
    distribution: { complies: 3, deviates: 6, needs_review: 2, not_stated: 2 },
    rows: SHAKTI_ROWS,
    exports: {
      pdf: "/demo-exports/SpecMatch_Report_Shakti.pdf",
      xlsx: "/demo-exports/SpecMatch_Report_Shakti.xlsx",
      json: "/demo-exports/SpecMatch_Report_Shakti.json",
    },
  },
};

export const VENDOR_ORDER: VendorId[] = ["apex", "shakti"];

// ── Verdict + outcome display metadata ───────────────────────
export const VERDICT_META: Record<
  Verdict,
  { label: string; color: string; soft: string }
> = {
  complies: { label: "Complies", color: "var(--verdict-complies)", soft: "var(--verdict-complies-soft)" },
  superior: { label: "Superior", color: "var(--verdict-superior)", soft: "var(--verdict-superior-soft)" },
  deviates: { label: "Deviates", color: "var(--verdict-deviates)", soft: "var(--verdict-deviates-soft)" },
  not_stated: { label: "Not stated", color: "var(--verdict-not-stated)", soft: "var(--verdict-not-stated-soft)" },
  assertion_only: { label: "Assertion only", color: "var(--verdict-assertion)", soft: "var(--verdict-assertion-soft)" },
  needs_review: { label: "Needs review", color: "var(--verdict-review)", soft: "var(--verdict-review-soft)" },
  not_applicable: { label: "Not applicable", color: "var(--verdict-na)", soft: "var(--verdict-na-soft)" },
};

export const VERDICT_ORDER: Verdict[] = [
  "complies",
  "superior",
  "deviates",
  "needs_review",
  "not_stated",
  "assertion_only",
  "not_applicable",
];

export const OUTCOME_META: Record<
  Outcome,
  { label: string; color: string; soft: string; blurb: string }
> = {
  acceptable: {
    label: "Acceptable for bid",
    color: "var(--verdict-complies)",
    soft: "var(--verdict-complies-soft)",
    blurb: "Every requirement is met or exceeded, with proof.",
  },
  conditional: {
    label: "Conditional",
    color: "var(--verdict-review)",
    soft: "var(--verdict-review-soft)",
    blurb: "Meets requirements subject to clarifications noted below.",
  },
  not_acceptable: {
    label: "Not acceptable as-is",
    color: "var(--verdict-deviates)",
    soft: "var(--verdict-deviates-soft)",
    blurb: "Open deviations must be resolved before this offer can enter the bid.",
  },
};

export const NOT_STATED_FOOTNOTE = "Not stated never auto-resolves to complies.";
export const SIGNOFF_LINE =
  "Reviewed by: ______ · SpecMatch surfaces evidence; the engineer signs the bid.";

// ── 5.4 Derived display data (deterministic from the rows above) ──
export const CATEGORIES: Category[] = [
  "Electrical",
  "Mechanical/Construction",
  "Thermal",
  "Operational",
];

const reqById = Object.fromEntries(REQUIREMENTS.map((r) => [r.id, r]));

export function getRequirement(id: string): Requirement {
  return reqById[id];
}

/** Per-category verdict breakdown for a vendor — computed once, deterministic. */
export function categoryBreakdown(vendor: Vendor) {
  return CATEGORIES.map((cat) => {
    const rows = vendor.rows.filter((r) => reqById[r.reqId].category === cat);
    const issues = rows.filter((r) =>
      ["deviates", "not_stated", "needs_review", "assertion_only"].includes(r.verdict)
    ).length;
    const ok = rows.length - issues;
    return { category: cat, ok, issues, total: rows.length };
  });
}

export interface MatrixRow {
  reqId: string;
  parameter: string;
  displayText: string;
  category: Category;
  apex: { offered: string; verdict: Verdict };
  shakti: { offered: string; verdict: Verdict };
}

export const MATRIX: MatrixRow[] = REQUIREMENTS.map((r) => {
  const a = VENDORS.apex.rows.find((x) => x.reqId === r.id)!;
  const s = VENDORS.shakti.rows.find((x) => x.reqId === r.id)!;
  return {
    reqId: r.id,
    parameter: r.parameter,
    displayText: r.displayText,
    category: r.category,
    apex: { offered: a.offered, verdict: a.verdict },
    shakti: { offered: s.offered, verdict: s.verdict },
  };
});

// ── App/version metadata (Settings → About) ──────────────────
export const APP_META = {
  version: "Demo-1.0",
  build: "v-demo",
  domainPack: "pumps_motors_v1",
  domainPackVersion: "1.2.0",
  year: 2026,
};
