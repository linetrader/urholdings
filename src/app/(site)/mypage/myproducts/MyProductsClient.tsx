"use client";

import { useEffect, useMemo, useState } from "react";
import type { ProductDeal } from "./types";
import { formatDateTime, formatKRW } from "./utils";
import { Th, Td } from "./ui";

/* ---------- 타입가드 ---------- */
const isObj = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null;

const asStr = (v: unknown): string | undefined =>
  typeof v === "string" ? v : undefined;

const asNum = (v: unknown): number | undefined =>
  typeof v === "number"
    ? v
    : typeof v === "string" && Number.isFinite(+v)
    ? +v
    : undefined;

const firstItemName = (v: unknown): string | undefined => {
  if (!Array.isArray(v) || v.length === 0 || !isObj(v[0])) return undefined;
  const name = (v[0] as Record<string, unknown>)["productNameSnapshot"];
  return asStr(name);
};

const firstDocUrl = (v: unknown): string | undefined => {
  if (!Array.isArray(v) || v.length === 0 || !isObj(v[0])) return undefined;
  const url = (v[0] as Record<string, unknown>)["fileUrl"];
  return asStr(url);
};

const isProductDeal = (v: unknown): v is ProductDeal =>
  isObj(v) &&
  typeof v.id === "string" &&
  typeof v.datetime === "string" &&
  typeof v.product === "string" &&
  typeof v.amount === "number" &&
  typeof v.documentUrl === "string";

const isProductDealArray = (v: unknown): v is ProductDeal[] =>
  Array.isArray(v) && v.every(isProductDeal);

/** 서버에서 데이터 받아오기 + ProductDeal 형태로 매핑 */
async function fetchMyProducts(args: {
  orderDate: string;
  q: string;
}): Promise<ProductDeal[]> {
  const p = new URLSearchParams();
  if (args.orderDate) p.set("orderDate", args.orderDate);
  if (args.q) p.set("q", args.q);

  const res = await fetch(`/api/mypage/myproducts?${p.toString()}`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("fetch failed");

  const data: unknown = await res.json();

  // 이미 ProductDeal[]
  if (isProductDealArray(data)) return data;

  // 안전 매핑
  const arr: unknown[] = Array.isArray(data) ? data : [];
  return arr.map<ProductDeal>((r) => {
    const o = isObj(r) ? r : {};

    const id = asStr(o.id) ?? asStr(o.orderId) ?? "";

    const datetime =
      asStr(o.datetime) ??
      asStr(o.approvedAt) ??
      asStr(o.createdAt) ??
      new Date().toISOString();

    const product = asStr(o.product) ?? firstItemName(o.items) ?? "(상품 없음)";

    // 금액: totalCents > total > amount
    const totalCents = asNum(o.totalCents);
    const total = asNum(o.total);
    const amountRaw = asNum(o.amount);
    const amount =
      totalCents !== undefined
        ? totalCents / 100
        : total !== undefined
        ? total
        : amountRaw ?? 0;

    const documentUrl = asStr(o.documentUrl) ?? firstDocUrl(o.documents) ?? "#";

    return { id, datetime, product, amount, documentUrl };
  });
}

export default function MyProductsClient() {
  const [orderDate, setOrderDate] = useState<string>("");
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
        const data = await fetchMyProducts({ orderDate, q });
        if (!ignore) {
          setRows(data); // 빈 배열이면 빈 상태 렌더
          if (data.length === 0) setError(null);
        }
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
  }, [orderDate, q]);

  const reset = () => {
    setOrderDate("");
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
          <table className="min-w-[500px] w-full">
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
                      <div className="text-sm text-gray-700 whitespace-pre-line">
                        {formatDateTime(row.datetime)}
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
