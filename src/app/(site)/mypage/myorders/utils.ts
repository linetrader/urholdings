// src/app/(site)/mypage/myorders/utils.ts
/** ₩ 포맷 */
export function formatKRW(n: number) {
  const sign = n < 0 ? "-" : "";
  const v = Math.abs(n);
  return `${sign}₩${v.toLocaleString("ko-KR")}`;
}

/** 날짜 + 시간 포맷 (예: 2025.10.10.\n오전 11:51:35) */
export function formatDateTime(iso?: string | Date) {
  if (!iso) return "";
  const d = typeof iso === "string" ? new Date(iso) : iso;

  // ✅ 날짜 (2025.10.10.)
  const date = d
    .toLocaleDateString("ko-KR", {
      timeZone: "Asia/Seoul",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    })
    .replace(/\s*/g, "") // 공백 완전 제거
    .replace(/\.$/, ""); // 마지막 점 중복 방지

  // ✅ 시간 (오전 11:51:35 — 공백 유지)
  const time = d
    .toLocaleTimeString("ko-KR", {
      timeZone: "Asia/Seoul",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    })
    .replace(/\s+/g, " "); // 자연스러운 한 칸 공백 유지

  // ✅ 날짜 끝에 점 하나만 + 줄바꿈
  return `${date}.\n${time}`;
}

/** datetime-local 종료일 끝까지 포함(필요시 사용) */
export function addEndOfDay(dtLocal: string) {
  if (dtLocal.includes("T")) return dtLocal;
  return `${dtLocal}T23:59`;
}

/** 쿼리스트링 빌더(필요시 사용) */
export function buildQuery(params: Record<string, string | undefined>) {
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) if (v) sp.set(k, v);
  return sp.toString();
}
