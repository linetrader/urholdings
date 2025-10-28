// src/app/(site)/(home)/view/CountUpText.tsx
"use client";

import { useCountUp } from "../hooks/useCountUp";

type Props = { to: number; decimals?: number };

export function CountUpText({ to, decimals = 0 }: Props) {
  const { ref, display } = useCountUp({ to, decimals });
  return <span ref={ref}>{display}</span>;
}
