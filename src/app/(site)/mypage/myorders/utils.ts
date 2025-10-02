import { ApiOrder, MyOrder, OrderStatusApi, OrderStatusKo } from "./types";

export function mapApiToKo(s: OrderStatusApi): OrderStatusKo {
  switch (s) {
    case "PENDING":
      return "대기";
    case "APPROVED":
      return "승인";
    case "REJECTED":
      return "거절";
    case "CANCELED":
      return "취소";
  }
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

/** "YYYY-MM-DD HH:mm:ss" 또는 ISO → "YYYY. M. D. 오전/오후 hh:mm:ss" */
export function formatDateTime(s: string) {
  const [date, time = "00:00:00"] = s.replace("T", " ").split(" ");
  const [Y, M, D] = date.split("-");
  const [rawH, mm, ss] = time.split(":").map(Number);
  const { ampm, h12 } = toAmPm(rawH);
  return `${Y}. ${Number(M)}. ${Number(D)}. ${ampm} ${pad(h12)}:${pad(
    mm
  )}:${pad(ss)}`;
}

/** datetime-local 종료일 끝까지 포함 */
export function addEndOfDay(dtLocal: string) {
  if (dtLocal.includes("T")) return dtLocal;
  return `${dtLocal}T23:59`;
}

export function buildQuery(params: Record<string, string | undefined>) {
  const sp = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v != null && v !== "") sp.set(k, v);
  });
  return sp.toString();
}

/** 서버 JSON → 화면용 레코드 */
export function mapApiToRow(x: ApiOrder): MyOrder {
  const totalWon = x.totalCents; // 서버가 원 단위면 그대로 사용
  return {
    id: x.id,
    datetime: x.createdAt.replace("Z", ""),
    product: x.productName,
    quantity: x.quantity,
    total: totalWon,
    status: mapApiToKo(x.status),
    paymentDue: x.paymentDueAt ?? undefined,
    paidAt: x.paidAt ?? undefined,
    memo: x.memo ?? undefined,
  };
}
