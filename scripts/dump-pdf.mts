import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";
import * as fs from "node:fs";

const path = process.argv[2];
const data = new Uint8Array(fs.readFileSync(path));
const doc = await getDocument({ data, useSystemFonts: true }).promise;
console.log("pages:", doc.numPages);
for (let p = 1; p <= doc.numPages; p++) {
  const page = await doc.getPage(p);
  const content = await page.getTextContent();
  const vp = page.getViewport({ scale: 1 });
  console.log(`\n===== PAGE ${p} (w=${Math.round(vp.width)} h=${Math.round(vp.height)}) =====`);
  let line = "";
  let lastY = null;
  for (const item of content.items) {
    const it = item as { str: string; transform: number[] };
    const y = Math.round(it.transform[5]);
    if (lastY !== null && Math.abs(y - lastY) > 3) {
      if (line.trim()) console.log(line);
      line = "";
    }
    line += it.str;
    lastY = y;
  }
  if (line.trim()) console.log(line);
}
