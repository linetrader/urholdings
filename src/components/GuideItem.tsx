// src/utils/common.tsx
import type { ReactNode } from "react";

export function GuideItem({
  label,
  value,
  highlight,
}: {
  label: string;
  value: ReactNode; // ← string도 되고, JSX도 OK
  highlight?: boolean;
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white px-3 py-2">
      <div className="text-xs text-gray-500">{label}</div>
      <div
        className={`mt-1 text-sm font-semibold ${
          highlight ? "text-emerald-700" : "text-gray-900"
        }`}
      >
        {value}
      </div>
    </div>
  );
}
