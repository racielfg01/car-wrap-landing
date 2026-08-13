"use client";

import { useEffect, useRef, useState } from "react";
import {
  useAnimationFrame,
  useMotionValueEvent,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";

const FRAME_COUNT = 300;
const CHASE_WINDOW = 14; // frames to have ready ahead of the current one (mobile)
const MAX_CACHE = 48; // LRU cap so we never hold hundreds of decoded frames in RAM
const DESKTOP_WINDOW = 24; // slightly wider lookahead on desktop (fast network)
const DESKTOP_CACHE = 96;

function frameSrc(index: number) {
  const padded = String(index + 1).padStart(3, "0");
  return `/images/buggatti-ezgif/ezgif-frame-${padded}.jpg`;
}

/**
 * Scroll-driven frame sequence. Scrolls 0 → 100% of the hero section map to
 * frame 0 → 299, easing toward the target so fast scrolls never skip ahead.
 *
 * Loading is device-aware:
 * - mobile: chase loading — only the current frame plus a small window ahead
 *   is fetched, kept in an LRU cache capped at MAX_CACHE. Same smoothness,
 *   a fraction of the bandwidth/RAM, no jank on weaker GPUs.
 * - desktop: the same chase loading with a wider window — never downloads all
 *   300 frames (7.7MB) up front, so the hero paints fast, but keeps pace with
 *   quick desktop scrolling.
 */
export default function HeroCanvas({
  progress,
}: {
  progress: MotionValue<number>;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cacheRef = useRef(new Map<number, HTMLImageElement>());
  const targetRef = useRef(0);
  const easedRef = useRef(0);
  const lastDrawnRef = useRef(-1);
  const lastEnsureRef = useRef(-1);
  const reduced = useReducedMotion();
  const chaseRef = useRef<((index: number) => void) | null>(null);
  const [isMobile] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(max-width: 768px), (pointer: coarse)").matches,
  );

  const draw = (index: number) => {
    const canvas = canvasRef.current;
    const frame = cacheRef.current.get(index);
    if (!canvas || !frame?.complete || frame.naturalWidth === 0) return;
    lastDrawnRef.current = index;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { width: cw, height: ch } = canvas;
    const scale = Math.max(cw / frame.naturalWidth, ch / frame.naturalHeight);
    const w = frame.naturalWidth * scale;
    const h = frame.naturalHeight * scale;
    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(frame, (cw - w) / 2, (ch - h) / 2, w, h);
  };

  // Preload strategy: chase loading on every device, windowed by device class.
  useEffect(() => {
    const cache = cacheRef.current;
    const ensure = (start: number, end: number) => {
      for (let i = start; i <= end; i++) {
        if (cache.has(i)) continue;
        const img = new Image();
        img.decoding = "async";
        img.onload = () => {
          if (lastDrawnRef.current === i) draw(i);
        };
        img.src = frameSrc(i);
        cache.set(i, img);
      }
    };

    const chase = (index: number) => {
      ensure(index, Math.min(index + window, FRAME_COUNT - 1));
      // Evict frames too far behind so decoded memory stays capped.
      if (cache.size <= maxCache) return;
      for (const key of [...cache.keys()]) {
        if (cache.size <= maxCache) break;
        if (key < index - 2 || key > index + window) cache.delete(key);
      }
    };

    const window = isMobile ? CHASE_WINDOW : DESKTOP_WINDOW;
    const maxCache = isMobile ? MAX_CACHE : DESKTOP_CACHE;

    chase(0);
    // Drive the chase from the scroll in the same lerp loop below.
    chaseRef.current = chase;
    return () => {
      chaseRef.current = null;
    };
  }, [isMobile]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      const { clientWidth, clientHeight } = canvas;
      // Mobile screens rarely out-res the 720p source; a lower cap keeps
      // fill-rate in check without a visible quality loss.
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
      canvas.width = clientWidth * dpr;
      canvas.height = clientHeight * dpr;
    };
    const observer = new ResizeObserver(resize);
    resize();
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [isMobile]);

  useMotionValueEvent(progress, "change", (v) => {
    targetRef.current = v;
  });

  useAnimationFrame(() => {
    // Respect prefers-reduced-motion: stay on the first frame.
    if (reduced) {
      if (lastDrawnRef.current !== 0 && !cacheRef.current.has(0)) {
        const img = new Image();
        img.src = frameSrc(0);
        img.onload = () => draw(0);
        cacheRef.current.set(0, img);
      }
      draw(0);
      return;
    }
    // Lerp toward the target for a silky feel on fast scrubbing.
    easedRef.current += (targetRef.current - easedRef.current) * 0.08;
    const index = Math.round(easedRef.current * (FRAME_COUNT - 1));
    if (index !== lastDrawnRef.current) {
      // On mobile, keep the chase window following the displayed frame.
      if (isMobile && index !== lastEnsureRef.current) {
        lastEnsureRef.current = index;
        chaseRef.current?.(index);
      }
      draw(index);
    }
  });

  return (
    <div className="absolute inset-0">
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="h-full w-full"
      />
    </div>
  );
}