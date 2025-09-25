"use client";
import { useEffect, useRef, useState } from "react";

type Opts = {
  to: number;
  duration?: number;
  decimals?: number;
  delay?: number;
  replayOnEnter?: boolean; // 다시 보이면 재시작
};

export function useCountUp({
  to,
  duration = 2000,
  decimals = 0,
  delay = 0,
  replayOnEnter = true,
}: Opts) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let raf = 0;
    let startTime = 0;

    const format = (n: number) =>
      n.toLocaleString("ko-KR", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      });

    const animate = (t: number) => {
      if (!startTime) startTime = t;
      const elapsed = Math.max(0, t - startTime - delay);
      const p = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(format(to * eased));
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
