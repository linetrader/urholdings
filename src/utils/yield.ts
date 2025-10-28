//src/utils/yield.ts

export type Tier = { minDays: number; aprBps: number };

// KST 자정 기준 경과일수(버림)
export function heldDaysKST(approvedAt: Date, now = new Date()): number {
  const toKST = (d: Date) => new Date(d.getTime() + 9 * 3600 * 1000);
  const a = toKST(approvedAt);
  const n = toKST(now);
  const start = Date.UTC(a.getUTCFullYear(), a.getUTCMonth(), a.getUTCDate());
  const end = Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate());
  const MS_PER_DAY = 86_400_000;
  return Math.max(0, Math.floor((end - start) / MS_PER_DAY));
}

// 구간별(티어) 일할 단리. tiers는 minDays 오름차순 가정.
export function calcInterestPiecewise(
  principal: number,
  tiers: Tier[],
  days: number
): number {
  if (!principal || days <= 0 || tiers.length === 0) return 0;
  const ts = [...tiers].sort((a, b) => a.minDays - b.minDays);
  let interest = 0;
  for (let i = 0; i < ts.length; i++) {
    const cur = ts[i];
    const nextMin = ts[i + 1]?.minDays ?? days + 1e9;
    const span = Math.max(0, Math.min(days, nextMin) - cur.minDays);
    if (span <= 0) continue;
    interest += Math.floor(principal * (cur.aprBps / 10_000) * (span / 365));
  }
  return interest;
}

// 현재 적용 APR(bps)
export function currentAprBps(tiers: Tier[], days: number): number {
  if (!tiers.length) return 0;
  const ts = [...tiers].sort((a, b) => a.minDays - b.minDays);
  let apr = 0;
  for (const t of ts)
    if (days >= t.minDays) apr = t.aprBps;
    else break;
  return apr;
}

// 단일 APR 방식(백업용)
export function calcInterestSingle(
  principal: number,
  aprBps: number,
  days: number
): number {
  return Math.floor(principal * (aprBps / 10_000) * (days / 365));
}
