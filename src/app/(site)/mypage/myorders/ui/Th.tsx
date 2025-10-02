import React from "react";

export function Th({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <th className={`px-6 py-3 ${className}`}>{children}</th>;
}
