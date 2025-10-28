import type { Subscription } from "../types/home";

export function isSubscription(v: unknown): v is Subscription {
  if (typeof v !== "object" || v === null) return false;
  const o = v as Record<string, unknown>;
  return (
    typeof o.id === "string" &&
    typeof o.name === "string" &&
    (o.principal === undefined || typeof o.principal === "number") &&
    (o.profit === undefined || typeof o.profit === "number")
  );
}
