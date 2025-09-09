"use client";

import { useEffect, useMemo, useState } from "react";

/* ===================== 타입 ===================== */
export type DealStatus = "완료" | "진행중" | "취소";
export type DealType = "입금" | "출금";

export type ProductDeal = {
  id: string;
  datetime: string; // "YYYY-MM-DD HH:mm:ss" 또는 ISO
  type: DealType; // 분류
  product: string; // 상품명
  memo?: string; // 내용
  amount: number; // 금액(+, -)
  balance: number; // 거래 후 잔액
  status: DealStatus; // 상태
};

type ApiResponse = {
  items: ProductDeal[];
  total: number; // 서버 전체 건수(옵션)
};

/* ===================== 폴백 MOCK ===================== */
const FALLBACK: ProductDeal[] = [
  {
    id: "1",
    datetime: "2025-08-02 02:53:37",
    type: "출금",
    product: "펀딩Ⅰ",
    memo: "이자 출금요청",
    amount: -1_510_000,
    balance: 36_190_000,
    status: "완료",
  },
  {
    id: "2",
    datetime: "2025-08-02 02:00:20",
    type: "출금",
    product: "펀딩Ⅱ",
    memo: "이자 출금요청",
    amount: -1_500_000,
    balance: 37_700_000,
    status: "완료",
  },
  {
    id: "3",
    datetime: "2025-08-02 02:00:04",
    type: "출금",
    product: "펀딩Ⅲ",
    memo: "이자 출금요청",
    amount: -1_520_000,
    balance: 49_870_000,
    status: "진행중",
  },
  {
    id: "4",
    datetime: "2025-08-01 11:15:57",
    type: "출금",
    product: "펀딩Ⅰ",
    memo: "이자 출금요청",
    amount: -1_510_000,
    balance: 66_590_000,
    status: "완료",
  },
];

/* ===================== 유틸 ===================== */
const STATUS_ALL = ["완료", "진행중", "취소"] as const;
const TYPE_ALL = ["입금", "출금"] as const;

function isStatus(x: string): x is DealStatus {
  return (STATUS_ALL as readonly string[]).includes(x);
}
function isType(x: string): x is DealType {
  return (TYPE_ALL as readonly string[]).includes(x);
}

function formatKRW(n: number) {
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

function formatDateTime(s: string) {
  // "YYYY-MM-DD HH:mm:ss" -> "YYYY. MM. DD. 오전/오후 HH:MM:SS"
  const [date, time = "00:00:00"] = s.replace("T", " ").split(" ");
  const [Y, M, D] = date.split("-");
  const [rawH, mm, ss] = time.split(":").map(Number);
  const { ampm, h12 } = toAmPm(rawH);
  return `${Y}. ${M}. ${D}. ${ampm} ${pad(h12)}:${pad(mm)}:${pad(ss)}`;
}

/** datetime-local 의 종료일 끝까지 포함하도록 보정 */
function addEndOfDay(dtLocal: string) {
  // 이미 시간 포함이면 그대로 사용
  if (dtLocal.includes("T")) return dtLocal;
  return `${dtLocal}T23:59`;
}

function buildQuery(params: Record<string, string | undefined>) {
  const sp = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v != null && v !== "") sp.set(k, v);
  });
  return sp.toString();
}

/* ===================== 페이지 ===================== */
export default function MyProductsPage() {
  // 필터 상태
  const [start, setStart] = useState<string>(""); // yyyy-MM-ddTHH:mm
  const [end, setEnd] = useState<string>("");
  const [type, setType] = useState<"전체" | DealType>("전체");
  const [status, setStatus] = useState<"전체" | DealStatus>("전체");
  const [q, setQ] = useState<string>("");

  // 데이터 상태
  const [rows, setRows] = useState<ProductDeal[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // 서버에서 조회 (필터 변경 시 다시 요청)
  useEffect(() => {
    let ignore = false;
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const qs = buildQuery({
          start,
          end: end ? addEndOfDay(end) : "",
          type: type !== "전체" ? type : undefined,
          status: status !== "전체" ? status : undefined,
          q,
        });
        const res = await fetch(`/api/mypage/myproducts?${qs}`, {
          cache: "no-store",
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json: ApiResponse | ProductDeal[] = await res.json();

        const items = Array.isArray(json) ? json : json.items;
        if (!ignore) setRows(items);
      } catch (e) {
        // 실패 시 폴백
        if (!ignore) {
          setRows(FALLBACK);
          setError("데이터를 불러오지 못했습니다. 예시 데이터로 표시합니다.");
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    };
    fetchData();
    return () => {
      ignore = true;
    };
  }, [start, end, type, status, q]);

  const reset = () => {
    setStart("");
    setEnd("");
    setType("전체");
    setStatus("전체");
    setQ("");
  };

  const filtered = useMemo(() => {
    // 서버 필터가 적용되어 온다는 가정이지만,
    // 폴백/임시 서버에서는 클라이언트에서도 한 번 더 필터링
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

      {/* 필터 바 (메인 거래내역 스타일 유지) */}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        {/* 시작일 */}
        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-600">시작일</label>
          <input
            type="datetime-local"
            value={start}
            onChange={(e) => setStart(e.target.value)}
            className="rounded-lg border px-3 py-2 text-sm"
          />
        </div>

        {/* 종료일 */}
        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-600">종료일</label>
          <input
            type="datetime-local"
            value={end}
            onChange={(e) => setEnd(e.target.value)}
            className="rounded-lg border px-3 py-2 text-sm"
          />
        </div>

        {/* 분류 */}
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

        {/* 상태 */}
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

        {/* 검색창 */}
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

        {/* 푸터 */}
        <div className="px-6 py-3 text-sm text-gray-600 border-t">
          총{" "}
          <span className="font-semibold text-gray-900">{filtered.length}</span>
          건
        </div>
      </div>
    </>
  );
}

/* ===================== UI Helpers ===================== */
function Th({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <th className={`px-6 py-3 ${className}`}>{children}</th>;
}
function Td({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <td className={`px-6 py-4 ${className}`}>{children}</td>;
}

function StatusBadge({ status }: { status: DealStatus }) {
  const map: Record<DealStatus, string> = {
    완료: "bg-green-50 text-green-700 border-green-200",
    진행중: "bg-blue-50 text-blue-700 border-blue-200",
    취소: "bg-gray-50 text-gray-600 border-gray-200",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold ${map[status]}`}
    >
      {status}
    </span>
  );
}
function TypeBadge({ type }: { type: DealType }) {
  const map: Record<DealType, string> = {
    입금: "bg-emerald-50 text-emerald-700 border-emerald-200",
    출금: "bg-indigo-50 text-indigo-700 border-indigo-200",
  };
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-semibold ${map[type]}`}
    >
      {type}
    </span>
  );
}
