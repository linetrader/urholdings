import React from "react";
import type { OrderStatusKo } from "../types";

export function StatusBadge({ status }: { status: OrderStatusKo }) {
  const map: Record<OrderStatusKo, string> = {
    대기: "bg-yellow-50 text-yellow-700 border-yellow-200",
    승인: "bg-green-50 text-green-700 border-green-200",
    거절: "bg-red-50 text-red-700 border-red-200",
    취소: "bg-gray-50 text-gray-600 border-gray-200",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold ${map[status]}`}
    >
      {status}
    </span>
  );
}
