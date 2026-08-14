"use client";

import { useEffect, useRef, useState } from "react";
import {
  useAnimationFrame,
  useMotionValueEvent,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";

/**
 * Scroll-responsible Bugatti clip.
 *
 * Why it's fluid: seeking an MP4 is async and keyframe-granular. Setting
 * `currentTime` every animation frame piles up seeks that never finish
 * before the next one — causing jumps and the clip appearing to run ahead of
 * the scroll. This version allows ONE seek at a time (gated on the `seeked`
 * event) and eases toward the scroll target, so the clip always trails the
 * scroll smoothly and never overshoots it.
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
  const easedRef = useRef(0);
  const seekingRef = useRef(false);
  const reduced = useReducedMotion();
  // ponytail: start false (matches SSR, so hydration never fights the desktop
  // src) and correct on mount — matchMedia in the initializer was lost forever
  // because this component never re-renders.
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px), (pointer: coarse)");
    const onChange = () => setIsMobile(mq.matches);
    setIsMobile(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const activeSrc = isMobile && mobileSrc ? mobileSrc : src;
  const activePoster = isMobile && mobilePoster ? mobilePoster : poster;

  // ponytail: apply the real src imperatively once isMobile resolves, since
  // post-render attribute patches on <video> can be flaky with preload.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || video.getAttribute("src") === activeSrc) return;
    video.src = activeSrc;
    if (activePoster) video.poster = activePoster;
    video.load();
  }, [activeSrc, activePoster]);

  // Resolve the gate once the browser finishes the in-flight seek.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const onSeeked = () => {
      seekingRef.current = false;
    };
    video.addEventListener("seeked", onSeeked);
    return () => video.removeEventListener("seeked", onSeeked);
  }, []);

  useMotionValueEvent(progress, "change", (v) => {
    targetRef.current = v;
  });

  useAnimationFrame(() => {
    const video = videoRef.current;
    if (!video || video.readyState < 1) return;

    if (reduced) {
      if (video.currentTime !== 0) video.currentTime = 0;
      video.pause();
      return;
    }

    // Never queue two seeks — the browser only seeks one at a time.
    if (seekingRef.current) return;

    // Ease toward the scroll target; the clip always trails, never leads.
    easedRef.current += (targetRef.current - easedRef.current) * 0.1;
    const next = easedRef.current * video.duration;

    const diff = next - video.currentTime;
    if (Math.abs(diff) < 0.02 || Number.isNaN(next)) return;

    seekingRef.current = true;
    // Only move in the scroll direction; guard against tiny backward nudges.
    video.currentTime = next;
  });

  return (
    <div className="absolute inset-0">
      <video
        ref={videoRef}
        src={activeSrc}
        poster={activePoster}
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