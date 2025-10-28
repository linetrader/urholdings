// src/app/(site)/mypage/mywithdrawals/Mywithdrawals.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import type { DealStatus, DealType, ProductDeal } from "./types";
import { isStatus } from "./types";
import { formatDateTime, formatKRW } from "./utils";
import { Th, Td, StatusBadge, TypeBadge } from "./ui";

/** API 응답 아이템 */
type ApiItem = {
  id: string | number;
  datetime?: string;
  createdAt?: string;
  productName?: string;
  product?: string;
  memo?: string;
  amount?: number | string;
  balance?: number | string;
  status?: string;
  kind?: string; // "WITHDRAWAL" | "PRINCIPAL_RETURN"
};
type ApiEnvelope = { items?: ApiItem[] };

/** 타입가드 */
function isApiItem(v: unknown): v is ApiItem {
  return !!v && typeof v === "object" && "id" in (v as Record<string, unknown>);
}
function isApiEnvelope(v: unknown): v is ApiEnvelope {
  if (!v || typeof v !== "object") return false;
  const items = (v as { items?: unknown }).items;
  return items === undefined || Array.isArray(items);
}

/** 유틸 */
function getDatetime(x: ApiItem): string {
  if (typeof x.datetime === "string") return x.datetime;
  if (typeof x.createdAt === "string") return x.createdAt;
  return "";
}
function toNumber(n: unknown): number {
  if (typeof n === "number") return n;
  if (typeof n === "string") {
    const m = Number(n.replace?.(/[,_ ]/g, "") ?? n);
    return Number.isFinite(m) ? m : 0;
  }
  return 0;
}
function mapStatus(s: unknown): DealStatus {
  if (
    s === "완료" ||
    s === "진행중" ||
    s === "취소" ||
    s === "반려" ||
    s === "만료" ||
    s === "중단"
  )
    return s;
  const u = typeof s === "string" ? s.toUpperCase() : "";
  if (u === "APPROVED" || u === "COMPLETED") return "완료";
  if (u === "CANCELED") return "취소";
  if (u === "REJECTED") return "반려";
  if (u === "CONTRACT_EXPIRED") return "만료";
  if (u === "STOPPED") return "중단";
  return "진행중";
}

/** KST 기준 yyyy-mm-dd 추출 */
function ymdKST(iso: string) {
  if (!iso) return "";
  const d = new Date(iso);
  const s = new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(d); // 예: "2025. 10. 22."
  const [y, m, dd] = s.replace(/\s/g, "").split(".").filter(Boolean);
  return `${y}-${m}-${dd}`;
}

export default function MyProductsClient() {
  // 필터
  const [start, setStart] = useState<string>("");
  const [type] = useState<"전체" | DealType>("전체");
  const [status, setStatus] = useState<"전체" | DealStatus>("전체");
  const [q, setQ] = useState<string>("");

  // 데이터
  const [rows, setRows] = useState<ProductDeal[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [canceling, setCanceling] = useState<Record<string, boolean>>({});
  const [loaded, setLoaded] = useState<boolean>(false); // API 성공 여부

  const isBaseEmpty = !loading && rows.length === 0;

  useEffect(() => {
    const ac = new AbortController();
    (async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch("/api/mypage/mywithdrawals", {
          cache: "no-store",
          signal: ac.signal,
        });

        if (res.status === 204 || res.status === 404) {
          setRows([]);
          setLoaded(true);
          return;
        }
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const dataUnknown: unknown = await res.json();
        if (!isApiEnvelope(dataUnknown)) {
          setRows([]);
          setLoaded(true);
          return;
        }

        const items = (dataUnknown.items ?? []).filter(isApiItem);

        // 매핑
        const mapped: ProductDeal[] = items.map((x) => {
          const createdISO = getDatetime(x); // ISO(+Z) 그대로
          const k = (x.kind ?? "").toString().toUpperCase();
          const t: DealType =
            k === "PRINCIPAL_RETURN" || /원금/.test(String(x.memo ?? ""))
              ? ("원금반환" as DealType)
              : ("출금" as DealType);

          const amt = toNumber(x.amount);
          const amount = t === "출금" ? -Math.abs(amt) : Math.abs(amt);

          return {
            id: String(x.id),
            datetime: createdISO || "", // 변환 금지. 타임존 보존
            type: t,
            product: x.productName ?? x.product ?? "상품",
            memo:
              typeof x.memo === "string"
                ? x.memo
                : t === "원금반환"
                ? "원금 반환"
                : "수익금 출금요청",
            amount,
            balance: toNumber(x.balance),
            status: mapStatus(x.status as DealStatus),
          };
        });

        setRows(mapped);
        setLoaded(true);
      } catch {
        setRows([]);
        setLoaded(false);
        setError("내역을 불러오지 못했습니다.");
      } finally {
        setLoading(false);
      }
    })();
    return () => ac.abort();
  }, []);

  async function cancelRequest(id: string) {
    if (canceling[id]) return;
    setCanceling((m) => ({ ...m, [id]: true }));
    try {
      const res = await fetch(`/api/mypage/withdrawals/${id}/cancel`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ reason: "user_cancel" }),
      });
      if (!res.ok) throw new Error("cancel failed");
      setRows((rowsPrev) =>
        rowsPrev.map((r) => (r.id === id ? { ...r, status: "취소" } : r))
      );
    } finally {
      setCanceling((m) => ({ ...m, [id]: false }));
    }
  }

  const reset = () => {
    setStart("");
    setStatus("전체");
    setQ("");
  };

  const filtered = useMemo(() => {
    return rows.filter((row) => {
      if (type !== "전체" && row.type !== type) return false;
      if (status !== "전체" && row.status !== status) return false;

      const hay = `${row.product} ${row.memo ?? ""} ${row.id}`.toLowerCase();
      if (q && !hay.includes(q.toLowerCase())) return false;

      const rowDate = row.datetime ? ymdKST(row.datetime) : "";
      if (start && rowDate !== start) return false;

      return true;
    });
  }, [rows, start, type, status, q]);

  return (
    <>
      <h1 className="text-2xl font-extrabold">출금 내역</h1>

      <div className="mt-6 flex flex-wrap items-center gap-3 lg:flex-nowrap">
        {/* 날짜 필터 */}
        <div className="flex items-center gap-2 basis-1/2 sm:basis-auto">
          <label className="text-sm text-gray-600 whitespace-nowrap">
            출금일
          </label>
          <input
            type="date"
            value={start}
            onChange={(e) => setStart(e.target.value)}
            className="h-10 md:h-11 w-full sm:w-44 md:w-56 rounded-lg border px-3 text-sm"
          />
        </div>

        {/* 상태 필터 */}
        <div className="flex items-center gap-2 basis-1/2 sm:basis-auto">
          <select
            value={status}
            onChange={(e) => {
              const v = e.target.value;
              setStatus((isStatus(v) ? v : "전체") as "전체" | DealStatus);
            }}
            className="h-10 md:h-11 rounded-lg border px-3 text-sm"
          >
            <option value="전체">전체</option>
            <option value="완료">완료</option>
            <option value="진행중">진행중</option>
            <option value="취소">취소</option>
            <option value="반려">반려</option>
            <option value="만료">만료</option>
            <option value="중단">중단</option>
          </select>

          <button
            onClick={reset}
            className="h-10 md:h-11 rounded-lg border px-4 text-sm"
          >
            초기화
          </button>
        </div>

        {/* 검색 */}
        <div className="flex items-center gap-2 basis-full lg:basis-auto lg:ml-auto flex-1 min-w-0">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="상품명 입력"
            className="h-10 md:h-11 flex-1 min-w-[200px] rounded-lg border px-3 text-sm"
          />
          <button className="h-10 md:h-11 shrink-0 rounded-lg bg-gray-900 px-4 text-sm font-semibold text-white">
            검색
          </button>
        </div>
      </div>

      {/* 목록 */}
      <div className="mt-4 overflow-hidden rounded-2xl border bg-white shadow-sm">
        <div className="w-full overflow-x-auto">
          <table className="min-w-[960px] w-full">
            <thead>
              <tr className="text-left text-sm text-gray-600 border-b bg-gray-50">
                <Th>요청일시</Th>
                <Th>분류</Th>
                <Th>상품</Th>
                <Th>내용</Th>
                <Th className="text-right">금액</Th>
                <Th className="text-right">거래 후 잔액</Th>
                <Th className="text-center">상태</Th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-6 py-12 text-center text-gray-500"
                  >
                    불러오는 중…
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-6 py-12 text-center text-gray-500"
                  >
                    {!loaded
                      ? error ?? "내역을 불러오지 못했습니다."
                      : isBaseEmpty
                      ? "출금요청 내역이 없습니다."
                      : "조건에 맞는 내역이 없습니다."}
                  </td>
                </tr>
              ) : (
                filtered.map((row) => {
                  const nonFinal = ["진행중", "중단", "만료"] as DealStatus[];
                  const showCancel = ![
                    "완료",
                    "취소",
                    "반려",
                    "중단",
                    "만료",
                  ].includes(row.status);

                  return (
                    <tr key={row.id} className="border-b last:border-0 text-sm">
                      <Td>
                        <div className="text-sm text-gray-700 whitespace-pre-line">
                          {formatDateTime(row.datetime)}
                        </div>
                      </Td>
                      <Td>
                        <TypeBadge type={row.type as DealType} />
                      </Td>
                      <Td className="font-medium text-gray-900">
                        {row.product}
                      </Td>
                      <Td className="text-gray-700">{row.memo ?? "-"}</Td>

                      {/* 금액: 출금은 음수, 원금반환은 양수 */}
                      <Td
                        className={`text-right tabular-nums ${
                          row.amount < 0 ? "text-red-600" : "text-gray-900"
                        }`}
                      >
                        {formatKRW(row.amount)}
                      </Td>

                      {/* 거래 후 잔액: 진행중/중단/만료는 미확정 → "-" */}
                      <Td className="text-right tabular-nums">
                        {nonFinal.includes(row.status)
                          ? "-"
                          : formatKRW(row.balance)}
                      </Td>

                      <Td className="text-center">
                        <div className="flex items-center justify-center gap-2">
                          <StatusBadge status={row.status} />
                          {showCancel && row.type === "출금" && (
                            <button
                              onClick={() => cancelRequest(row.id)}
                              disabled={!!canceling[row.id]}
                              className="rounded-md border px-2 py-1 text-xs text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                              title="신청 취소"
                            >
                              {canceling[row.id] ? "취소중…" : "취소"}
                            </button>
                          )}
                        </div>
                      </Td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-3 text-sm text-gray-600 border-t">
          총{" "}
          <span className="font-semibold text-gray-900">{filtered.length}</span>{" "}
          건
        </div>
      </div>
    </>
  );
}
