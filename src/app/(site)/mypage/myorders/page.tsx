"use client";

import { useEffect, useMemo, useState } from "react";
import { STATUS_ALL, type MyOrder } from "./types";
import { formatDateTime, formatKRW } from "./utils";
import { Th } from "./ui/Th";
import { Td } from "./ui/Td";
import { StatusBadge } from "./ui/StatusBadge";

type OrderStatusKo = (typeof STATUS_ALL)[number];

// 주문 데이터 조회
async function fetchMyOrders(args: {
  orderDate: string;
  status: "전체" | OrderStatusKo;
  q: string;
}): Promise<MyOrder[]> {
  const p = new URLSearchParams();
  if (args.orderDate) p.set("orderDate", args.orderDate);
  if (args.q) p.set("q", args.q);
  if (args.status && args.status !== "전체") p.set("status", args.status);

  const res = await fetch(`/api/mypage/myorders?${p.toString()}`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("fetch failed");
  return res.json();
}

export default function MyOrdersPage() {
  // 상태 관리
  const [orderDate, setOrderDate] = useState<string>("");
  const [status, setStatus] = useState<"전체" | OrderStatusKo>("전체");
  const [q, setQ] = useState<string>("");

  const [rows, setRows] = useState<MyOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 데이터 조회
  useEffect(() => {
    let ignore = false;
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchMyOrders({ orderDate, status, q });
        if (!ignore) setRows(data);
      } catch {
        if (!ignore) {
          setRows([]);
          setError("데이터를 불러오지 못했습니다.");
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    })();
    return () => {
      ignore = true;
    };
  }, [orderDate, status, q]);

  // 초기화
  const reset = () => {
    setOrderDate("");
    setStatus("전체");
    setQ("");
  };

  const filtered = useMemo(() => rows, [rows]);

  return (
    <>
      <h1 className="text-2xl font-extrabold">주문한 상품</h1>
      {/* 필터 바 */}
      <div className="mt-6 flex flex-wrap items-center gap-3 lg:flex-nowrap">
        {/* 주문일 */}
        <div className="flex items-center gap-2 basis-1/2 sm:basis-auto">
          <label className="text-sm text-gray-600 whitespace-nowrap">
            주문일
          </label>
          <input
            type="date"
            value={orderDate}
            onChange={(e) => setOrderDate(e.target.value)}
            className="h-10 md:h-11 w-full sm:w-44 md:w-56 rounded-lg border px-3 text-sm"
          />
        </div>

        {/* 상태 + 초기화 */}
        <div className="flex items-center gap-2 basis-1/2 sm:basis-auto">
          <select
            value={status}
            onChange={(e) =>
              setStatus(
                (STATUS_ALL as readonly string[]).includes(e.target.value)
                  ? (e.target.value as OrderStatusKo)
                  : "전체"
              )
            }
            className="h-10 md:h-11 rounded-lg border px-3 text-sm"
          >
            <option value="전체">전체</option>
            {STATUS_ALL.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <button
            onClick={reset}
            className="h-10 md:h-11 rounded-lg border px-4 text-sm"
          >
            초기화
          </button>
        </div>

        {/* 상품명 검색 */}
        <div className="flex items-center gap-2 basis-full lg:basis-auto lg:ml-auto flex-1 min-w-0">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="상품명 검색"
            className="h-10 md:h-11 flex-1 min-w-[200px] rounded-lg border px-3 text-sm"
          />
          <button
            className="h-10 md:h-11 shrink-0 rounded-lg bg-gray-900 px-4 text-sm font-semibold text-white"
            onClick={() => void 0}
          >
            검색
          </button>
        </div>
      </div>

      {/* 표 카드 */}
      <div className="mt-4 overflow-hidden rounded-2xl border bg-white shadow-sm">
        <div className="w-full overflow-x-auto">
          <table className="min-w-[960px] w-full">
            <thead>
              <tr className="border-b bg-gray-50 text-left text-sm text-gray-600">
                <Th>주문일시</Th>
                <Th>상품</Th>
                <Th className="text-right">총액</Th>
                <Th className="text-center">상태</Th>
                <Th>입금 마감</Th>
                <Th>입금 완료</Th>
                <Th>비고</Th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan={8}
                    className="px-6 py-12 text-center text-gray-500"
                  >
                    불러오는 중…
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="px-6 py-12 text-center text-gray-500"
                  >
                    {error ?? "조건에 맞는 주문이 없습니다."}
                  </td>
                </tr>
              ) : (
                filtered.map((row) => (
                  <tr key={row.id} className="border-b text-sm last:border-0">
                    <Td>{formatDateTime(row.datetime)}</Td>
                    <Td className="font-medium text-gray-900">{row.product}</Td>
                    <Td className="text-right tabular-nums">
                      {formatKRW(row.total)}
                    </Td>
                    <Td className="text-center">
                      <StatusBadge status={row.status} />
                    </Td>
                    <Td>
                      {row.paymentDue ? formatDateTime(row.paymentDue) : "-"}
                    </Td>
                    <Td>
                      {row.paidAt ? formatDateTime(row.paidAt) : "미입금"}
                    </Td>
                    <Td className="text-gray-700">
                      {row.canCancel ? (
                        <button
                          onClick={async () => {
                            const confirmed =
                              window.confirm("주문을 취소하시겠습니까?");
                            if (!confirmed) return; // ❌ 취소 클릭 시 아무 작업도 안 함

                            // ✅ 서버에 취소 요청
                            console.log("🧾 취소 요청 row:", row);
                            const res = await fetch(
                              `/api/mypage/myorders/${row.id}/cancel`,
                              {
                                method: "POST",
                              }
                            );

                            if (res.ok) {
                              alert("주문이 취소되었습니다.");
                              // ✅ 상태 갱신 (재조회)
                              setLoading(true);
                              try {
                                const data = await fetchMyOrders({
                                  orderDate,
                                  status,
                                  q,
                                });
                                setRows(data);
                              } finally {
                                setLoading(false);
                              }
                            } else {
                              const data = await res.json().catch(() => ({}));
                              alert(
                                data.error
                                  ? `취소 실패: ${data.error}`
                                  : "취소 처리 중 오류가 발생했습니다."
                              );
                            }
                          }}
                          className="rounded-md border px-3 py-1 text-sm hover:bg-gray-50 text-gray-800"
                        >
                          취소
                        </button>
                      ) : (
                        row.memo ?? "-"
                      )}
                    </Td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t px-6 py-3 text-sm text-gray-600">
          총{" "}
          <span className="font-semibold text-gray-900">{filtered.length}</span>{" "}
          건
        </div>
      </div>
    </>
  );
}
