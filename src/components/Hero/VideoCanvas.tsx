"use client";
"use no memo";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  useMotionValueEvent,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";

// Seek threshold: below half a frame (24fps) there is nothing visible to move.
const SEEK_THRESHOLD = 0.02;

/**
 * Scroll-responsible Bugatti clip, built for fluid scrubbing.
 *
 * 1. The WHOLE clip is fetched into a blob so seeks are near-instant and
 *    frame-accurate (streaming range-requests + sparse keyframes made every
 *    seek coarse and slow). Fallbacks: save-data clients or a failed fetch
 *    keep the streaming mode.
 * 2. Scrubbing maps scroll progress DIRECTLY to `currentTime` — no easing —
 *    and allows one seek at a time, unlocking on the presented frame
 *    (requestVideoFrameCallback) or on `seeked`, whichever comes first.
 *    The video therefore always matches the scroll and never runs ahead.
 * 3. Seeks pause while the hero is off-screen.
 *
 * `prefers-reduced-motion` parks the clip on the first frame.
 */
export default function VideoCanvas({
  progress,
  src,
  poster,
  mobileSrc,
  mobilePoster,
}: {
  progress: MotionValue<number>;
  src: string;
  poster?: string;
  mobileSrc?: string;
  mobilePoster?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const targetRef = useRef(0);
  const pendingRef = useRef(false);
  const dirtyRef = useRef(false);
  const visibleRef = useRef(true);
  const blobUrlRef = useRef<string | undefined>(undefined);
  const reduced = useReducedMotion();
  const [isMobile, setIsMobile] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(max-width: 768px), (pointer: coarse)").matches,
  );

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px), (pointer: coarse)");
    const onChange = () => setIsMobile(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const activeSrc = isMobile && mobileSrc ? mobileSrc : src;
  const activePoster = isMobile && mobilePoster ? mobilePoster : poster;

  const requestSeek = useCallback(() => {
    const video = videoRef.current;
    if (!video || !visibleRef.current || video.readyState < 1) return;

    if (reduced) {
      if (video.currentTime !== 0) video.currentTime = 0;
      return;
    }

    // One seek at a time; queue the latest target if one is in flight.
    if (pendingRef.current) {
      dirtyRef.current = true;
      return;
    }

    const next = targetRef.current * video.duration;
    if (!Number.isFinite(next)) return;
    if (Math.abs(next - video.currentTime) < SEEK_THRESHOLD) return;

    pendingRef.current = true;
    video.currentTime = next;
  }, [reduced]);

  // Gate: `seeked` always fires when the seek operation completes. Then run
  // the queued seek if the scroll kept moving while this one was in flight.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const onSeeked = () => {
      pendingRef.current = false;
      if (dirtyRef.current) {
        dirtyRef.current = false;
        requestSeek();
      }
    };
    video.addEventListener("seeked", onSeeked);
    return () => video.removeEventListener("seeked", onSeeked);
  }, [requestSeek]);

  // Seeks only while the hero is on screen.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || typeof IntersectionObserver === "undefined") {
      visibleRef.current = true;
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
        if (entry.isIntersecting) requestSeek();
      },
      { threshold: 0 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [requestSeek]);

  // Sync on mount (restored scroll positions start at their frame).
  useEffect(() => {
    targetRef.current = progress.get();
    requestSeek();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- solo al montar
  }, []);

  useMotionValueEvent(progress, "change", (v) => {
    targetRef.current = v;
    requestSeek();
  });

  // Whole-clip blob: near-instant, frame-accurate seeks. The SSR markup
  // ships the desktop src+poster for the first paint; once the blob of the
  // active clip is ready we swap the source — no visual jump. Save-data
  // clients or a failed fetch fall back to plain streaming.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const streamingFallback = () => {
      if (video.getAttribute("src") === activeSrc) return;
      video.src = activeSrc;
      if (activePoster) video.poster = activePoster;
      video.load();
    };

    const saveData =
      typeof navigator !== "undefined" &&
      (navigator as Navigator & { connection?: { saveData?: boolean } })
        .connection?.saveData;
    if (saveData) {
      streamingFallback();
      return;
    }

    const controller = new AbortController();
    fetch(activeSrc, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status));
        return res.blob();
      })
      .then((blob) => {
        const url = URL.createObjectURL(blob);
        blobUrlRef.current = url;
        video.src = url;
        if (activePoster) video.poster = activePoster;
        video.load();
        // Sync to wherever the scroll is right now.
        requestSeek();
      })
      .catch(() => {
        if (!controller.signal.aborted) streamingFallback();
      });

    return () => {
      controller.abort();
      if (blobUrlRef.current) {
        URL.revokeObjectURL(blobUrlRef.current);
        blobUrlRef.current = undefined;
      }
    };
  }, [activeSrc, activePoster, requestSeek]);

  return (
    <div className="absolute inset-0">
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted
        playsInline
        preload="metadata"
        disablePictureInPicture
        disableRemotePlayback
        aria-hidden="true"
        className="h-full w-full object-cover"
      />
    </div>
  );
}