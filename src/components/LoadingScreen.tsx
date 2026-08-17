"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

/**
 * Full-screen black splash that hides once the hero video is ready to play
 * (or after a hard timeout / window load fallback), buying the clip load time.
 */
export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const finishedRef = useRef(false);

  useEffect(() => {
    let cancelled = false;
    let timers: ReturnType<typeof setTimeout>[] = [];
    const finish = () => {
      if (cancelled || finishedRef.current) return;
      finishedRef.current = true;
      const t = setTimeout(() => setVisible(false), 500);
      timers.push(t);
    };

    const video = document.querySelector("video");
    const minDelay = 700;
    let t1: ReturnType<typeof setTimeout> | undefined;
    let t2: ReturnType<typeof setTimeout> | undefined;
    let t3: ReturnType<typeof setTimeout> | undefined;

    if (video) {
      const onReady = () => finish();
      t1 = setTimeout(onReady, minDelay);
      video.addEventListener("loadeddata", onReady, { once: true });
      video.addEventListener("canplay", onReady, { once: true });
      // Hard ceiling so the page never stays stuck if the clip fails.
      t2 = setTimeout(finish, 5000);
    } else {
      t3 = setTimeout(finish, 500);
    }

    const onLoad = () => finish();
    window.addEventListener("load", onLoad, { once: true });

    timers = t1 ? [t1, ...(t2 ? [t2] : [])] : [t3 as ReturnType<typeof setTimeout>];
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <Image
              src="/logo-transaprente.svg"
              alt=""
              aria-hidden="true"
              width={160}
              height={160}
              priority
              className="h-24 w-24 animate-pulse sm:h-32 sm:w-32"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}