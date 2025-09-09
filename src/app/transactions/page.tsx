"use client";

import { useMemo, useState } from "react";

/* ===== 타입/유틸 ===== */
type TxType = "입금" | "출금" | "이자" | "구매" | "보너스";
type TxStatus = "완료" | "대기" | "실패";

type Tx = {
  id: string;
  date: string; // ISO
  type: TxType;
  product?: string;
  memo: string;
  amount: number; // +증가, -감소
  balance: number; // 거래 후 잔액
  status: TxStatus;
};

/* 컨트롤 공통 클래스 */
const ctrlBase = "h-10 rounded-xl text-sm";
const inputCls = `${ctrlBase} w-72 sm:w-72 w-full border px-3`;
const btnCls = `${ctrlBase} px-4 font-semibold text-white bg-gray-900 hover:bg-black`;

const KRW = (n: number) =>
  (n < 0 ? "-" : "") + "₩" + Math.abs(n).toLocaleString("ko-KR");

/* 날짜 포맷: 초까지 표시 */
function formatDateISOToKo(dateIso: string) {
  const d = new Date(dateIso);
  return d.toLocaleString("ko-KR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

/* 샘플 데이터 (전부 출금 + 이자 출금요청 + 펀딩II/펀딩I 번갈아) */
const SAMPLE: Tx[] = (() => {
  const base = new Date("2025-08-01T09:00:00Z").getTime();
  const rows: Tx[] = [];
  let bal = 100_000_000;

  for (let i = 0; i < 42; i++) {
    const minutesStep = 5 + (i % 11); // 5~15분
    const secondsStep = (i * 17) % 60; // 0~59초
    const dt = new Date(base + i * minutesStep * 60_000 + secondsStep * 1000);

    const amt = -1_500_000 - (i % 5) * 10_000; // 전부 출금(음수)
    bal += amt;

    rows.push({
      id: "tx_" + (i + 1).toString().padStart(3, "0"),
      date: dt.toISOString(),
      type: "출금",
      product: i % 2 === 0 ? "펀딩II" : "펀딩I",
      memo: "이자 출금요청",
      amount: amt,
      balance: bal,
      status: i % 11 === 0 ? "대기" : i % 17 === 0 ? "실패" : "완료",
    });
  }

  rows.sort((a, b) => +new Date(b.date) - +new Date(a.date));
  return rows;
})();

/* ===== 메인 ===== */
export default function HistoryPage() {
  // 필터
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [type, setType] = useState<"" | TxType>("");
  const [status, setStatus] = useState<"" | TxStatus>("");
  const [keyword, setKeyword] = useState("");

  // 페이지네이션
  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);

  const filtered = useMemo(() => {
    const kw = keyword.trim();
    return SAMPLE.filter((row) => {
      if (type && row.type !== type) return false;
      if (status && row.status !== status) return false;
      if (dateFrom && row.date < new Date(dateFrom + "T00:00:00").toISOString())
        return false;
      if (dateTo && row.date > new Date(dateTo + "T23:59:59").toISOString())
        return false;
      if (kw) {
        const hay = `${row.product ?? ""} ${row.memo} ${row.id} ${row.type}`;
        if (!hay.toLowerCase().includes(kw.toLowerCase())) return false;
      }
      return true;
    });
  }, [dateFrom, dateTo, type, status, keyword]);

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * pageSize;
  const pageItems = filtered.slice(start, start + pageSize);

  const clearFilters = () => {
    setDateFrom("");
    setDateTo("");
    setType("");
    setStatus("");
    setKeyword("");
    setPage(1);
  };

  return (
    <main className="mx-auto max-w-7xl px-4 md:px-6 py-10">
      {/* 상단 도구바 */}
      <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        {/* 왼쪽: 기간/분류/상태/초기화 */}
        <div className="flex flex-wrap items-end gap-2">
          {/* 기간 */}
          <div className="flex items-center gap-2">
            <div>
              <div className="mb-1 text-xs text-gray-500">시작일</div>
              <input
                type="date"
                value={dateFrom}
                onChange={(e) => {
                  setDateFrom(e.target.value);
                  setPage(1);
                }}
                className="h-10 rounded-lg border px-3 text-sm"
              />
            </div>
            <span className="mb-2 text-gray-400">~</span>
            <div>
              <div className="mb-1 text-xs text-gray-500">종료일</div>
              <input
                type="date"
                value={dateTo}
                onChange={(e) => {
                  setDateTo(e.target.value);
                  setPage(1);
                }}
                className="h-10 rounded-lg border px-3 text-sm"
              />
            </div>
          </div>

          {/* 분류 */}
          <div>
            <div className="mb-1 text-xs text-gray-500">분류</div>
            <select
              value={type}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
                setType(e.target.value as "" | TxType);
                setPage(1);
              }}
              className="h-10 rounded-lg border px-3 text-sm"
            >
              <option value="">전체</option>
              <option>입금</option>
              <option>출금</option>
              <option>이자</option>
              <option>구매</option>
              <option>보너스</option>
            </select>
          </div>

          {/* 상태 */}
          <div>
            <div className="mb-1 text-xs text-gray-500">상태</div>
            <select
              value={status}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
                setStatus(e.target.value as "" | TxStatus);
                setPage(1);
              }}
              className="h-10 rounded-lg border px-3 text-sm"
            >
              <option value="">전체</option>
              <option>완료</option>
              <option>대기</option>
              <option>실패</option>
            </select>
          </div>

          <button
            onClick={clearFilters}
            className="h-10 rounded-lg border px-4 text-sm text-gray-700 hover:bg-gray-50"
          >
            초기화
          </button>
        </div>

        {/* 오른쪽: 검색 */}
        <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-end">
          <div className="flex items-center gap-2">
            <input
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && setPage(1)}
              placeholder="검색어를 입력하세요 (상품/내용/ID)"
              aria-label="검색어 입력"
              className={inputCls}
            />
            <button onClick={() => setPage(1)} className={btnCls}>
              검색
            </button>
          </div>
        </div>
      </div>

      {/* 테이블 */}
      <div className="overflow-x-auto border border-blue-600/20 bg-white shadow-sm">
        <table className="min-w-[900px] w-full text-sm">
          {/* 헤더: #4f86ff + 가운데 정렬 */}
          <thead style={{ backgroundColor: "#4f86ff" }} className="text-white">
            <tr className="text-center">
              <Th dense>거래일시</Th>
              <Th>분류</Th>
              <Th>상품</Th>
              <Th>내용</Th>
              <Th>금액</Th>
              <Th>거래 후 잔액</Th>
              <Th dense>상태</Th>
            </tr>
          </thead>

          <tbody className="[&>tr]:border-b [&>tr]:border-gray-100">
            {pageItems.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-12 text-center text-gray-500">
                  표시할 거래내역이 없습니다.
                </td>
              </tr>
            ) : (
              pageItems.map((r) => (
                <tr
                  key={r.id}
                  className="hover:bg-blue-50/40 transition-colors"
                >
                  {/* 거래일시: 상태와 동일 패딩 */}
                  <Td dense className="whitespace-nowrap">
                    {formatDateISOToKo(r.date)}
                  </Td>

                  {/* 분류(고정: 출금) */}
                  <Td>
                    <span className="inline-flex items-center bg-blue-50 px-2 py-0.5 text-[11px] font-medium text-blue-700 ring-1 ring-blue-200">
                      출금
                    </span>
                  </Td>

                  <Td>{r.product ?? "-"}</Td>

                  <Td className="max-w-[360px]">
                    <span className="block truncate" title={r.memo}>
                      {r.memo}
                    </span>
                  </Td>

                  <Td className="font-semibold">
                    <span
                      className={
                        r.amount < 0
                          ? "text-rose-600"
                          : r.amount > 0
                          ? "text-emerald-600"
                          : ""
                      }
                    >
                      {KRW(r.amount)}
                    </span>
                  </Td>

                  <Td>{KRW(r.balance)}</Td>

                  {/* 상태: 거래일시와 동일 패딩 */}
                  <Td dense>
                    <StatusBadge status={r.status} />
                  </Td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* 하단 요약/페이지 안내줄 */}
        <div className="flex items-center justify-between bg-blue-50/40 px-4 py-3 text-xs text-gray-600">
          <div>총 {total.toLocaleString()}건</div>
        </div>
      </div>
    </main>
  );
}

/* ===== 프리미티브 ===== */
function Th({
  children,
  className = "",
  dense,
}: {
  children: React.ReactNode;
  className?: string;
  dense?: boolean;
}) {
  // dense면 px-3 py-2, 아니면 기존 px-5 py-3.5
  return (
    <th
      className={`${
        dense ? "px-3 py-2" : "px-5 py-3.5"
      } text-center text-xs font-semibold ${className}`}
    >
      {children}
    </th>
  );
}

function Td({
  children,
  className = "",
  dense,
}: {
  children: React.ReactNode;
  className?: string;
  dense?: boolean;
}) {
  return (
    <td
      className={`${
        dense ? "px-3 py-2" : "px-5 py-3.5"
      } align-middle text-center ${className}`}
    >
      {children}
    </td>
  );
}

function StatusBadge({ status }: { status: TxStatus }) {
  const map =
    status === "완료"
      ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
      : status === "대기"
      ? "bg-amber-50 text-amber-700 ring-1 ring-amber-200"
      : "bg-rose-50 text-rose-700 ring-1 ring-rose-200";
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-1 text-xs ${map}`}
    >
      {status}
    </span>
  );
}
