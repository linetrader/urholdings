// src/app/admin/members/deleted/page.tsx
"use client";

import { useMemo, useState, type ChangeEvent, type FormEvent } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

/* ============== Types ============== */
export type DeletedUser = {
  id: string;
  name?: string | null;
  email: string;
  phone?: string | null;
  joinedAt: string; // ISO
  deletedAt: string; // ISO
};

type FilterKey = "all" | "name" | "email" | "phone";
const FILTER_KEYS: readonly FilterKey[] = [
  "all",
  "name",
  "email",
  "phone",
] as const;
const isFilterKey = (v: string): v is FilterKey =>
  (FILTER_KEYS as readonly string[]).includes(v);

/* ============== Dummy (optional) ============== */
function makeDummy(): DeletedUser[] {
  const now = Date.now();
  const rows: DeletedUser[] = [];
  const names = ["삭제홍", "탈퇴임", "없어진", "지워진", "비활성"];
  for (let i = 1; i <= 23; i++) {
    rows.push({
      id: `du${i}`,
      name: names[i % names.length],
      email: `del${i}@example.com`,
      phone: `010${String(10000000 + i).slice(-8)}`.replace(
        /(\d{3})(\d{3,4})(\d{4})/,
        "$1-$2-$3"
      ),
      joinedAt: new Date(now - i * 86_400_000 * 30).toISOString(),
      deletedAt: new Date(now - i * 86_400_000).toISOString(),
    });
  }
  return rows;
}

/* ============== Component ============== */
export default function DeletedUserList({
  users: input = [],
}: {
  users?: DeletedUser[];
}) {
  const router = useRouter();
  const sp = useSearchParams();
  const pathname = usePathname();

  // URL 연동 쿼리키 분리(d_by, d_q) — 다른 리스트와 충돌 방지
  const initBy = (sp.get("d_by") as FilterKey | null) ?? "all";
  const initQ = sp.get("d_q") ?? "";

  const [by, setBy] = useState<FilterKey>(initBy);
  const [q, setQ] = useState<string>(initQ);

  // 데이터 소스: prop 없으면 더미 사용
  const rows = input.length > 0 ? input : makeDummy();

  // 검색 placeholder
  const placeholder = useMemo<string>(() => {
    switch (by) {
      case "name":
        return "이름으로 검색";
      case "email":
        return "이메일로 검색";
      case "phone":
        return "휴대폰번호로 검색";
      case "all":
      default:
        return "이름/이메일/전화 검색";
    }
  }, [by]);

  // 필터링
  const filtered = useMemo<DeletedUser[]>(() => {
    const key = q.trim().toLowerCase();
    return rows.filter((u) => {
      const all = `${u.name ?? ""} ${u.email} ${u.phone ?? ""}`.toLowerCase();
      const hay =
        by === "name"
          ? (u.name ?? "").toLowerCase()
          : by === "email"
          ? u.email.toLowerCase()
          : by === "phone"
          ? (u.phone ?? "").toLowerCase()
          : all;
      return key === "" || hay.includes(key);
    });
  }, [rows, q, by]);

  // 페이지네이션
  const [page, setPage] = useState<number>(1);
  const pageSize = 10;
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const pageRows = useMemo<DeletedUser[]>(() => {
    const start = (page - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, page]);

  // 유틸
  const formatPhone = (p?: string | null): string =>
    p ? p.replace(/(\d{3})(\d{3,4})(\d{4})/, "$1-$2-$3") : "-";
  const pad = (n: number): string => n.toString().padStart(2, "0");
  const fmt = (iso: string): string => {
    const d = new Date(iso);
    const Y = d.getFullYear();
    const M = pad(d.getMonth() + 1);
    const D = pad(d.getDate());
    const h = pad(d.getHours());
    const m = pad(d.getMinutes());
    return `${Y}-${M}-${D} ${h}:${m}`;
  };

  // 이벤트
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const p = new URLSearchParams(sp.toString());
    p.set("d_by", by);
    p.set("d_q", q);
    router.push(`${pathname}?${p.toString()}#deleted-users`);
    setPage(1);
  };

  const onChangeBy = (e: ChangeEvent<HTMLSelectElement>) => {
    const v = e.currentTarget.value;
    if (isFilterKey(v)) setBy(v);
  };

  const onChangeQ = (e: ChangeEvent<HTMLInputElement>) => {
    setQ(e.currentTarget.value);
  };
  async function onRestore(_id: string) {
    // 추후: fetch로 _id 사용 예정
    router.refresh();
  }
  // async function onRestore(id: string) {
  //   await fetch("/api/admin/users/restore", {
  //     method: "POST",
  //     headers: { "content-type": "application/json" },
  //     body: JSON.stringify({ id }),
  //   });
  //   router.refresh();
  // } 백엔드 붙힐때 주석 해지

  // 렌더
  return (
    <section className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-lg font-semibold">삭제된 회원 목록</h2>

        <form onSubmit={onSubmit} className="flex items-center gap-2">
          <select
            className="rounded-xl border px-2 py-2 text-sm"
            value={by}
            onChange={onChangeBy}
            name="d_by"
          >
            <option value="all">전체</option>
            <option value="name">이름</option>
            <option value="email">이메일</option>
            <option value="phone">휴대폰번호</option>
          </select>

          <input
            name="d_q"
            value={q}
            onChange={onChangeQ}
            placeholder={placeholder}
            className="w-64 rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2"
            inputMode={by === "phone" ? "numeric" : "text"}
          />

          <button type="submit" className="rounded-xl border px-3 py-2 text-sm">
            검색
          </button>
        </form>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border">
        <table className="min-w-full table-fixed">
          <thead className="bg-gray-50 text-left text-sm">
            <tr>
              <th className="w-40 px-4 py-3">이름</th>
              <th className="w-56 px-4 py-3">이메일</th>
              <th className="w-40 px-4 py-3">휴대폰번호</th>
              <th className="w-44 px-4 py-3">가입날짜</th>
              <th className="w-44 px-4 py-3">삭제날짜</th>
              <th className="w-36 px-4 py-3">액션</th>
            </tr>
          </thead>
          <tbody className="divide-y text-sm">
            {pageRows.map((u) => (
              <tr key={u.id} className="hover:bg-gray-50">
                <td className="px-4 py-3">{u.name ?? "-"}</td>
                <td className="px-4 py-3 font-mono">{u.email}</td>
                <td className="px-4 py-3">{formatPhone(u.phone)}</td>
                <td className="px-4 py-3">
                  <time suppressHydrationWarning dateTime={u.joinedAt}>
                    {fmt(u.joinedAt)}
                  </time>
                </td>
                <td className="px-4 py-3">
                  <time suppressHydrationWarning dateTime={u.deletedAt}>
                    {fmt(u.deletedAt)}
                  </time>
                </td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => onRestore(u.id)}
                    className="rounded border px-2 py-1"
                  >
                    삭제 취소(복구)
                  </button>
                </td>
              </tr>
            ))}

            {pageRows.length === 0 && (
              <tr>
                <td
                  className="px-4 py-12 text-center text-gray-500"
                  colSpan={6}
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
