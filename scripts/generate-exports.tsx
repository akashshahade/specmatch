/**
 * Build-time export generator.
 * Renders the 6 static demo exports (PDF/XLSX/JSON × Apex + Shakti) into
 * /public/demo-exports/ straight from src/data/fixtures.ts, so every
 * downloadable file matches what's on screen exactly. Run: `npm run gen:exports`.
 */
import * as fs from "node:fs";
import * as path from "node:path";
import * as React from "react";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import {
  Document,
  Page,
  View,
  Text,
  StyleSheet,
  renderToBuffer,
} from "@react-pdf/renderer";
import ExcelJS from "exceljs";
import {
  VENDORS,
  VENDOR_ORDER,
  REQUIREMENTS,
  categoryBreakdown,
  VERDICT_META,
  OUTCOME_META,
  SPEC_DOC,
  PROJECT,
  SIGNOFF_LINE,
  NOT_STATED_FOOTNOTE,
  APP_META,
  type Vendor,
  type Verdict,
} from "../src/data/fixtures";

const OUT_DIR = path.resolve(process.cwd(), "public/demo-exports");
const DATE = "6 July 2026";
const GENERATED = new Date().toLocaleString("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

// print-safe hex palette (screen uses CSS vars)
const HEX: Record<string, string> = {
  ink: "#111111",
  ink2: "#31302e",
  muted: "#615d59",
  faint: "#a39e98",
  hairline: "#e6e6e6",
  soft: "#f6f5f4",
  primary: "#0075de",
};
const V_HEX: Record<Verdict, string> = {
  complies: "#1aae39",
  superior: "#2a9d99",
  deviates: "#c2410c",
  not_stated: "#615d59",
  assertion_only: "#6b3fa0",
  needs_review: "#b45309",
  not_applicable: "#a39e98",
};
const O_HEX = { acceptable: "#1aae39", conditional: "#b45309", not_acceptable: "#c2410c" };

const ISSUE: Verdict[] = ["deviates", "not_stated", "needs_review", "assertion_only"];
const reqOf = (id: string) => REQUIREMENTS.find((r) => r.id === id)!;

// ── PDF ──────────────────────────────────────────────────────
const s = StyleSheet.create({
  page: { paddingTop: 44, paddingBottom: 62, paddingHorizontal: 46, fontSize: 9, color: HEX.ink, fontFamily: "Helvetica", lineHeight: 1.35 },
  wordmark: { fontSize: 9, fontFamily: "Helvetica-Bold", color: HEX.primary, letterSpacing: 1.5 },
  h1: { fontSize: 19, fontFamily: "Helvetica-Bold", marginTop: 10, lineHeight: 1.2 },
  hr: { borderBottomWidth: 1, borderColor: HEX.hairline, marginVertical: 14 },
  metaRow: { flexDirection: "row", marginBottom: 5 },
  metaLabel: { width: 96, fontSize: 8.5, color: HEX.faint },
  metaValue: { flex: 1, fontSize: 9, color: HEX.ink2 },
  outcomeRow: { flexDirection: "row", alignItems: "center" },
  outcomeDot: { width: 10, height: 10, borderRadius: 5, marginRight: 7 },
  outcomeLabel: { fontSize: 14, fontFamily: "Helvetica-Bold" },
  counts: { fontSize: 9, color: HEX.muted, marginTop: 7 },
  sectionTitle: { fontSize: 8.5, fontFamily: "Helvetica-Bold", color: HEX.faint, letterSpacing: 0.8, marginTop: 22, marginBottom: 9 },
  distBar: { flexDirection: "row", height: 9, borderRadius: 5, overflow: "hidden" },
  legendRow: { flexDirection: "row", flexWrap: "wrap", marginTop: 9 },
  legendItem: { flexDirection: "row", alignItems: "center", marginRight: 15, marginBottom: 4 },
  dot: { width: 6, height: 6, borderRadius: 3, marginRight: 4 },
  legendText: { fontSize: 8.5, color: HEX.ink2 },
  catRow: { flexDirection: "row", alignItems: "center", marginBottom: 6 },
  catLabel: { width: 128, fontSize: 8.5, color: HEX.muted },
  catTrack: { flex: 1, height: 8, backgroundColor: HEX.soft, borderRadius: 4, flexDirection: "row", overflow: "hidden" },
  catCount: { width: 46, fontSize: 8, color: HEX.faint, textAlign: "right", marginLeft: 8 },
  tHead: { flexDirection: "row", borderBottomWidth: 1.2, borderColor: HEX.ink2, paddingBottom: 6 },
  tRow: { flexDirection: "row", borderBottomWidth: 0.6, borderColor: HEX.hairline, paddingVertical: 6 },
  th: { fontSize: 7.5, fontFamily: "Helvetica-Bold", color: HEX.faint, letterSpacing: 0.5, paddingRight: 6 },
  td: { fontSize: 8.5, color: HEX.ink, paddingRight: 6 },
  vRow: { flexDirection: "row", alignItems: "center" },
  vdot: { width: 6, height: 6, borderRadius: 3, marginRight: 4 },
  evItem: { marginBottom: 12 },
  evTitle: { fontSize: 9, fontFamily: "Helvetica-Bold", marginBottom: 4 },
  evBox: { padding: 8, backgroundColor: HEX.soft, borderRadius: 4, marginBottom: 4 },
  evLabel: { fontSize: 7, fontFamily: "Helvetica-Bold", color: HEX.faint, letterSpacing: 0.4, marginBottom: 2 },
  evText: { fontSize: 8.5, color: HEX.ink2 },
  disclaimer: { fontSize: 8, color: HEX.muted, marginTop: 22 },
  signBox: { marginTop: 10, borderWidth: 1, borderColor: HEX.hairline, borderRadius: 6, padding: 14 },
  footer: { position: "absolute", bottom: 22, left: 46, right: 46, fontSize: 8.5, color: HEX.ink2, textAlign: "left" },
});

function metaRow(label: string, value: string) {
  return React.createElement(
    View,
    { style: s.metaRow, key: label },
    React.createElement(Text, { style: s.metaLabel }, label),
    React.createElement(Text, { style: s.metaValue }, value)
  );
}

function ReportPdf({ vendor }: { vendor: Vendor }) {
  const dist = Object.entries(vendor.distribution) as [Verdict, number][];
  const total = dist.reduce((a, [, n]) => a + n, 0);
  const cats = categoryBreakdown(vendor).filter((c) => c.total > 0);
  const o = OUTCOME_META[vendor.outcome];
  const evidenceRows = vendor.rows.filter((r) => ISSUE.includes(r.verdict));
  const countText = dist.map(([v, n]) => `${n} ${VERDICT_META[v].label}`).join("   ·   ");

  const cols = { req: 236, off: 118, verdict: 78, clause: 62 };

  return React.createElement(
    Document,
    { title: `SpecMatch Report — ${vendor.shortName}`, author: "SpecMatch" },
    React.createElement(
      Page,
      { size: "A4", style: s.page },

      // footer (fixed on every page — declared first so it registers for all pages)
      React.createElement(
        Text,
        { style: s.footer, fixed: true },
        `Auto-generated by SpecMatch ${APP_META.version}  ·  ${GENERATED}`
      ),

      // header
      React.createElement(Text, { style: s.wordmark }, "SPECMATCH"),
      React.createElement(Text, { style: s.h1 }, `${vendor.shortName} offer vs ${SPEC_DOC.title}`),

      React.createElement(View, { style: s.hr }),

      // metadata
      metaRow("Project", PROJECT.title),
      metaRow("Specification", SPEC_DOC.label),
      metaRow("Vendor offer", `${vendor.name} — ${vendor.revision}`),
      metaRow("Subject", "Motor"),
      metaRow("Date", DATE),
      metaRow("Generated", `${GENERATED} · Auto-generated by SpecMatch ${APP_META.version}`),

      React.createElement(View, { style: s.hr }),

      // outcome + counts
      React.createElement(
        View,
        { style: s.outcomeRow },
        React.createElement(View, { style: [s.outcomeDot, { backgroundColor: O_HEX[vendor.outcome] }] }),
        React.createElement(Text, { style: [s.outcomeLabel, { color: O_HEX[vendor.outcome] }] }, o.label)
      ),
      React.createElement(Text, { style: s.counts }, countText),

      // snapshot (charts)
      React.createElement(Text, { style: s.sectionTitle }, "COMPLIANCE SNAPSHOT"),
      React.createElement(
        View,
        { style: s.distBar },
        ...dist.map(([v, n]) =>
          React.createElement(View, { key: v, style: { width: `${(n / total) * 100}%`, backgroundColor: V_HEX[v] } })
        )
      ),
      React.createElement(
        View,
        { style: s.legendRow },
        ...dist.map(([v, n]) =>
          React.createElement(
            View,
            { key: v, style: s.legendItem },
            React.createElement(View, { style: [s.dot, { backgroundColor: V_HEX[v] }] }),
            React.createElement(Text, { style: s.legendText }, `${VERDICT_META[v].label}  ${n}`)
          )
        )
      ),
      React.createElement(
        View,
        { style: { marginTop: 14 } },
        ...cats.map((c) =>
          React.createElement(
            View,
            { key: c.category, style: s.catRow },
            React.createElement(Text, { style: s.catLabel }, c.category),
            React.createElement(
              View,
              { style: s.catTrack },
              React.createElement(View, { style: { width: `${(c.ok / c.total) * 100}%`, backgroundColor: V_HEX.complies } }),
              React.createElement(View, { style: { width: `${(c.issues / c.total) * 100}%`, backgroundColor: V_HEX.deviates } })
            ),
            React.createElement(Text, { style: s.catCount }, `${c.ok}/${c.total}`)
          )
        )
      ),

      // requirements table
      React.createElement(Text, { style: s.sectionTitle }, "REQUIREMENTS"),
      React.createElement(
        View,
        { style: s.tHead },
        React.createElement(Text, { style: [s.th, { width: cols.req }] }, "REQUIREMENT"),
        React.createElement(Text, { style: [s.th, { width: cols.off }] }, "OFFERED"),
        React.createElement(Text, { style: [s.th, { width: cols.verdict }] }, "VERDICT"),
        React.createElement(Text, { style: [s.th, { width: cols.clause }] }, "CLAUSE")
      ),
      ...vendor.rows.map((row) => {
        const req = reqOf(row.reqId);
        return React.createElement(
          View,
          { key: row.reqId, style: s.tRow, wrap: false },
          React.createElement(Text, { style: [s.td, { width: cols.req }] }, req.displayText),
          React.createElement(Text, { style: [s.td, { width: cols.off }] }, row.offered),
          React.createElement(
            View,
            { style: [s.vRow, { width: cols.verdict }] },
            React.createElement(View, { style: [s.vdot, { backgroundColor: V_HEX[row.verdict] }] }),
            React.createElement(Text, { style: { fontSize: 8.5, color: V_HEX[row.verdict], fontFamily: "Helvetica-Bold" } }, VERDICT_META[row.verdict].label)
          ),
          React.createElement(Text, { style: [s.td, { width: cols.clause, color: HEX.muted }] }, `p.${req.citation.page} ${req.citation.clause}`)
        );
      }),
      React.createElement(Text, { style: { fontSize: 7.5, color: HEX.faint, marginTop: 7 } }, NOT_STATED_FOOTNOTE),

      // evidence appendix
      evidenceRows.length > 0 &&
        React.createElement(
          View,
          { break: true },
          React.createElement(Text, { style: s.sectionTitle }, "EVIDENCE APPENDIX"),
          ...evidenceRows.map((row) => {
            const req = reqOf(row.reqId);
            return React.createElement(
              View,
              { key: row.reqId, wrap: false, style: s.evItem },
              React.createElement(Text, { style: s.evTitle }, `${row.reqId} · ${req.displayText}`),
              React.createElement(
                View,
                { style: s.evBox },
                React.createElement(Text, { style: s.evLabel }, `REQUIREMENT — ${SPEC_DOC.label} · p.${req.citation.page} · ${req.citation.clause}`),
                React.createElement(Text, { style: s.evText }, `"${req.verbatim}"`)
              ),
              React.createElement(
                View,
                { style: s.evBox },
                React.createElement(Text, { style: s.evLabel }, `OFFER — ${vendor.docLabel}${row.citation ? ` · p.${row.citation.page} · ${row.citation.clause}` : ""}`),
                React.createElement(Text, { style: s.evText }, row.verbatim ? `"${row.verbatim}"` : "This offer does not address the requirement.")
              )
            );
          })
        ),

      // disclaimer + sign-off
      React.createElement(
        Text,
        { style: s.disclaimer, wrap: false },
        "This report is generated evidence for review — it does not itself certify compliance or bid acceptance."
      ),
      React.createElement(
        View,
        { style: s.signBox, wrap: false },
        React.createElement(Text, { style: { fontSize: 9, color: HEX.ink2, marginBottom: 12 } }, SIGNOFF_LINE),
        React.createElement(Text, { style: { fontSize: 8.5, color: HEX.faint } }, "Reviewed by:  ______________________________")
      )
    )
  );
}

function hexSoft(hex: string) {
  // light tint by blending toward white ~88%
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const mix = (c: number) => Math.round(c + (255 - c) * 0.88);
  return `rgb(${mix(r)}, ${mix(g)}, ${mix(b)})`;
}

// stamp "Page X of Y" bottom-right of every page (react-pdf's render callback
// is unreliable for footers in this version, so we post-process with pdf-lib).
async function stampPageNumbers(bytes: Buffer): Promise<Buffer> {
  const doc = await PDFDocument.load(bytes);
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const pages = doc.getPages();
  const total = pages.length;
  pages.forEach((page, i) => {
    const { width } = page.getSize();
    const label = `Page ${i + 1} of ${total}`;
    const size = 8.5;
    const w = font.widthOfTextAtSize(label, size);
    page.drawText(label, { x: width - 46 - w, y: 22, size, font, color: rgb(0.19, 0.19, 0.18) });
  });
  return Buffer.from(await doc.save());
}

// ── XLSX ─────────────────────────────────────────────────────
async function buildXlsx(vendor: Vendor): Promise<Buffer> {
  const wb = new ExcelJS.Workbook();
  wb.creator = "SpecMatch";
  wb.created = new Date();

  const sum = wb.addWorksheet("Summary");
  sum.columns = [{ width: 26 }, { width: 60 }];
  sum.addRows([
    ["Project", PROJECT.title],
    ["Vendor", vendor.name],
    ["Offer document", `${vendor.docLabel} (${vendor.revision})`],
    ["Specification", SPEC_DOC.label],
    ["Date", DATE],
    ["Outcome", OUTCOME_META[vendor.outcome].label],
    [],
    ["Verdict", "Count"],
  ]);
  (Object.entries(vendor.distribution) as [Verdict, number][]).forEach(([v, n]) =>
    sum.addRow([VERDICT_META[v].label, n])
  );
  sum.getRow(1).font = { bold: true };
  styleHeaderCell(sum.getCell("A8"));
  styleHeaderCell(sum.getCell("B8"));

  const req = wb.addWorksheet("Requirements");
  req.columns = [
    { header: "ID", key: "id", width: 6 },
    { header: "Parameter", key: "param", width: 24 },
    { header: "Requirement", key: "req", width: 50 },
    { header: "Spec citation", key: "sc", width: 20 },
    { header: "Offered", key: "off", width: 36 },
    { header: "Verdict", key: "verdict", width: 14 },
    { header: "Note", key: "note", width: 40 },
    { header: "Offer citation", key: "oc", width: 16 },
  ];
  vendor.rows.forEach((row) => {
    const r = reqOf(row.reqId);
    req.addRow({
      id: row.reqId,
      param: r.parameter,
      req: r.displayText,
      sc: `p.${r.citation.page} ${r.citation.clause}`,
      off: row.offered,
      verdict: VERDICT_META[row.verdict].label,
      note: row.note ?? row.assumption ?? "",
      oc: row.citation ? `p.${row.citation.page} ${row.citation.clause}` : "—",
    });
  });
  headerRow(req);

  const ev = wb.addWorksheet("Evidence");
  ev.columns = [
    { header: "ID", key: "id", width: 6 },
    { header: "Requirement (verbatim)", key: "rv", width: 70 },
    { header: "Offer (verbatim)", key: "ov", width: 70 },
    { header: "Verdict", key: "verdict", width: 14 },
  ];
  vendor.rows.forEach((row) => {
    const r = reqOf(row.reqId);
    ev.addRow({
      id: row.reqId,
      rv: r.verbatim,
      ov: row.verbatim ?? "(not stated in offer)",
      verdict: VERDICT_META[row.verdict].label,
    });
  });
  headerRow(ev);
  [req, ev].forEach((ws) => ws.eachRow((r) => (r.alignment = { vertical: "top", wrapText: true })));

  const out = await wb.xlsx.writeBuffer();
  return Buffer.from(out);
}

function headerRow(ws: ExcelJS.Worksheet) {
  const h = ws.getRow(1);
  h.font = { bold: true, color: { argb: "FF615D59" } };
  h.eachCell((c) => styleHeaderCell(c));
}
function styleHeaderCell(cell: ExcelJS.Cell) {
  cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFF6F5F4" } };
  cell.font = { bold: true, color: { argb: "FF615D59" } };
}

// ── JSON ─────────────────────────────────────────────────────
function buildJson(vendor: Vendor) {
  return {
    generatedBy: `SpecMatch ${APP_META.version}`,
    date: DATE,
    project: { id: PROJECT.id, title: PROJECT.title, subject: PROJECT.subject },
    specification: { file: SPEC_DOC.label, title: SPEC_DOC.title, pages: SPEC_DOC.pages },
    vendor: { name: vendor.name, document: vendor.docLabel, revision: vendor.revision },
    outcome: { code: vendor.outcome, label: OUTCOME_META[vendor.outcome].label },
    distribution: vendor.distribution,
    requirements: vendor.rows.map((row) => {
      const r = reqOf(row.reqId);
      return {
        id: row.reqId,
        parameter: r.parameter,
        category: r.category,
        requirement: r.displayText,
        requirementCitation: { file: SPEC_DOC.label, page: r.citation.page, clause: r.citation.clause, verbatim: r.verbatim },
        offered: row.offered,
        offerCitation: row.citation
          ? { file: vendor.docLabel, page: row.citation.page, clause: row.citation.clause, verbatim: row.verbatim }
          : null,
        verdict: row.verdict,
        note: row.note ?? null,
        assumption: row.assumption ?? null,
      };
    }),
    signoff: SIGNOFF_LINE,
  };
}

// ── main ─────────────────────────────────────────────────────
async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  for (const id of VENDOR_ORDER) {
    const vendor = VENDORS[id];
    const base = id === "apex" ? "SpecMatch_Report_Apex" : "SpecMatch_Report_Shakti";

    const pdf = await renderToBuffer(React.createElement(ReportPdf, { vendor }) as any);
    const pdfNumbered = await stampPageNumbers(pdf);
    fs.writeFileSync(path.join(OUT_DIR, `${base}.pdf`), pdfNumbered);

    const xlsx = await buildXlsx(vendor);
    fs.writeFileSync(path.join(OUT_DIR, `${base}.xlsx`), xlsx);

    fs.writeFileSync(path.join(OUT_DIR, `${base}.json`), JSON.stringify(buildJson(vendor), null, 2));

    console.log(`✓ ${base}: pdf ${pdf.length}B · xlsx ${xlsx.length}B · json`);
  }
  console.log(`\nExports written to ${OUT_DIR}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
