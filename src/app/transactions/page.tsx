"use client";

import { useMemo, useState } from "react";

/* ===== 타입/유틸 ===== */
type TxType = "입금" | "출금" | "이자" | "구매" | "보너스";
type TxStatus = "완료" | "대기" | "실패";

type Tx = {
  id: string;
  date: string; // ISO: 2025-08-20T12:30:00Z
  type: TxType;
  product?: string;
  memo: string;
  amount: number; // +면 증가, -면 감소
  balance: number; // 거래 후 잔액
  status: TxStatus;
};

const KRW = (n: number) =>
  (n < 0 ? "-" : "") + "₩" + Math.abs(n).toLocaleString("ko-KR");

/* 샘플 데이터 (API 붙기 전까지 사용) */
const SAMPLE: Tx[] = (() => {
  const base = new Date("2025-08-01T09:00:00Z").getTime();
  const rows: Tx[] = [];
  const types: TxType[] = ["입금", "출금", "이자", "구매", "보너스"];
  const products = ["펀딩 I", "펀딩 II", "펀딩 III", "스테이킹A", "스테이킹B"];

  let bal = 100_000_000;
  for (let i = 0; i < 42; i++) {
    const t = types[i % types.length];
    const dt = new Date(base + i * 3600 * 1000 * 8); // 8시간 간격
    let amt = 0;
    if (t === "입금") amt = 2_000_000;
    else if (t === "출금") amt = -1_500_000;
    else if (t === "이자") amt = 120_000;
    else if (t === "구매") amt = -3_000_000;
    else amt = 50_000;

    bal += amt;

    rows.push({
      id: "tx_" + (i + 1).toString().padStart(3, "0"),
      date: dt.toISOString(),
      type: t,
      product:
        t === "구매" || t === "이자"
          ? products[i % products.length]
          : undefined,
      memo:
        t === "입금"
          ? "계좌이체 입금"
          : t === "출금"
          ? "출금 요청 처리"
          : t === "이자"
          ? "일일 이자 적립"
          : t === "구매"
          ? "상품 매수"
          : "추천 보너스",
      amount: amt,
      balance: bal,
      status: i % 11 === 0 ? "대기" : i % 17 === 0 ? "실패" : "완료",
    });
  }
  // 최신순 정렬
  rows.sort((a, b) => +new Date(b.date) - +new Date(a.date));
  return rows;
})();

/* ===== 메인 컴포넌트 ===== */
export default function HistoryPage() {
  // 필터 상태
  const [dateFrom, setDateFrom] = useState<string>("");
  const [dateTo, setDateTo] = useState<string>("");
  const [type, setType] = useState<"" | TxType>("");
  const [status, setStatus] = useState<"" | TxStatus>("");
  const [keyword, setKeyword] = useState("");

  // 페이지네이션
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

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
        const hay =
          (row.product ?? "") + " " + row.memo + " " + row.id + " " + row.type;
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

  // 번호(최신순): 전체 개수 - (start + idx)
  const rowNo = (idx: number) => total - (start + idx);

  const clearFilters = () => {
    setDateFrom("");
    setDateTo("");
    setType("");
    setStatus("");
    setKeyword("");
    setPage(1);
  };

  const exportCSV = () => {
    const header = [
      "No",
      "거래일시",
      "분류",
      "상품",
      "내용",
      "금액",
      "거래후 잔액",
      "상태",
      "TX_ID",
    ];
    const rows = filtered.map((r, i) => [
      (total - i).toString(),
      new Date(r.date).toLocaleString("ko-KR"),
      r.type,
      r.product ?? "",
      r.memo,
      r.amount.toString(),
      r.balance.toString(),
      r.status,
      r.id,
    ]);

    const csv =
      "\uFEFF" +
      [header, ...rows].map((row) => row.map(escapeCSV).join(",")).join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "거래내역.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="mx-auto max-w-7xl px-4 md:px-6 py-10">
      {/* 상단 도구바 */}
      <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        {/* 왼쪽: 필터(기간/분류/상태) */}
        <div className="flex flex-wrap items-end gap-2">
          {/* 기간 */}
          <div className="flex items-center gap-2">
            <div>
              <div className="text-xs text-gray-500 mb-1">시작일</div>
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
              <div className="text-xs text-gray-500 mb-1">종료일</div>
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
            <div className="text-xs text-gray-500 mb-1">분류</div>
            <select
              value={type}
              onChange={(e) => {
                setType(e.target.value as any);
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
            <div className="text-xs text-gray-500 mb-1">상태</div>
            <select
              value={status}
              onChange={(e) => {
                setStatus(e.target.value as any);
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

        {/* 오른쪽: 검색/CSV */}
        <div className="flex items-end gap-2">
          <div>
            <div className="text-xs text-gray-500 mb-1">검색</div>
            <div className="flex h-10 items-center gap-2">
              <input
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && setPage(1)}
                placeholder="검색어를 입력하세요 (상품/내용/ID)"
                className="w-64 rounded-lg border px-3 text-sm"
              />
              <button
                onClick={() => setPage(1)}
                className="h-10 rounded-lg bg-gray-900 px-4 text-sm font-semibold text-white hover:bg-black"
              >
                검색
              </button>
            </div>
          </div>

          <button
            onClick={exportCSV}
            className="h-10 rounded-lg bg-gray-900 px-4 text-sm font-semibold text-white hover:bg-black"
          >
            CSV 내보내기
          </button>
        </div>
      </div>

      {/* 테이블 */}
      <div className="overflow-x-auto rounded-2xl border bg-white">
        <table className="min-w-[900px] w-full text-sm">
          <thead className="bg-gray-50">
            <tr className="text-gray-600">
              <Th>No</Th>
              <Th>거래일시</Th>
              <Th>분류</Th>
              <Th>상품</Th>
              <Th>내용</Th>
              <Th className="text-right">금액</Th>
              <Th className="text-right">거래 후 잔액</Th>
              <Th>상태</Th>
            </tr>
          </thead>
          <tbody>
            {pageItems.length === 0 ? (
              <tr>
                <td colSpan={8} className="py-12 text-center text-gray-500">
                  표시할 거래내역이 없습니다.
                </td>
              </tr>
            ) : (
              pageItems.map((r, idx) => (
                <tr key={r.id} className="border-t last:border-b">
                  <Td>{rowNo(idx)}</Td>
                  <Td>{new Date(r.date).toLocaleString("ko-KR")}</Td>
                  <Td>{r.type}</Td>
                  <Td>{r.product ?? "-"}</Td>
                  <Td className="max-w-[320px] truncate" title={r.memo}>
                    {r.memo}
                  </Td>
                  <Td className="text-right font-semibold">
                    <span
                      className={
                        r.amount > 0
                          ? "text-emerald-600"
                          : r.amount < 0
                          ? "text-rose-600"
                          : ""
                      }
                    >
                      {KRW(r.amount)}
                    </span>
                  </Td>
                  <Td className="text-right">{KRW(r.balance)}</Td>
                  <Td>
                    <StatusBadge status={r.status} />
                  </Td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* 하단 바: 페이지네이션 + 페이지 크기 */}
      <div className="mt-4 flex flex-col items-center justify-between gap-3 sm:flex-row">
        {/* 페이지 크기 */}
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span>표시 행:</span>
          <select
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setPage(1);
            }}
            className="h-9 rounded-lg border px-2"
          >
            {[10, 20, 50].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
          <span className="ml-2 text-gray-400">
            총 {total.toLocaleString()}건
          </span>
        </div>

        {/* 페이지네이션 ( << < 1 2 > >> ) */}
        <div className="flex items-center gap-1">
          <PageBtn onClick={() => setPage(1)} disabled={currentPage === 1}>
            {"<<"}
          </PageBtn>
          <PageBtn
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
          >
            {"<"}
          </PageBtn>

          {/* 중앙 번호 5개 정도만 노출 */}
          {rangeAround(currentPage, totalPages, 5).map((p) => (
            <PageBtn
              key={p}
              onClick={() => setPage(p)}
              active={p === currentPage}
            >
              {p}
            </PageBtn>
          ))}

          <PageBtn
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
          >
            {">"}
          </PageBtn>
          <PageBtn
            onClick={() => setPage(totalPages)}
            disabled={currentPage === totalPages}
          >
            {">>"}
          </PageBtn>
        </div>
      </div>
    </main>
  );
}

/* ===== 프리미티브 ===== */
function Th({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <th className={`px-4 py-3 text-left text-xs font-semibold ${className}`}>
      {children}
    </th>
  );
}
function Td({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <td className={`px-4 py-3 align-middle ${className}`}>{children}</td>;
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
function PageBtn({
  onClick,
  children,
  disabled,
  active,
}: {
  onClick: () => void;
  children: React.ReactNode;
  disabled?: boolean;
  active?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`h-9 min-w-9 rounded-lg px-3 text-sm ${
        active
          ? "bg-gray-900 text-white"
          : "border bg-white text-gray-700 hover:bg-gray-50"
      } disabled:opacity-40 disabled:cursor-not-allowed`}
    >
      {children}
    </button>
  );
}

/* ===== helpers ===== */
function escapeCSV(v: string) {
  if (/[",\n]/.test(v)) return `"${v.replace(/"/g, '""')}"`;
  return v;
}
function rangeAround(cur: number, last: number, maxCount = 5) {
  const half = Math.floor(maxCount / 2);
  let start = Math.max(1, cur - half);
  let end = Math.min(last, start + maxCount - 1);
  start = Math.max(1, Math.min(start, end - maxCount + 1));
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}
