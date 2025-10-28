// /src/app/(site)/mypage/mywithdrawals/utils.ts

/** 1234567 → "1,234,567원" */
export function formatKRW(n: number | string | null | undefined): string {
  const v =
    typeof n === "number"
      ? n
      : typeof n === "string"
      ? Number(n.replace?.(/[,_ ]/g, "") ?? n)
      : 0;
  const safe = Number.isFinite(v) ? v : 0;
  return `${safe.toLocaleString("ko-KR")}원`;
}
/** 날짜 + 시간 포맷 (예: 2025.10.10.\n오전 11:51:35) */
export function formatDateTime(input?: string | Date) {
  if (!input) return "";
  const raw =
    input instanceof Date
      ? input.toISOString()
      : String(input).trim().replace(" ", "T");
  const hasTZ = /[zZ]$|[+-]\d{2}:\d{2}$/.test(raw);
  const d = new Date(hasTZ ? raw : `${raw}Z`);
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
