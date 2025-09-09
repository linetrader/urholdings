"use client";

import { useMemo, useState } from "react";

/* ===== 타입 ===== */
type AccountStatus = "사용중" | "기본" | "검증필요";

type BankAccount = {
  id: string;
  bank: string; // 은행명
  holder: string; // 예금주
  number: string; // 계좌번호(원본)
  masked: string; // 마스킹 표시용
  status: AccountStatus; // 표시 상태
};

/* ===== MOCK (추후 API 연동 시 교체) ===== */
const INIT: BankAccount[] = [
  {
    id: "a1",
    bank: "국민은행",
    holder: "김미정",
    number: "123456-01-007400",
    masked: maskAccount("123456-01-007400"),
    status: "기본",
  },
  {
    id: "a2",
    bank: "신한은행",
    holder: "김미정",
    number: "110-234-567890",
    masked: maskAccount("110-234-567890"),
    status: "검증필요",
  },
];

export default function MyAccountsPage() {
  const [list, setList] = useState<BankAccount[]>(INIT);
  const [open, setOpen] = useState(false);

  // 추가 폼 state
  const [bank, setBank] = useState("");
  const [holder, setHolder] = useState("김미정");
  const [number, setNumber] = useState("");

  const total = useMemo(() => list.length, [list]);

  const resetForm = () => {
    setBank("");
    setHolder("김미정");
    setNumber("");
  };

  const onAdd = async () => {
    if (!bank || !holder || !number) return alert("모든 값을 입력해 주세요.");

    // TODO: 서버 검증/등록 API 예시
    // const res = await fetch("/api/mypage/myaccounts", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ bank, holder, number }),
    // });
    // const created: BankAccount = await res.json();

    const created: BankAccount = {
      id: crypto.randomUUID(),
      bank,
      holder,
      number,
      masked: maskAccount(number),
      status: "검증필요",
    };
    setList((prev) => [created, ...prev]);
    setOpen(false);
    resetForm();
  };

  const setDefault = async (id: string) => {
    // TODO: PATCH /api/mypage/myaccounts/:id {status: "기본"}
    setList((prev) =>
      prev.map((a) =>
        a.id === id
          ? { ...a, status: "기본" }
          : { ...a, status: a.status === "기본" ? "사용중" : a.status }
      )
    );
  };

  const removeOne = async (id: string) => {
    // TODO: DELETE /api/mypage/myaccounts/:id
    if (!confirm("해당 계좌를 삭제할까요?")) return;
    setList((prev) => prev.filter((a) => a.id !== id));
  };

  return (
    <>
      <h1 className="text-2xl font-extrabold">수익 계좌</h1>

      <div className="mt-6 overflow-hidden rounded-2xl border bg-white shadow-sm">
        {/* 헤더: 총 건수 + 추가 버튼 */}
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <p className="text-sm text-gray-600">
            총 <span className="font-semibold text-gray-900">{total}</span>건
          </p>
          <button
            className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "닫기" : "계좌 추가"}
          </button>
        </div>

        {/* 추가 폼 (인라인) */}
        {open && (
          <div className="px-6 py-5 border-b grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label className="block text-xs text-gray-500 mb-1">은행</label>
              <select
                value={bank}
                onChange={(e) => setBank(e.target.value)}
                className="w-full rounded-lg border px-3 py-2 text-sm"
              >
                <option value="">선택하세요</option>
                <option>국민은행</option>
                <option>신한은행</option>
                <option>우리은행</option>
                <option>하나은행</option>
                <option>카카오뱅크</option>
                <option>토스뱅크</option>
              </select>
            </div>

            <div>
              <label className="block text-xs text-gray-500 mb-1">예금주</label>
              <input
                value={holder}
                onChange={(e) => setHolder(e.target.value)}
                className="w-full rounded-lg border px-3 py-2 text-sm"
                placeholder="예금주"
              />
            </div>

            <div>
              <label className="block text-xs text-gray-500 mb-1">
                계좌번호
              </label>
              <input
                value={number}
                onChange={(e) => setNumber(e.target.value)}
                className="w-full rounded-lg border px-3 py-2 text-sm"
                placeholder="하이픈 포함 입력"
              />
            </div>

            <div className="sm:col-span-3">
              <button
                onClick={onAdd}
                className="rounded-lg border px-3 py-2 text-sm font-semibold hover:bg-gray-50"
              >
                등록
              </button>
              <button
                onClick={() => {
                  resetForm();
                  setOpen(false);
                }}
                className="ml-2 rounded-lg border px-3 py-2 text-sm font-semibold hover:bg-gray-50"
              >
                취소
              </button>
            </div>
          </div>
        )}

        {/* 리스트 */}
        <div className="divide-y">
          {list.length === 0 ? (
            <div className="px-6 py-12 text-center text-gray-500">
              등록된 계좌가 없습니다.
            </div>
          ) : (
            list.map((a) => (
              <div key={a.id} className="px-6 py-5 flex items-center gap-4">
                {/* 은행 아이콘 대용 원형 */}
                <div className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center text-xs font-semibold text-gray-700">
                  {shortBank(a.bank)}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="font-medium text-gray-900">{a.bank}</span>
                    <span className="text-gray-700">{a.masked}</span>
                    <span className="text-gray-500">/ {a.holder}</span>
                    <StatusBadge status={a.status} />
                  </div>
                </div>

                {/* 액션 */}
                <div className="ml-4 flex items-center gap-2">
                  {a.status !== "기본" && (
                    <SmallBtn onClick={() => setDefault(a.id)}>
                      기본설정
                    </SmallBtn>
                  )}
                  <SmallBtn onClick={() => removeOne(a.id)}>삭제</SmallBtn>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}

/* ===== 컴포넌트 & 유틸 ===== */

function StatusBadge({ status }: { status: AccountStatus }) {
  const map: Record<AccountStatus, string> = {
    기본: "bg-blue-50 text-blue-700 border-blue-200",
    사용중: "bg-emerald-50 text-emerald-700 border-emerald-200",
    검증필요: "bg-amber-50 text-amber-700 border-amber-200",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold ${map[status]}`}
    >
      {status}
    </span>
  );
}

function SmallBtn({
  children,
  onClick,
  disabled,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="rounded-lg border px-3 py-1.5 text-sm font-semibold hover:bg-gray-50 disabled:opacity-60 disabled:cursor-not-allowed"
    >
      {children}
    </button>
  );
}

function shortBank(name: string) {
  // 원형 아이콘 안에 표시할 2~3글자 축약
  const m = name.replace(/은행|뱅크/g, "");
  return m.length <= 3 ? m : m.slice(0, 3);
}

function maskAccount(raw: string) {
  // 숫자/하이픈 유지하며 뒤 4자리만 표시
  const digits = raw.replace(/\D/g, "");
  if (digits.length <= 4) return raw;
  const last4 = digits.slice(-4);
  return `${raw.replace(/\d/g, "*").slice(0, -4)}${last4}`;
}
