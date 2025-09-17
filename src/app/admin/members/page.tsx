// src/app/admin/components/Users/UserList.tsx
"use client";

import Link from "next/link";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

type UserListItem = {
  id: string;
  name?: string | null;
  email: string;
  phone?: string | null;
  referralCode: string;
  memberships?: { name: string }[];
  revenueAccount?: {
    bankName?: string | null;
    accountNumber?: string | null;
  } | null;
};

export default function UserList({ users = [] }: { users?: UserListItem[] }) {
  const sp = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const initBy = (sp.get("by") as "name" | "email" | "phone" | "all") ?? "all";
  const initQ = sp.get("q") ?? "";

  const [by, setBy] = useState<"name" | "email" | "phone" | "all">(initBy);
  const [q, setQ] = useState(initQ);

  // 선택에 따라 placeholder 변경
  const placeholder = useMemo(() => {
    switch (by) {
      case "name":
        return "이름으로 검색 (예: 홍길동)";
      case "email":
        return "이메일로 검색 (예: user@example.com)";
      case "phone":
        return "휴대폰번호로 검색 (숫자만)";
      default:
        return "이름/이메일/전화 검색";
    }
  }, [by]);

  // GET 제출(같은 라인 오른쪽 정렬)
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const p = new URLSearchParams(sp.toString());
    p.set("by", by);
    p.set("q", q);
    router.push(`${pathname}?${p.toString()}`);
  };

  const formatPhone = (p?: string | null) =>
    p ? p.replace(/(\d{3})(\d{3,4})(\d{4})/, "$1-$2-$3") : "-";

  const renderProducts = (items?: { name: string }[]) =>
    !items || items.length === 0 ? "-" : items.map((x) => x.name).join(", ");

  const renderAccount = (acc?: UserListItem["revenueAccount"]) => {
    if (!acc?.bankName || !acc?.accountNumber) {
      return (
        <span className="text-xs px-2 py-1 rounded bg-gray-100 text-gray-600">
          미등록
        </span>
      );
    }
    const masked = acc.accountNumber.replace(/\d(?=\d{4})/g, "•");
    return `${acc.bankName} ${masked}`;
  };

  return (
    <div className="space-y-3">
      {/* 헤더 라인: 제목(좌) / 검색(우) */}
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">회원 목록</h2>

        <form onSubmit={onSubmit} className="flex items-center gap-2">
          <select
            className="border rounded px-2 py-2 text-sm"
            onChange={(e) =>
              setBy(e.target.value as "name" | "email" | "phone" | "all")
            }
            name="by"
          >
            <option value="all">전체</option>
            <option value="name">이름</option>
            <option value="email">이메일</option>
            <option value="phone">휴대폰번호</option>
          </select>

          <input
            name="q"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={placeholder}
            className="border rounded px-3 py-2 text-sm w-64"
            inputMode={by === "phone" ? "numeric" : "text"}
          />

          <button type="submit" className="border rounded px-3 py-2 text-sm">
            검색
          </button>
        </form>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-[960px] w-full border">
          <thead className="bg-gray-50 text-sm">
            <tr className="[&>th]:border [&>th]:px-3 [&>th]:py-2 text-left">
              <th>이름</th>
              <th>이메일</th>
              <th>휴대폰번호</th>
              <th>추천인코드</th>
              <th colSpan={3}>수익계좌 정보</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {users.length === 0 && (
              <tr>
                <td colSpan={7} className="text-center py-8 text-gray-500">
                  데이터가 없습니다.
                </td>
              </tr>
            )}

            {users.map((u) => (
              <tr
                key={u.id}
                className="[&>td]:border [&>td]:px-3 [&>td]:py-2 align-top"
              >
                <td>
                  <Link
                    href={`/admin?viewUser=${u.id}#users-list`}
                    className="font-medium hover:underline"
                  >
                    {u.name ?? "-"}
                  </Link>
                </td>
                <td className="font-mono">{u.email}</td>
                <td>{formatPhone(u.phone)}</td>
                <td className="font-mono">{u.referralCode}</td>
                <td>{renderProducts(u.memberships)}</td>
                <td>{renderAccount(u.revenueAccount)}</td>
                <td className="space-x-2 whitespace-nowrap">
                  <Link
                    className="border rounded px-2 py-1"
                    href={`/admin?editUser=${u.id}#users-edit`}
                  >
                    수정
                  </Link>
                  <Link
                    className="border rounded px-2 py-1"
                    href={`/admin?deleteUser=${u.id}#users-list`}
                  >
                    삭제
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* TODO: 페이지네이션 자리 */}
      {/* <div className="flex justify-end gap-2">
        <a className="border rounded px-2 py-1">이전</a>
        <a className="border rounded px-2 py-1">다음</a>
      </div> */}
    </div>
  );
}
