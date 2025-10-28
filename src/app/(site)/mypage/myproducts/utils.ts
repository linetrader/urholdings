// src/app/(site)/mypage/myproducts/utils.ts

export function formatKRW(n: number) {
  const sign = n < 0 ? "-" : "";
  const v = Math.abs(n);
  return `${sign}₩${v.toLocaleString("ko-KR")}`;
}

/** 날짜 + 시간 포맷 (예: 2025.10.10.\n오전 11:51:35) */
export function formatDateTime(input?: string | Date) {
  if (!input) return "";
  const d = input instanceof Date ? input : new Date(input);
  if (Number.isNaN(d.getTime())) return "";

  const parts = new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).formatToParts(d);

  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const date = `${get("year")}.${get("month")}.${get("day")}.`;
  const time = `${get("dayPeriod")} ${get("hour")}:${get("minute")}:${get(
    "second"
  )}`;
  return `${date}\n${time}`;
}
