"use client";
import { useEffect, type RefObject } from "react";

export default function useStickyPlaybackRate(
  ref: RefObject<HTMLVideoElement | null>,
  rate: number
) {
  useEffect(() => {
    const v = ref.current;
    if (!v) return;

    // 자동재생 안전장치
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
      // iOS는 재생 직후 약간의 딜레이 후 적용이 안정적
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

    const onLoaded = () => ensurePlay(); // 먼저 재생 시도
    const onPlay = () => requestAnimationFrame(applyRate); // 재생 시작 후 배속 반영
    const onRateChange = () => {
      // 외부 요인으로 1.0으로 떨어지면 복구
      if (!ref.current) return;
      if (Math.abs(ref.current.playbackRate - rate) > 0.01) applyRate();
    };

    v.addEventListener("loadeddata", onLoaded);
    v.addEventListener("play", onPlay);
    v.addEventListener("ratechange", onRateChange);

    // 사용자 제스처 보강: 한번 클릭하면 재생+배속
    const onUser = () => {
      ensurePlay();
      applyRate();
    };
    window.addEventListener("click", onUser, { once: true, passive: true });
    window.addEventListener("touchstart", onUser, {
      once: true,
      passive: true,
    });

    // 초기 재생 시도
    ensurePlay();

    return () => {
      v.removeEventListener("loadeddata", onLoaded);
      v.removeEventListener("play", onPlay);
      v.removeEventListener("ratechange", onRateChange);
      window.removeEventListener("click", onUser);
      window.removeEventListener("touchstart", onUser);
    };
  }, [ref, rate]);
}
