// src/app/(site)/mypage/myproducts/utils.ts
import type { DealStatus, DealType } from "./types";

export const STATUS_ALL = ["완료", "진행중", "취소"] as const;
export const TYPE_ALL = ["입금", "출금"] as const;

export function isStatus(x: string): x is DealStatus {
  return (STATUS_ALL as readonly string[]).includes(x);
}
export function isType(x: string): x is DealType {
  return (TYPE_ALL as readonly string[]).includes(x);
}

export function formatKRW(n: number) {
  const sign = n < 0 ? "-" : "";
  const v = Math.abs(n);
  return `${sign}₩${v.toLocaleString("ko-KR")}`;
}

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

function toAmPm(h24: number) {
  const ampm = h24 >= 12 ? "오후" : "오전";
  const h12 = ((h24 + 11) % 12) + 1;
  return { ampm, h12 };
}

export function formatDateTime(s: string) {
  const [date, time = "00:00:00"] = s.replace("T", " ").split(" ");
  const [Y, M, D] = date.split("-");
  const [rawH, mm, ss] = time.split(":").map(Number);
  const { ampm, h12 } = toAmPm(rawH);
  return `${Y}. ${M}. ${D}. ${ampm} ${pad(h12)}:${pad(mm)}:${pad(ss)}`;
}

/** datetime-local 종료일 끝까지 포함 */
export function addEndOfDay(dtLocal: string) {
  if (dtLocal.includes("T")) return dtLocal;
  return `${dtLocal}T23:59`;
}
