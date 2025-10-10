import React from "react";

export function Td({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <td className={`px-6 py-4 align-middle whitespace-pre-line ${className}`}>
      {children}
    </td>
  );
}
