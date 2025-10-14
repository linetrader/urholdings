import React from "react";
import type { DealStatus, DealType } from "./types";

export function Th({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <th className={`px-6 py-3 ${className}`}>{children}</th>;
}

export function Td({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <td className={`px-6 py-4 ${className}`}>{children}</td>;
}

export function StatusBadge({ status }: { status: DealStatus }) {
  const map: Record<DealStatus, string> = {
    완료: "bg-green-50 text-green-700 border-green-200",
    진행중: "bg-blue-50 text-blue-700 border-blue-200",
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

export function TypeBadge({ type }: { type: DealType }) {
  const map: Record<DealType, string> = {
    입금: "bg-emerald-50 text-emerald-700 border-emerald-200",
    출금: "bg-indigo-50 text-indigo-700 border-indigo-200",
  };
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-semibold ${map[type]}`}
    >
      {type}
    </span>
  );
}
