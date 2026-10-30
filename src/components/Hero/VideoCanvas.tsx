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
 * 2. Scrubbing maps scroll progress DIRECTLY to `currentTime` — no easing,
 *    no pipeline. Assigning `currentTime` while a previous seek is in
 *    flight makes the browser discard the old one and chase the new
 *    target. The video naturally trails by one frame of latency during
 *    fast scrolls and catches up instantly when scrolling stops.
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

  // The SSR markup always ships the desktop poster. On mobile, show the
  // mobile poster immediately instead of waiting for the full clip blob.
  useEffect(() => {
    const video = videoRef.current;
    if (video && activePoster) video.poster = activePoster;
  }, [activePoster]);

  const seekTo = useCallback(
    (progress: number) => {
      const video = videoRef.current;
      if (!video || !visibleRef.current || video.readyState < 1) return;

      if (reduced) {
        if (video.currentTime !== 0) video.currentTime = 0;
        return;
      }

      const next = progress * video.duration;
      if (!Number.isFinite(next)) return;
      if (Math.abs(next - video.currentTime) < SEEK_THRESHOLD) return;
      video.currentTime = next;
    },
    [reduced],
  );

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
        if (entry.isIntersecting) seekTo(progress.get());
      },
      { threshold: 0 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [seekTo, progress]);

  // Sync on mount (restored scroll positions start at their frame).
  // Also ensure the video never auto-plays (muted + playsInline triggers
  // browser autoplay policy on some engines).
  useEffect(() => {
    const video = videoRef.current;
    if (video) video.pause();
    seekTo(progress.get());
    // eslint-disable-next-line react-hooks/exhaustive-deps -- solo al montar
  }, []);

  useMotionValueEvent(progress, "change", (v) => {
    seekTo(v);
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
      video.pause();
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
        video.pause();
        // Sync to wherever the scroll is right now.
        seekTo(progress.get());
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
  }, [activeSrc, activePoster, seekTo, progress]);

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