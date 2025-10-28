"use client";

import { useEffect, useRef, useState } from "react";
import { formatNumber } from "../utils/number";

type Opts = {
  to: number;
  duration?: number;
  decimals?: number;
  delay?: number;
  replayOnEnter?: boolean;
};

export function useCountUp({
  to,
  duration = 2000,
  decimals = 0,
  delay = 0,
  replayOnEnter = true,
}: Opts) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState<string>("0");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let raf = 0;
    let startTime = 0;

    const animate = (t: number) => {
      if (!startTime) startTime = t;
      const elapsed = Math.max(0, t - startTime - delay);
      const p = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(formatNumber(to * eased, decimals));
      if (p < 1) raf = requestAnimationFrame(animate);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      startTime = 0;
      raf = requestAnimationFrame(animate);
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) start();
          else if (replayOnEnter) cancelAnimationFrame(raf);
        });
      },
      { threshold: 0.35 }
    );

    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, duration, decimals, delay, replayOnEnter]);

  return { ref, display };
}
