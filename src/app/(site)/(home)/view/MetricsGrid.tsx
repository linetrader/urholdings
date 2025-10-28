"use client";

import type { MetricItem } from "../types/home";
import { CountUpText } from "./CountUpText";

type Props = { items: ReadonlyArray<MetricItem> };

export function MetricsGrid({ items }: Props) {
  return (
    <div className="grid gap-5 sm:grid-cols-4">
      {items.map((m, i) => (
        <div
          key={`${m.label}-${i}`}
          className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100 text-center"
        >
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-gray-600">{m.label}</p>
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#4f86ff]/10 text-[#4f86ff] font-medium">
              {m.chip}
            </span>
          </div>
          <div className="mt-3">
            <span className="align-baseline text-3xl/tight font-extrabold text-gray-900">
              <CountUpText to={m.value} decimals={m.unit === "%" ? 1 : 0} />
            </span>
            <span className="ml-1 align-baseline text-lg font-semibold text-gray-800">
              {m.unit}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
