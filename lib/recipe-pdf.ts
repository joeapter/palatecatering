"use client";

import type { jsPDF as JsPdf } from "jspdf";

/**
 * One recipe as a one-page PDF, to send to a cook over WhatsApp.
 *
 * Written as real text rather than a screenshot of the page: it stays sharp
 * when zoomed on a phone, is a few KB rather than a few MB, and its words can
 * be searched and copied.
 *
 * navigator.share only works inside the tap itself, and iOS loses the tap
 * across a slow await, so jsPDF is loaded ahead of time with preloadRecipePdf()
 * and the PDF is then drawn synchronously when the button is pressed.
 */

export type RecipePdfInput = {
  title: string;
  making: string;
  ingredients: { name: string; amount: string; note?: string | null }[];
  method?: string | null;
  notes?: string | null;
};

let jsPdfClass: typeof JsPdf | null = null;

export async function preloadRecipePdf() {
  if (!jsPdfClass) jsPdfClass = (await import("jspdf")).jsPDF;
}

export function recipeFileName(title: string) {
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "recipe";
  return `${slug}-recipe.pdf`;
}

const INK: [number, number, number] = [28, 25, 23];
const MUTED: [number, number, number] = [110, 104, 98];
const CLAY: [number, number, number] = [166, 90, 60];
const RULE: [number, number, number] = [225, 220, 212];

/** Null until preloadRecipePdf() has finished. */
export function buildRecipePdf(recipe: RecipePdfInput): File | null {
  if (!jsPdfClass) return null;
  const pdf = new jsPdfClass({ unit: "mm", format: "a4", orientation: "portrait", compress: true });
  const left = 18;
  const right = 210 - 18;
  const width = right - left;
  const bottom = 297 - 18;
  let y = 22;

  const ensure = (needed: number) => {
    if (y + needed > bottom) { pdf.addPage(); y = 22; }
  };
  const heading = (text: string) => {
    ensure(14);
    pdf.setFont("helvetica", "bold").setFontSize(9).setTextColor(...CLAY);
    pdf.text(text.toUpperCase(), left, y, { charSpace: 0.6 });
    y += 6;
  };
  const paragraph = (text: string, size = 11) => {
    pdf.setFont("helvetica", "normal").setFontSize(size).setTextColor(...INK);
    for (const line of pdf.splitTextToSize(text, width) as string[]) {
      ensure(6);
      pdf.text(line, left, y);
      y += size * 0.5;
    }
  };

  pdf.setFont("helvetica", "bold").setFontSize(9).setTextColor(...MUTED);
  pdf.text("PALATE CATERING  ·  KITCHEN RECIPE", left, y, { charSpace: 0.6 });
  y += 11;

  pdf.setFont("helvetica", "bold").setFontSize(22).setTextColor(...INK);
  for (const line of pdf.splitTextToSize(recipe.title, width) as string[]) {
    pdf.text(line, left, y);
    y += 9;
  }
  pdf.setFont("helvetica", "normal").setFontSize(11).setTextColor(...MUTED);
  pdf.text(`Makes ${recipe.making}`, left, y);
  y += 10;

  heading("Ingredients");
  if (recipe.ingredients.length === 0) {
    paragraph("No ingredients written down yet.");
  }
  for (const item of recipe.ingredients) {
    pdf.setFontSize(12);
    const amountWidth = Math.min(55, pdf.setFont("helvetica", "bold").getTextWidth(item.amount) + 4);
    const nameLines = pdf.setFont("helvetica", "normal").splitTextToSize(item.name, width - amountWidth - 4) as string[];
    const noteLines = item.note
      ? (pdf.setFontSize(9).splitTextToSize(item.note, width - amountWidth - 4) as string[])
      : [];
    const rowHeight = nameLines.length * 6 + noteLines.length * 4.5 + 4;
    ensure(rowHeight);

    pdf.setFont("helvetica", "normal").setFontSize(12).setTextColor(...INK);
    pdf.text(nameLines, left, y + 1);
    pdf.setFont("helvetica", "bold").setFontSize(12);
    pdf.text(item.amount, right, y + 1, { align: "right" });
    let rowY = y + 1 + nameLines.length * 6;
    if (noteLines.length) {
      pdf.setFont("helvetica", "normal").setFontSize(9).setTextColor(...MUTED);
      pdf.text(noteLines, left, rowY - 1.5);
      rowY += noteLines.length * 4.5;
    }
    y = rowY - 1;
    pdf.setDrawColor(...RULE).setLineWidth(0.2).line(left, y, right, y);
    y += 5;
  }

  if (recipe.method) {
    y += 4;
    heading("Method");
    paragraph(recipe.method);
  }
  if (recipe.notes) {
    y += 4;
    heading("Notes");
    paragraph(recipe.notes);
  }

  return new File([pdf.output("blob")], recipeFileName(recipe.title), { type: "application/pdf" });
}

/**
 * Hand the PDF to the phone's share sheet (WhatsApp, Mail, Save to Files…).
 * Where files cannot be shared — most desktop browsers — it downloads instead.
 */
export async function shareRecipePdf(file: File, title: string): Promise<"shared" | "downloaded" | "cancelled"> {
  if (navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title });
      return "shared";
    } catch (caught) {
      if ((caught as { name?: string })?.name === "AbortError") return "cancelled";
      throw caught;
    }
  }
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = file.name;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
  return "downloaded";
}
