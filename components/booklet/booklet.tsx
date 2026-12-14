"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import styles from "./booklet.module.css";

/**
 * A menu you turn like a book.
 *
 * On a wide screen it opens as a two-page spread and each leaf turns on the
 * spine; on a phone it shows one page and the page swings away to the left.
 * Either way a leaf is driven by one number, --p, from 0 (lying on the right)
 * to 1 (turned over): a drag sets it directly, under the finger, and a tap,
 * key or button lets the CSS transition carry it — so a half-dragged page
 * that is let go finishes or falls back with the same easing.
 */

const ASPECT = 210 / 148; // A5
const DURATION = 750;

type Props = {
  pages: ReactNode[];
  title: string;
  orderUrl: string;
  pdfUrl: string;
};

type Leaf = { front: ReactNode; back: ReactNode | null };

export function Booklet({ pages, title, orderUrl, pdfUrl }: Props) {
  const viewer = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const leafEls = useRef<(HTMLDivElement | null)[]>([]);
  const [size, setSize] = useState<{ pw: number; spread: boolean } | null>(null);
  const [turned, setTurned] = useState(0);
  const [moving, setMoving] = useState<number | null>(null);
  const busy = useRef(false);

  const spread = size?.spread ?? false;
  const leaves: Leaf[] = spread
    ? Array.from({ length: Math.ceil(pages.length / 2) }, (_, i) => ({ front: pages[2 * i], back: pages[2 * i + 1] ?? null }))
    : pages.map((page) => ({ front: page, back: null }));
  const count = leaves.length;
  // A spread ends with every leaf turned and the back cover on the left; a
  // single page ends on the last page, still showing.
  const maxTurn = spread ? count : count - 1;

  // Fit the book to the window: a spread when there is room for two pages
  // side by side at a readable size, one page otherwise.
  useLayoutEffect(() => {
    function measure() {
      const el = stage.current;
      if (!el) return;
      const w = el.clientWidth - 24;
      const h = el.clientHeight - 16;
      const twoUp = Math.min(w / 2, h / ASPECT);
      const oneUp = Math.min(w, h / ASPECT);
      const useSpread = w >= 760 && twoUp >= 300;
      setSize({ pw: Math.floor(useSpread ? twoUp : oneUp), spread: useSpread });
    }
    measure();
    const observer = new ResizeObserver(measure);
    if (stage.current) observer.observe(stage.current);
    return () => observer.disconnect();
  }, []);

  // Switching between spread and single changes what a leaf is; keep the
  // reader on the same page.
  const lastSpread = useRef(spread);
  useEffect(() => {
    if (lastSpread.current === spread) return;
    setTurned((t) => (spread ? Math.ceil(t / 2) : Math.min(pages.length - 1, Math.max(0, t * 2 - 1))));
    lastSpread.current = spread;
  }, [spread, pages.length]);

  // A page whose dishes would run past the footer sets its own type smaller.
  useEffect(() => {
    const root = viewer.current?.parentElement;
    if (!root) return;
    const fitPages = () => {
      for (const el of root.querySelectorAll<HTMLElement>("[data-fit]")) {
        let fit = 1;
        el.style.setProperty("--fit", "1");
        while (el.scrollHeight > el.clientHeight + 1 && fit > 0.7) {
          fit -= 0.03;
          el.style.setProperty("--fit", fit.toFixed(2));
        }
      }
    };
    fitPages();
    void document.fonts.ready.then(fitPages);
  }, [size]);

  const turn = useCallback(
    (direction: 1 | -1) => {
      if (busy.current) return;
      const target = turned + direction;
      if (target < 0 || target > maxTurn) return;
      busy.current = true;
      setMoving(direction === 1 ? turned : turned - 1);
      setTurned(target);
      setTimeout(() => {
        busy.current = false;
        setMoving(null);
      }, DURATION);
    },
    [turned, maxTurn],
  );

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "ArrowRight" || event.key === "PageDown" || event.key === " ") { event.preventDefault(); turn(1); }
      if (event.key === "ArrowLeft" || event.key === "PageUp") { event.preventDefault(); turn(-1); }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [turn]);

  // ---- Dragging a page ----------------------------------------------------
  const drag = useRef<{ x: number; t: number; id: number; dir: 0 | 1 | -1; leaf: number; p: number } | null>(null);

  function onPointerDown(event: React.PointerEvent) {
    if (busy.current || (event.target as HTMLElement).closest("a, button")) return;
    drag.current = { x: event.clientX, t: performance.now(), id: event.pointerId, dir: 0, leaf: -1, p: 0 };
  }

  function onPointerMove(event: React.PointerEvent) {
    const d = drag.current;
    if (!d || d.id !== event.pointerId || !size) return;
    const dx = event.clientX - d.x;
    if (d.dir === 0) {
      if (Math.abs(dx) < 8) return;
      const dir: 1 | -1 = dx < 0 ? 1 : -1;
      if ((dir === 1 && turned >= maxTurn) || (dir === -1 && turned <= 0)) { drag.current = null; return; }
      d.dir = dir;
      d.leaf = dir === 1 ? turned : turned - 1;
      (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
      setMoving(d.leaf);
      leafEls.current[d.leaf]?.classList.add(styles.dragging);
    }
    const span = size.pw * (spread ? 1.6 : 1);
    const amount = Math.min(1, Math.max(0, Math.abs(dx) / span));
    d.p = d.dir === 1 ? amount : 1 - amount;
    leafEls.current[d.leaf]?.style.setProperty("--p", d.p.toFixed(4));
  }

  function onPointerUp(event: React.PointerEvent) {
    const d = drag.current;
    drag.current = null;
    if (!d || d.id !== event.pointerId) return;
    const dx = event.clientX - d.x;

    // A tap: the right side turns forward, the left side back.
    if (d.dir === 0) {
      const box = (event.currentTarget as HTMLElement).getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width;
      if (Math.abs(dx) < 8) turn(x > (spread ? 0.5 : 0.35) ? 1 : -1);
      return;
    }

    const el = leafEls.current[d.leaf];
    const velocity = dx / Math.max(1, performance.now() - d.t); // px per ms
    const flick = Math.abs(velocity) > 0.45;
    const done = d.dir === 1 ? d.p > 0.4 || (flick && velocity < 0) : d.p < 0.6 || (flick && velocity > 0);
    const finalP = d.dir === 1 ? (done ? 1 : 0) : done ? 0 : 1;

    busy.current = true;
    if (el) {
      el.classList.remove(styles.dragging);
      el.style.setProperty("--p", String(finalP));
    }
    if (done) setTurned((t) => t + d.dir);
    // The inline --p now equals what React renders for this leaf, so React and
    // the page agree without touching it again.
    setTimeout(() => {
      busy.current = false;
      setMoving(null);
    }, DURATION);
  }

  // ---- Where the reader is --------------------------------------------------
  const atStart = turned === 0;
  const atEnd = turned === maxTurn;
  // A closed book sits centred: the cover alone, or the back cover alone.
  const shift = spread ? (atStart ? -25 : atEnd ? 25 : 0) : 0;
  const pageLabel = spread
    ? atStart ? "Cover" : atEnd ? "Back cover" : `${turned * 2}–${Math.min(turned * 2 + 1, pages.length)} of ${pages.length}`
    : `${Math.min(turned + 1, pages.length)} of ${pages.length}`;

  const pw = size?.pw ?? 0;
  const bookStyle = {
    "--pw": `${pw}px`,
    "--ph": `${Math.round(pw * ASPECT)}px`,
    "--bw": `${spread ? pw * 2 : pw}px`,
    transform: `translateX(${shift}%)`,
  } as React.CSSProperties;

  return (
    <div ref={viewer} className={`${styles.viewer} ${spread ? styles.spread : styles.single}`}>
      <div className={styles.bar}>
        <span className={styles.barTitle}>{title}</span>
        <div className={styles.barActions}>
          <a href={pdfUrl} className={styles.pill} download>PDF</a>
          <a href={orderUrl} className={`${styles.pill} ${styles.pillSolid}`}>Order online</a>
        </div>
      </div>

      <div
        ref={stage}
        className={styles.stage}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        aria-roledescription="booklet"
        aria-label={title}
      >
        {size && (
          <div className={styles.book} style={bookStyle}>
            {leaves.map((leaf, i) => {
              const isTurned = i < turned;
              // Turned leaves stack with the latest on top; unturned ones with
              // the next to turn on top; the one in motion above them all.
              const z = moving === i ? count + 10 : isTurned ? i + 1 : count - i;
              // Only the pages near the reader are kept in the 3D scene.
              const near = Math.abs(i - turned) <= 2 || moving === i;
              return (
                <div
                  key={`${spread}-${i}`}
                  ref={(el) => { leafEls.current[i] = el; }}
                  className={styles.leaf}
                  style={{ "--p": isTurned ? 1 : 0, zIndex: z, visibility: near ? "visible" : "hidden" } as React.CSSProperties}
                  aria-hidden={!(i === turned || (spread && i === turned - 1))}
                >
                  <div className={`${styles.face} ${styles.faceFront}`}>{leaf.front}</div>
                  <div className={`${styles.face} ${styles.faceBack}`}>
                    {leaf.back ?? <div style={{ width: "100%", height: "100%", background: "#f4ecdc" }} />}
                  </div>
                </div>
              );
            })}
          </div>
        )}
        <p className={styles.hint}>{spread ? "Drag a corner or use the arrow keys" : "Swipe to turn the page"}</p>
      </div>

      <div className={styles.controls}>
        <button type="button" className={styles.nav} onClick={() => turn(-1)} disabled={atStart} aria-label="Previous page">←</button>
        <span aria-live="polite">{pageLabel}</span>
        <button type="button" className={styles.nav} onClick={() => turn(1)} disabled={atEnd} aria-label="Next page">→</button>
      </div>
    </div>
  );
}
