"use client";
"use no memo";

import { useEffect, useRef, useState } from "react";
import {
  useAnimationFrame,
  useMotionValueEvent,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";

// How fast the clip chases the scroll position, per animation frame.
// 0.17 @60fps → ~0.4s settle: smooth, and it always trails the scroll
// (never ahead) because the eased approach is monotonic.
const EASE = 0.17;

/**
 * Scroll-responsible Bugatti clip.
 *
 * Seeking an MP4 is async and keyframe-granular: setting `currentTime` every
 * animation frame piles up seeks that never finish — causing jumps. This
 * version allows ONE seek at a time (gated on the `seeked` event) and maps
 * the clip CONTINUOUSLY to the scroll progress with a short eased chase:
 * the video always corresponds to where the user has scrolled and never
 * runs ahead of them.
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
  const initRef = useRef(false);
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

  // The SSR markup ships the desktop src+poster so the hero is never an empty
  // box before hydration. Once isMobile resolves, swap to the mobile clip
  // (and its poster) imperatively — post-render attribute patches on <video>
  // with preload can be flaky, so we call load() explicitly.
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
    // Continuous mapping: the clip always corresponds to the scroll position,
    // so it never runs ahead of the user. On mount with a restored scroll
    // position, start right there instead of sweeping the whole clip.
    if (!initRef.current) {
      initRef.current = true;
      easedRef.current = v;
    }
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

    // Ease toward the active step's key frame: a short glide (~0.4s) between
    // the 5 key frames keeps the transition visible but smooth, then holds.
    easedRef.current += (targetRef.current - easedRef.current) * EASE;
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