"use client";

import { useMemo, useState } from "react";
import type { DealStatus, DealType, ProductDeal } from "./types";
import { FALLBACK } from "./mock";
import {
  isStatus,
  isType,
  addEndOfDay,
  formatDateTime,
  formatKRW,
} from "./utils";
import { Th, Td, StatusBadge, TypeBadge } from "./ui";

export default function MyProductsClient() {
  // 필터 상태
  const [start, setStart] = useState<string>(""); // yyyy-MM-ddTHH:mm
  const [end, setEnd] = useState<string>("");
  const [type, setType] = useState<"전체" | DealType>("전체");
  const [status, setStatus] = useState<"전체" | DealStatus>("전체");
  const [q, setQ] = useState<string>("");

  // 데이터 상태(백엔드 호출 막음 → FALLBACK만 사용)
  const [rows] = useState<ProductDeal[]>(FALLBACK);
  const [loading] = useState<boolean>(false);
  const [error] = useState<string | null>(null);

  const reset = () => {
    setStart("");
    setEnd("");
    setType("전체");
    setStatus("전체");
    setQ("");
  };

  const filtered = useMemo(() => {
    return rows.filter((row) => {
      if (type !== "전체" && row.type !== type) return false;
      if (status !== "전체" && row.status !== status) return false;
      const hay = `${row.product} ${row.memo ?? ""} ${row.id}`.toLowerCase();
      if (q && !hay.includes(q.toLowerCase())) return false;
      if (start && row.datetime.replace(" ", "T") < start) return false;
      if (end && row.datetime.replace(" ", "T") > addEndOfDay(end))
        return false;
      return true;
    });
  }, [rows, start, end, type, status, q]);

  return (
    <>
      <h1 className="text-2xl font-extrabold">가입한 상품</h1>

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
          value={type}
          onChange={(e) =>
            setType(isType(e.target.value) ? e.target.value : "전체")
          }
          className="rounded-lg border px-3 py-2 text-sm"
        >
          <option value="전체">전체</option>
          <option value="입금">입금</option>
          <option value="출금">출금</option>
        </select>

        <select
          value={status}
          onChange={(e) =>
            setStatus(isStatus(e.target.value) ? e.target.value : "전체")
          }
          className="rounded-lg border px-3 py-2 text-sm"
        >
          <option value="전체">전체</option>
          <option value="완료">완료</option>
          <option value="진행중">진행중</option>
          <option value="취소">취소</option>
        </select>

        <button onClick={reset} className="rounded-lg border px-3 py-2 text-sm">
          초기화
        </button>

        <div className="ml-auto flex items-center gap-2">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="검색어를 입력하세요 (상품/내용/ID)"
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
              <tr className="text-left text-sm text-gray-600 border-b bg-gray-50">
                <Th>거래일시</Th>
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
                    {error ?? "조건에 맞는 내역이 없습니다."}
                  </td>
                </tr>
              ) : (
                filtered.map((row) => (
                  <tr key={row.id} className="border-b last:border-0 text-sm">
                    <Td>{formatDateTime(row.datetime)}</Td>
                    <Td>
                      <TypeBadge type={row.type} />
                    </Td>
                    <Td className="font-medium text-gray-900">{row.product}</Td>
                    <Td className="text-gray-700">{row.memo ?? "-"}</Td>
                    <Td
                      className={`text-right tabular-nums ${
                        row.amount < 0 ? "text-red-600" : "text-gray-900"
                      }`}
                    >
                      {formatKRW(row.amount)}
                    </Td>
                    <Td className="text-right tabular-nums">
                      {formatKRW(row.balance)}
                    </Td>
                    <Td className="text-center">
                      <StatusBadge status={row.status} />
                    </Td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-3 text-sm text-gray-600 border-t">
          총{" "}
          <span className="font-semibold text-gray-900">{filtered.length}</span>
          건
        </div>
      </div>
    </>
  );
}
