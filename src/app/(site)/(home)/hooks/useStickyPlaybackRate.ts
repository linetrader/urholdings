"use client";

import { useEffect, type RefObject } from "react";

export default function useStickyPlaybackRate(
  ref: RefObject<HTMLVideoElement | null>,
  rate: number
) {
  useEffect(() => {
    const v = ref.current;
    if (!v) return;

    v.muted = true;
    v.setAttribute("muted", "");
    v.playsInline = true;
    v.setAttribute("playsinline", "");

    const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);

    const ensurePlay = async () => {
      try {
        await v.play();
      } catch {}
    };

    const applyRate = () => {
      if (!ref.current) return;
      if (isIOS) {
        setTimeout(() => {
          if (!ref.current) return;
          ref.current.defaultPlaybackRate = rate;
          ref.current.playbackRate = rate;
        }, 150);
      } else {
        ref.current.defaultPlaybackRate = rate;
        ref.current.playbackRate = rate;
      }
    };

    const onLoaded = () => {
      void ensurePlay();
    };
    const onPlay = () => {
      requestAnimationFrame(applyRate);
    };
    const onRateChange = () => {
      if (!ref.current) return;
      if (Math.abs(ref.current.playbackRate - rate) > 0.01) applyRate();
    };

    v.addEventListener("loadeddata", onLoaded);
    v.addEventListener("play", onPlay);
    v.addEventListener("ratechange", onRateChange);

    const onUser = () => {
      void ensurePlay();
      applyRate();
    };
    window.addEventListener("click", onUser, { once: true, passive: true });
    window.addEventListener("touchstart", onUser, {
      once: true,
      passive: true,
    });

    void ensurePlay();

    return () => {
      v.removeEventListener("loadeddata", onLoaded);
      v.removeEventListener("play", onPlay);
      v.removeEventListener("ratechange", onRateChange);
      window.removeEventListener("click", onUser);
      window.removeEventListener("touchstart", onUser);
    };
  }, [ref, rate]);
}
