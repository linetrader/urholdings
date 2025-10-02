// src/app/admin/components/Users/WithdrawalRequestList.tsx
"use client";

import { useMemo, useState, type ChangeEvent, type MouseEvent } from "react";

/* ========== Types ========== */
type WithdrawalStatus = "requested" | "approved" | "paid" | "rejected";

type Withdrawal = {
  id: string;
  userId: string;
  name: string;
  email: string;
  phone?: string;
  bankName?: string;
  accountNumber?: string;
  amount: number; // 요청금액(원)
  fee: number; // 수수료(원)
  requestedAt: string; // ISO
  processedAt?: string; // ISO
  status: WithdrawalStatus;
  memo?: string;
};

/* ========== Utils ========== */
const STATUS_LABEL: Record<WithdrawalStatus, string> = {
  requested: "요청",
  approved: "승인",
  paid: "지급완료",
  rejected: "거절",
};
const cls = (...xs: Array<string | false | null | undefined>) =>
  xs
    .filter((v): v is string => typeof v === "string" && v.length > 0)
    .join(" ");
const krw = (n: number) => `₩${n.toLocaleString("ko-KR")}`;
const maskAcct = (a?: string) => (a ? a.replace(/\d(?=\d{4})/g, "•") : "-");
const fmtDT = (iso: string) => {
  const d = new Date(iso);
  const pad = (n: number) => n.toString().padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
};

/* ========== Dummy ========== */
function makeDummy(): Withdrawal[] {
  const rows: Withdrawal[] = [];
  const now = Date.now();
  const names = ["김민수", "이서연", "박지후", "최아린", "정현우"];
  const emails = ["a@ex.com", "b@ex.com", "c@ex.com", "d@ex.com", "e@ex.com"];
  const banks = ["국민", "신한", "우리", "하나", "농협"];
  const statuses: WithdrawalStatus[] = [
    "requested",
    "approved",
    "paid",
    "rejected",
  ];
  for (let i = 1; i <= 28; i++) {
    const amount = 100_000 + i * 10_000;
    const fee = Math.floor(amount * 0.005);
    rows.push({
      id: `w${i}`,
      userId: `u${i}`,
      name: names[i % names.length],
      email: emails[i % emails.length],
      phone: `010-55${String(10 + i).padStart(2, "0")}-${String(
        3000 + i
      ).padStart(4, "0")}`,
      bankName: banks[i % banks.length],
      accountNumber: `110${String(12340000 + i)}`,
      amount,
      fee,
      requestedAt: new Date(now - i * 86_400_000).toISOString(),
      processedAt:
        i % 3 === 0 ? new Date(now - i * 80_000_000).toISOString() : undefined,
      status: statuses[i % statuses.length],
      memo: i % 5 === 0 ? "신분증 재확인" : undefined,
    });
  }
  // 고객 “출금요청”만 보여주고 시작
  return rows.filter((r) => r.status === "requested");
}

/* ========== Component ========== */
export default function WithdrawalRequestList() {
  const [rows, setRows] = useState<Withdrawal[]>(() => makeDummy());
  const [q, setQ] = useState<string>("");
  const [status, setStatus] = useState<WithdrawalStatus | "">(""); // 확장용
  const [page, setPage] = useState<number>(1);
  const pageSize = 10;

  const filtered = useMemo<Withdrawal[]>(() => {
    const key = q.trim().toLowerCase();
    return rows
      .filter((r) => (status ? r.status === status : true))
      .filter((r) => {
        if (!key) return true;
        const hay = `${r.id} ${r.name} ${r.email} ${r.phone ?? ""} ${
          r.bankName ?? ""
        } ${r.accountNumber ?? ""}`.toLowerCase();
        return hay.includes(key);
      });
  }, [rows, q, status]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const pageRows = useMemo<Withdrawal[]>(() => {
    const start = (page - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, page]);

  // Actions (더미: 클라 상태만 변경)
  const setStatusOf = (id: string, s: WithdrawalStatus) =>
    setRows((prev) =>
      prev.map((r) =>
        r.id === id
          ? {
              ...r,
              status: s,
              processedAt:
                s === "requested" ? undefined : new Date().toISOString(),
            }
          : r
      )
    );

  const onApprove = (e: MouseEvent<HTMLButtonElement>, id: string) => {
    e.stopPropagation();
    setStatusOf(id, "approved");
  };
  const onPaid = (e: MouseEvent<HTMLButtonElement>, id: string) => {
    e.stopPropagation();
    setStatusOf(id, "paid");
  };
  const onReject = (e: MouseEvent<HTMLButtonElement>, id: string) => {
    e.stopPropagation();
    setStatusOf(id, "rejected");
  };

  const onChangeStatus = (e: ChangeEvent<HTMLSelectElement>) => {
    const v = e.currentTarget.value as WithdrawalStatus | "";
    setStatus(v);
    setPage(1);
  };

  return (
    <section className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-lg font-semibold">출금 요청 목록</h2>
        <div className="flex items-center gap-2">
          <select
            value={status}
            onChange={onChangeStatus}
            className="rounded-xl border px-3 py-2 text-sm"
            title="상태 필터"
          >
            <option value="">요청만 보기(기본)</option>
            <option value="requested">요청</option>
            <option value="approved">승인</option>
            <option value="paid">지급완료</option>
            <option value="rejected">거절</option>
          </select>
          <input
            value={q}
            onChange={(e) => {
              setQ(e.currentTarget.value);
              setPage(1);
            }}
            placeholder="이름/이메일/전화/계좌/ID 검색"
            className="w-72 rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border">
        <table className="min-w-full table-fixed">
          <thead className="bg-gray-50 text-left text-sm">
            <tr>
              <th className="w-28 px-4 py-3">요청ID</th>
              <th className="w-32 px-4 py-3">이름</th>
              <th className="w-56 px-4 py-3">이메일</th>
              <th className="w-40 px-4 py-3">연락처</th>
              <th className="w-48 px-4 py-3">계좌</th>
              <th className="w-28 px-4 py-3">요청금액</th>
              <th className="w-24 px-4 py-3">수수료</th>
              <th className="w-28 px-4 py-3">지급액</th>
              <th className="w-24 px-4 py-3">상태</th>
              <th className="w-48 px-4 py-3">요청일</th>
              <th className="w-36 px-4 py-3">액션</th>
            </tr>
          </thead>
          <tbody className="divide-y text-sm">
            {pageRows.map((r) => {
              const net = Math.max(0, r.amount - r.fee);
              return (
                <tr key={r.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-mono">{r.id}</td>
                  <td className="px-4 py-3">{r.name}</td>
                  <td className="px-4 py-3 font-mono">{r.email}</td>
                  <td className="px-4 py-3">{r.phone ?? "-"}</td>
                  <td className="px-4 py-3">
                    {r.bankName
                      ? `${r.bankName} ${maskAcct(r.accountNumber)}`
                      : "-"}
                  </td>
                  <td className="px-4 py-3 tabular-nums">{krw(r.amount)}</td>
                  <td className="px-4 py-3 tabular-nums">{krw(r.fee)}</td>
                  <td className="px-4 py-3 tabular-nums font-semibold">
                    {krw(net)}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={cls(
                        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
                        r.status === "requested" && "bg-blue-50 text-blue-700",
                        r.status === "approved" && "bg-amber-50 text-amber-700",
                        r.status === "paid" && "bg-emerald-50 text-emerald-700",
                        r.status === "rejected" && "bg-rose-50 text-rose-700"
                      )}
                    >
                      {STATUS_LABEL[r.status]}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <time suppressHydrationWarning dateTime={r.requestedAt}>
                      {fmtDT(r.requestedAt)}
                    </time>
                  </td>
                  <td className="px-4 py-3 space-x-2">
                    <button
                      onClick={(e) => onApprove(e, r.id)}
                      disabled={r.status !== "requested"}
                      className="rounded border px-2 py-1 disabled:opacity-40"
                      title="승인"
                    >
                      승인
                    </button>
                    <button
                      onClick={(e) => onPaid(e, r.id)}
                      disabled={r.status !== "approved"}
                      className="rounded border px-2 py-1 disabled:opacity-40"
                      title="지급완료 처리"
                    >
                      지급
                    </button>
                    <button
                      onClick={(e) => onReject(e, r.id)}
                      disabled={r.status !== "requested"}
                      className="rounded border px-2 py-1 disabled:opacity-40"
                      title="거절"
                    >
                      거절
                    </button>
                  </td>
                </tr>
              );
            })}

            {pageRows.length === 0 && (
              <tr>
                <td
                  className="px-4 py-12 text-center text-gray-500"
                  colSpan={11}
                >
                  데이터가 없습니다.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600">
          총 {filtered.length}건 · {page}/{totalPages}페이지
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="rounded-xl border px-3 py-1.5 text-sm disabled:opacity-40"
          >
            이전
          </button>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="rounded-xl border px-3 py-1.5 text-sm disabled:opacity-40"
          >
            다음
          </button>
        </div>
      </div>
    </section>
  );
}
