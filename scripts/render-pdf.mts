import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";
import { createCanvas } from "@napi-rs/canvas";
import * as fs from "node:fs";

const inPath = process.argv[2];
const outPath = process.argv[3] ?? "public/pdf-page1.png";
const pageNo = Number(process.argv[4] ?? 1);

const data = new Uint8Array(fs.readFileSync(inPath));
const doc = await getDocument({ data }).promise;
const page = await doc.getPage(pageNo);
const viewport = page.getViewport({ scale: 2 });
const canvas = createCanvas(viewport.width, viewport.height);
const ctx = canvas.getContext("2d");
// @ts-expect-error napi canvas context is compatible enough for pdf.js
await page.render({ canvasContext: ctx, viewport, background: "#ffffff" }).promise;
fs.writeFileSync(outPath, canvas.toBuffer("image/png"));
console.log("wrote", outPath, canvas.width, "x", canvas.height);
