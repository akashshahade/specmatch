import { pdfToPng } from "pdf-to-png-converter";
import * as fs from "node:fs";

const inPath = process.argv[2];
const outPath = process.argv[3] ?? "public/pdf-page1.png";

const pages = await pdfToPng(inPath, { viewportScale: 2.0, pagesToProcess: [1] });
fs.writeFileSync(outPath, pages[0].content);
console.log("wrote", outPath, pages[0].width, "x", pages[0].height);
