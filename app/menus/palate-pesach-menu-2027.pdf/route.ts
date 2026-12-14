import { readFile } from "node:fs/promises";
import path from "node:path";
import puppeteer from "puppeteer-core";
import chromium from "@sparticuz/chromium";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

async function printBooklet() {
  const local = process.env.NODE_ENV === "development";
  const origin = local ? `http://localhost:${process.env.PORT || 3000}` : "https://www.palatecateringisrael.com";
  const browser = await puppeteer.launch({
    executablePath: local ? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" : await chromium.executablePath(),
    args: local ? [] : chromium.args,
    headless: true,
  });
  try {
    const page = await browser.newPage();
    await page.setRequestInterception(true);
    page.on("request", (request) => {
      const url = new URL(request.url());
      if (url.origin === origin || url.protocol === "data:") void request.continue();
      else void request.abort();
    });
    await page.goto(`${origin}/holidays/pesach/menu`, { waitUntil: "networkidle0", timeout: 30000 });
    await page.waitForSelector("[data-booklet-print] [data-menu-page]", { timeout: 5000 });
    await page.evaluate(async () => {
      await document.fonts.ready;
      for (const el of document.querySelectorAll<HTMLElement>("[data-booklet-print] [data-fit]")) {
        if (el.scrollHeight > el.clientHeight + 2) throw new Error("Booklet page overflow");
      }
    });
    return await page.pdf({ printBackground: true, preferCSSPageSize: true });
  } finally {
    await browser.close();
  }
}

// Keep the shared PDF URL stable. Cache successful prints at the edge only.
export async function GET() {
  const headers = new Headers({
    "Content-Type": "application/pdf",
    "Content-Disposition": 'inline; filename="palate-pesach-menu-2027.pdf"',
    "Cache-Control": "no-store",
  });
  try {
    const pdf = await printBooklet();
    headers.set("Vercel-CDN-Cache-Control", "public, s-maxage=300");
    return new Response(new Uint8Array(pdf), { headers });
  } catch (error) {
    console.error("Pesach PDF print failed", error);
    const snapshot = await readFile(path.join(process.cwd(), "public/menus/pesach-2027-fallback.pdf"));
    return new Response(new Uint8Array(snapshot), { headers });
  }
}
