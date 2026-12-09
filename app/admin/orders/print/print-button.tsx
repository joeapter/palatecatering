"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { buildPrintPdf, isIos } from "@/lib/print-pdf";

/**
 * Print.
 *
 * Everywhere but iOS this is window.print(): the browser's own rendering of the
 * page is the best-looking printout there is.
 *
 * On iOS window.print() is ignored inside the installed home-screen app, so the
 * button did nothing at all. There the page is drawn into a PDF and handed to
 * the share sheet, which always offers Print and Save to Files. navigator.share
 * only works inside the tap itself, so the PDF is made as soon as the page
 * opens, not when the button is pressed — the button says "Preparing…" until
 * it is ready.
 */
const noSubscribe = () => () => {};

export function PrintButton({ label = "Print packet", fileName = "palate-print.pdf" }: { label?: string; fileName?: string }) {
  // False on the server, the real answer in the browser, without a re-render dance.
  const ios = useSyncExternalStore(noSubscribe, isIos, () => false);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");
  const file = useRef<File | null>(null);

  useEffect(() => {
    if (!ios) return;
    let cancelled = false;
    // Let the sheets be fitted to the page and the fonts load first.
    const start = () => window.setTimeout(() => {
      buildPrintPdf(fileName)
        .then((pdf) => {
          if (cancelled) return;
          file.current = pdf;
          setReady(Boolean(pdf));
          if (!pdf) setError("Nothing to print on this page.");
        })
        .catch((caught) => {
          console.error("Print PDF failed", caught);
          if (!cancelled) setError("Couldn't prepare this for printing — try reloading the page.");
        });
    }, 300);
    let timer = 0;
    if (document.fonts?.ready) document.fonts.ready.then(() => { if (!cancelled) timer = start(); });
    else timer = start();
    return () => { cancelled = true; window.clearTimeout(timer); };
  }, [ios, fileName]);

  function print() {
    setError("");
    if (!ios) {
      window.print();
      return;
    }
    const pdf = file.current;
    if (!pdf) return;
    if (!navigator.canShare?.({ files: [pdf] })) {
      // Very old iOS without file sharing: the browser's print is all there is.
      window.print();
      return;
    }
    navigator.share({ files: [pdf], title: label }).catch((caught: unknown) => {
      if ((caught as { name?: string })?.name !== "AbortError") setError("Sharing failed — try again.");
    });
  }

  return (
    <div className="no-print flex flex-col items-end gap-1">
      <button
        type="button"
        onClick={print}
        disabled={ios && !ready}
        className="rounded-full bg-ink px-5 py-3 text-sm font-bold text-white disabled:opacity-60"
      >
        {ios && !ready && !error ? "Preparing…" : label}
      </button>
      {error && <p className="max-w-56 text-right text-xs font-semibold text-red-700">{error}</p>}
    </div>
  );
}
