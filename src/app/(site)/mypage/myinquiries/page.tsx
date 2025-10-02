// file: src/app/mypage/myinquiries/page.tsx
"use client";

import {
  useEffect,
  useMemo,
  useState,
  type ChangeEvent,
  type ReactNode,
} from "react";

/* ====== 타입 ====== */
type InquiryType = "상품 문의" | "회원 문의" | "출금 문의" | "기타 문의";
type InquiryStatus = "접수" | "처리중" | "완료" | "보류";

type Inquiry = {
  id: string;
  createdAt: string; // ISO
  type: InquiryType;
  title: string;
  content: string;
  status: InquiryStatus;
  answeredAt?: string;
  answer?: string;
};

type MyListRes = { ok: true; items: Inquiry[] } | { ok: false; error: string };

/* ====== 유틸 ====== */
const TYPES = ["상품 문의", "회원 문의", "출금 문의", "기타 문의"] as const;
const STATI = ["접수", "처리중", "완료", "보류"] as const;

function isType(x: string): x is InquiryType {
  return (TYPES as readonly string[]).includes(x);
}
function isStatus(x: string): x is InquiryStatus {
  return (STATI as readonly string[]).includes(x);
}
const pad = (n: number) => n.toString().padStart(2, "0");
function toAmPm(h24: number) {
  const ampm = h24 >= 12 ? "오후" : "오전";
  const h12 = ((h24 + 11) % 12) + 1;
  return { ampm, h12 };
}
function fmtDateTime(iso: string) {
  const d = new Date(iso);
  const Y = d.getFullYear();
  const M = pad(d.getMonth() + 1);
  const D = pad(d.getDate());
  const hh = d.getHours(),
    mm = d.getMinutes(),
    ss = d.getSeconds();
  const { ampm, h12 } = toAmPm(hh);
  return `${Y}. ${M}. ${D}. ${ampm} ${pad(h12)}:${pad(mm)}:${pad(ss)}`;
}
function addEndOfDay(dtLocal: string) {
  if (dtLocal.includes("T")) return dtLocal;
  return `${dtLocal}T23:59`;
}

/* ====== 페이지 ====== */
export default function MyInquiriesPage() {
  const [items, setItems] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(false);

  // 필터
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [ftype, setFtype] = useState<"전체" | InquiryType>("전체");
  const [fstatus, setFstatus] = useState<"전체" | InquiryStatus>("전체");
  const [q, setQ] = useState("");

  // 상세 펼침
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const r = await fetch("/api/mypage/myinquiries", {
          cache: "no-store",
          credentials: "include",
        });
        if (!r.ok) throw new Error("목록 조회 실패");
        const d: MyListRes = await r.json();
        if (d.ok) setItems(d.items);
      } catch {
        /* silent */
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const filtered = useMemo(() => {
    return items.filter((row) => {
      const dt = row.createdAt; // ISO
      if (start && dt < start) return false;
      if (end && dt > addEndOfDay(end)) return false;
      if (ftype !== "전체" && row.type !== ftype) return false;
      if (fstatus !== "전체" && row.status !== fstatus) return false;
      const hay = `${row.title} ${row.content ?? ""} ${row.id}`.toLowerCase();
      if (q && !hay.includes(q.toLowerCase())) return false;
      return true;
    });
  }, [items, start, end, ftype, fstatus, q]);

  const reset = () => {
    setStart("");
    setEnd("");
    setFtype("전체");
    setFstatus("전체");
    setQ("");
  };

  return (
    <>
      <h1 className="text-2xl font-extrabold">내가 작성한 문의</h1>

      {/* 필터 바 */}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-600">시작일</label>
          <input
            type="datetime-local"
            value={start}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              setStart(e.target.value)
            }
            className="rounded-lg border px-3 py-2 text-sm"
          />
        </div>
        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-600">종료일</label>
          <input
            type="datetime-local"
            value={end}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              setEnd(e.target.value)
            }
            className="rounded-lg border px-3 py-2 text-sm"
          />
        </div>

        <select
          value={ftype}
          onChange={(e: ChangeEvent<HTMLSelectElement>) =>
            setFtype(isType(e.target.value) ? e.target.value : "전체")
          }
          className="rounded-lg border px-3 py-2 text-sm"
        >
          <option value="전체">전체 유형</option>
          {TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>

        <select
          value={fstatus}
          onChange={(e: ChangeEvent<HTMLSelectElement>) =>
            setFstatus(isStatus(e.target.value) ? e.target.value : "전체")
          }
          className="rounded-lg border px-3 py-2 text-sm"
        >
          <option value="전체">전체 상태</option>
          {STATI.map((s) => (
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
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              setQ(e.target.value)
            }
            placeholder="검색(제목/내용/ID)"
            className="w-72 rounded-lg border px-3 py-2 text-sm"
          />
          <button className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white">
            검색
          </button>
        </div>
      </div>

      {/* 리스트 카드 */}
      <div className="mt-4 overflow-hidden rounded-2xl border bg-white shadow-sm">
        <div className="w-full overflow-x-auto">
          <table className="min-w-[960px] w-full">
            <thead>
              <tr className="text-left text-sm text-gray-600 border-b bg-gray-50">
                <Th>접수일시</Th>
                <Th>유형</Th>
                <Th>제목</Th>
                <Th>상태</Th>
                <Th>처리일시</Th>
                <Th className="text-center">보기</Th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-12 text-center text-gray-500"
                  >
                    불러오는 중
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-12 text-center text-gray-500"
                  >
                    문의가 없습니다.
                  </td>
                </tr>
              ) : (
                filtered.map((row) => {
                  const open = openId === row.id;
                  return (
                    <FragmentRow
                      key={row.id}
                      open={open}
                      onToggle={() => setOpenId(open ? null : row.id)}
                      row={row}
                    />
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

/* ====== 행/상세 컴포넌트 ====== */
function FragmentRow({
  row,
  open,
  onToggle,
}: {
  row: Inquiry;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <>
      <tr className="border-b last:border-0 text-sm">
        <Td>{fmtDateTime(row.createdAt)}</Td>
        <Td>
          <TypeBadge type={row.type} />
        </Td>
        <Td className="font-medium text-gray-900">{row.title}</Td>
        <Td>
          <StatusBadge status={row.status} />
        </Td>
        <Td>{row.answeredAt ? fmtDateTime(row.answeredAt) : "-"}</Td>
        <Td className="text-center">
          <SmallBtn onClick={onToggle}>{open ? "닫기" : "보기"}</SmallBtn>
        </Td>
      </tr>

      {open && (
        <tr className="bg-gray-50/60 border-b last:border-0">
          <td colSpan={6} className="px-6 py-5">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <h3 className="mb-2 text-sm font-semibold text-gray-700">
                  문의 내용
                </h3>
                <div className="rounded-lg border bg-white p-3 text-sm text-gray-800 whitespace-pre-wrap">
                  {row.content}
                </div>
              </div>
              <div>
                <h3 className="mb-2 text-sm font-semibold text-gray-700">
                  답변
                </h3>
                <div className="rounded-lg border bg-white p-3 text-sm text-gray-800 whitespace-pre-wrap">
                  {row.answer ? row.answer : "답변 준비중입니다."}
                </div>
              </div>
            </div>
          </td>
        </tr>
      )}
    </>
  );
}

/* ====== UI Helpers ====== */
function Th({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <th className={`px-6 py-3 ${className}`}>{children}</th>;
}
function Td({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <td className={`px-6 py-4 align-top ${className}`}>{children}</td>;
}
function SmallBtn({
  children,
  onClick,
}: {
  children: ReactNode;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-lg border px-3 py-1.5 text-sm font-semibold hover:bg-gray-50"
    >
      {children}
    </button>
  );
}
function StatusBadge({ status }: { status: InquiryStatus }) {
  const map: Record<InquiryStatus, string> = {
    접수: "bg-indigo-50 text-indigo-700 border-indigo-200",
    처리중: "bg-amber-50 text-amber-700 border-amber-200",
    완료: "bg-emerald-50 text-emerald-700 border-emerald-200",
    보류: "bg-gray-50 text-gray-600 border-gray-200",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold ${map[status]}`}
    >
      {status}
    </span>
  );
}
function TypeBadge({ type }: { type: InquiryType }) {
  return (
    <span className="inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-semibold bg-blue-50 text-blue-700 border-blue-200">
      {type}
    </span>
  );
}
