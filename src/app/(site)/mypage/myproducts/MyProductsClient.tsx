"use client";

import { useEffect, useMemo, useState } from "react";
import type { DealType, ProductDeal } from "./types";
import { FALLBACK } from "./mock";
import { formatDateTime, formatKRW } from "./utils";
import { Th, Td, StatusBadge, TypeBadge } from "./ui";

type FilterStatus = "전체" | DealType;

/** 서버에서 데이터 받아오기 + ProductDeal 형태로 매핑 */
async function fetchMyProducts(args: {
  orderDate: string;
  type: string;
  q: string;
}): Promise<ProductDeal[]> {
  const p = new URLSearchParams();
  if (args.orderDate) p.set("orderDate", args.orderDate);
  if (args.q) p.set("q", args.q);
  if (args.type && args.type !== "전체") p.set("type", args.type);

  const res = await fetch(`/api/mypage/myproducts?${p.toString()}`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("fetch failed");

  const data = await res.json();

  // 이미 ProductDeal 형태이면 그대로 반환
  if (Array.isArray(data) && data.length > 0 && "datetime" in data[0]) {
    return data as ProductDeal[];
  }

  // 서버가 다른 필드(approvedAt/total/totalCents/documentUrl 등)를 내려줄 수 있으니 안전하게 매핑
  return (Array.isArray(data) ? data : []).map((r: any): ProductDeal => {
    const id = String(r.id ?? r.orderId ?? "");
    const datetime =
      r.datetime ?? r.approvedAt ?? r.createdAt ?? new Date().toISOString();
    // 금액 필드 탐색(total, totalCents, amount)
    let rawAmount = r.amount ?? r.total ?? r.totalCents ?? 0;
    if (typeof rawAmount === "string") rawAmount = Number(rawAmount) || 0;
    // heuristic: 일부 API는 센트(또는 100배)로 내려줄 수 있으니 너무 커보이면 /100 처리
    const amount =
      typeof rawAmount === "number" && rawAmount > 1_000_000_000
        ? rawAmount / 100
        : rawAmount;
    const product =
      r.product ??
      r.productName ??
      r.items?.[0]?.productNameSnapshot ??
      "(상품 없음)";
    const type = (
      r.type === "출금" || r.type === "입금" ? r.type : "입금"
    ) as DealType;
    const balance = r.balance ?? 0;
    const status = (r.status ?? "완료") as ProductDeal["status"];

    return {
      id,
      datetime,
      type,
      product,
      amount,
      balance,
      status,
    };
  });
}

export default function MyProductsClient() {
  const [orderDate, setOrderDate] = useState<string>("");
  const [type, setType] = useState<FilterStatus>("전체");
  const [q, setQ] = useState<string>("");

  const [rows, setRows] = useState<ProductDeal[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // 데이터 조회
  useEffect(() => {
    let ignore = false;
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchMyProducts({ orderDate, type, q });
        if (!ignore) setRows(data);
      } catch (e) {
        if (!ignore) {
          setRows(FALLBACK);
          setError("실제 API 호출에 실패하여 로컬 샘플을 사용합니다.");
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    })();
    return () => {
      ignore = true;
    };
  }, [orderDate, type, q]);

  const reset = () => {
    setOrderDate("");
    setType("전체");
    setQ("");
  };

  const filtered = useMemo(() => rows, [rows]);

  return (
    <>
      <h1 className="text-2xl font-extrabold">가입한 상품</h1>

      {/* 필터 바 */}
      <div className="mt-6 flex flex-wrap items-center gap-3 lg:flex-nowrap">
        <div className="flex items-center gap-2 basis-1/2 sm:basis-auto">
          <label className="text-sm text-gray-600 whitespace-nowrap">
            가입일
          </label>
          <input
            type="date"
            value={orderDate}
            onChange={(e) => setOrderDate(e.target.value)}
            className="h-10 md:h-11 w-full sm:w-44 md:w-56 rounded-lg border px-3 text-sm"
          />
        </div>

        <div className="flex items-center gap-2 basis-1/3 sm:basis-auto">
          <button
            onClick={reset}
            className="h-10 md:h-11 rounded-lg border px-4 text-sm"
          >
            초기화
          </button>
        </div>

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
                <Th>가입일시</Th>
                <Th>상품</Th>
                <Th className="text-right">총액</Th>
                <Th className="text-center">계약서 다운로드</Th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan={4}
                    className="px-6 py-12 text-center text-gray-500"
                  >
                    불러오는 중…
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="px-6 py-12 text-center text-gray-500"
                  >
                    {error ?? "조건에 맞는 내역이 없습니다."}
                  </td>
                </tr>
              ) : (
                filtered.map((row) => (
                  <tr key={row.id} className="border-b text-sm last:border-0">
                    <Td>
                      <div className="text-sm text-gray-700">
                        {formatDateTime(row.datetime)}
                      </div>
                      <div className="text-xs text-gray-400 mt-1">
                        <TypeBadge type={row.type} />
                      </div>
                    </Td>

                    <Td className="font-medium text-gray-900">{row.product}</Td>

                    <Td className="text-right tabular-nums">
                      {formatKRW(row.amount)}
                    </Td>

                    <Td className="text-center">
                      <a
                        href={`/api/mypage/contracts/download?orderId=${encodeURIComponent(
                          row.id
                        )}`}
                        className="inline-flex items-center rounded-md border border-blue-300 px-3 py-1.5 text-sm text-blue-600 hover:bg-blue-50"
                      >
                        다운로드
                      </a>
                    </Td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t px-6 py-3 text-sm text-gray-600 flex items-center justify-between">
          <div>
            총{" "}
            <span className="font-semibold text-gray-900">
              {filtered.length}
            </span>{" "}
            건
          </div>
          <div className="text-sm text-gray-500">페이지 네비 (추후)</div>
        </div>
      </div>
    </>
  );
}
