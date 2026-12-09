"use client";

import { fitSheets } from "@/app/admin/orders/print/fit-to-page";

/**
 * A printable page drawn into a PDF, for the iPhone.
 *
 * On iOS window.print() does nothing inside the installed home-screen app, and
 * the print buttons were simply dead there. The share sheet, though, always
 * offers Print (and Save to Files) for a PDF, so on iOS the button hands the
 * page over as a PDF instead of asking the browser to print it.
 *
 * Each `.print-sheet` becomes one A4 page, which is what the browser's own
 * print does with them. A page with no sheets is captured whole and cut into
 * A4 pages. Laid out at A4 width rather than the phone's, and refitted to the
 * page the same way the print view is, so the PDF matches a desktop printout
 * rather than a squeezed phone screen.
 */

/** A4 at 96dpi — the width the print view is laid out for. */
const LAYOUT_WIDTH_PX = 794;
const PAGE_W_MM = 210;
const PAGE_H_MM = 297;
const MARGIN_MM = 8;
/** iOS refuses canvases much past 16.7 million pixels. */
const MAX_CANVAS_PIXELS = 16_000_000;

export function isIos(): boolean {
  const nav = window.navigator;
  return /iPad|iPhone|iPod/.test(nav.userAgent) || (nav.platform === "MacIntel" && nav.maxTouchPoints > 1);
}

export async function buildPrintPdf(fileName: string): Promise<File | null> {
  const [{ default: html2canvas }, { jsPDF }] = await Promise.all([import("html2canvas-pro"), import("jspdf")]);

  const sheets = [...document.querySelectorAll<HTMLElement>(".print-sheet")];
  const targets = sheets.length ? sheets : [document.querySelector<HTMLElement>("main") ?? document.body];

  const pdf = new jsPDF({ unit: "mm", format: "a4", orientation: "portrait", compress: true });
  const contentW = PAGE_W_MM - 2 * MARGIN_MM;
  const contentH = PAGE_H_MM - 2 * MARGIN_MM;
  let first = true;

  for (const target of targets) {
    const area = Math.max(1, target.scrollWidth * target.scrollHeight);
    const scale = Math.max(1, Math.min(2, Math.sqrt(MAX_CANVAS_PIXELS / area)));
    // Where a page may end: under a table row or a checklist line, measured in
    // the A4-width copy that is actually drawn, so a dish is never cut in half.
    let breaks: number[] = [];
    const canvas = await html2canvas(target, {
      scale,
      backgroundColor: "#ffffff",
      useCORS: true,
      logging: false,
      windowWidth: LAYOUT_WIDTH_PX,
      ignoreElements: (element) => element.classList?.contains("no-print"),
      onclone: (doc, element) => {
        fitSheets(doc);
        const origin = element.getBoundingClientRect().top;
        breaks = [...element.querySelectorAll<HTMLElement>("tr, li, .print-sheet > * > *, .print-sheet > *")]
          .map((node) => node.getBoundingClientRect().bottom - origin)
          .filter((y) => y > 0)
          .sort((a, b) => a - b);
      },
    });

    // Cut the sheet into page-sized slices; a fitted sheet is a single slice.
    const mmPerPx = contentW / canvas.width;
    const sliceHeightPx = Math.floor(contentH / mmPerPx);
    const breakPx = breaks.map((y) => Math.round(y * scale));
    for (let top = 0, height = 0; top < canvas.height; top += height) {
      height = Math.min(sliceHeightPx, canvas.height - top);
      if (top + height < canvas.height) {
        // End the page at the last row that fits whole, unless that would
        // leave most of the page empty.
        const cut = breakPx.filter((y) => y > top + sliceHeightPx / 2 && y <= top + sliceHeightPx).pop();
        if (cut) height = cut - top;
      }
      // A sliver left over from rounding is not worth a sheet of paper.
      if (top > 0 && height < 8) break;
      const slice = document.createElement("canvas");
      slice.width = canvas.width;
      slice.height = height;
      const ctx = slice.getContext("2d");
      if (!ctx) continue;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, slice.width, slice.height);
      ctx.drawImage(canvas, 0, top, canvas.width, height, 0, 0, canvas.width, height);
      if (!first) pdf.addPage();
      first = false;
      pdf.addImage(slice.toDataURL("image/jpeg", 0.92), "JPEG", MARGIN_MM, MARGIN_MM, contentW, height * mmPerPx);
    }
  }

  if (first) return null;
  return new File([pdf.output("blob")], fileName, { type: "application/pdf" });
}
