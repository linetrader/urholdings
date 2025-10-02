"use client";

import { useEffect, useMemo, useState } from "react";
import { STATUS_ALL, type MyOrder } from "./types";
import { formatDateTime, formatKRW } from "./utils";
import { fetchMyOrders } from "./api";
import { Th } from "./ui/Th";
import { Td } from "./ui/Td";
import { StatusBadge } from "./ui/StatusBadge";

type OrderStatusKo = (typeof STATUS_ALL)[number];

export default function MyOrdersPage() {
  // 필터 상태
  const [start, setStart] = useState<string>("");
  const [end, setEnd] = useState<string>("");
  const [status, setStatus] = useState<"전체" | OrderStatusKo>("전체");
  const [q, setQ] = useState<string>("");

  // 데이터 상태
  const [rows, setRows] = useState<MyOrder[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // 조회
  useEffect(() => {
    let ignore = false;
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchMyOrders({ start, end, status, q });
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
  }, [start, end, status, q]);

  const reset = () => {
    setStart("");
    setEnd("");
    setStatus("전체");
    setQ("");
  };

  // 클라이언트 추가 필터(안전망)
  const filtered = useMemo(() => {
    return rows; // fetchMyOrders에서 이미 필터링됨
  }, [rows]);

  return (
    <>
      <h1 className="text-2xl font-extrabold">주문한 상품</h1>

      {/* 필터 바 */}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-600">시작일</label>
          <input
            type="datetime-local"
            value={start}
            onChange={(e) => setStart(e.target.value)}
            className="rounded-lg border px-3 py-2 text-sm"
          />
        </div>
        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-600">종료일</label>
          <input
            type="datetime-local"
            value={end}
            onChange={(e) => setEnd(e.target.value)}
            className="rounded-lg border px-3 py-2 text-sm"
          />
        </div>

        <select
          value={status}
          onChange={(e) =>
            setStatus(
              (STATUS_ALL as readonly string[]).includes(e.target.value)
                ? (e.target.value as OrderStatusKo)
                : "전체"
            )
          }
          className="rounded-lg border px-3 py-2 text-sm"
        >
          <option value="전체">전체</option>
          {STATUS_ALL.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <button onClick={reset} className="rounded-lg border px-3 py-2 text-sm">
          초기화
        </button>

        <div className="ml-auto flex items-center gap-2">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="검색어 (상품/비고/ID)"
            className="w-80 rounded-lg border px-3 py-2 text-sm"
          />
          <button
            className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white"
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
                    <Td className="text-gray-700">{row.memo ?? "-"}</Td>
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
