// src/app/(site)/mypage/myaccounts/page.tsx
"use client";

import { useEffect, useMemo, useState } from "react";

/* ===== 타입 ===== */
type AccountStatus = "기본"; // 기본만 사용
type OrgKind = "은행" | "증권";

type BankAccountItem = {
  id: string;
  bankName: string;
  accountNumber: string; // 서버는 숫자만 저장, 화면엔 그대로 노출
  holderName: string;
  isDefault: boolean;
  verifiedAt: string | null; // 서버 응답 호환용(사용 안함)
  createdAt: string;
};

type FetchListRes =
  | { ok: true; items: BankAccountItem[] }
  | { ok: false; error: string };

type CreateReq = {
  bankName: string;
  accountNumber: string;
  holderName: string;
  isDefault?: boolean;
};

type CreateRes =
  | { ok: true; item: BankAccountItem }
  | { ok: false; error: string };

/* ===== 컬러 매핑 ===== */
const BRAND_COLOR: Record<string, string> = {
  국민은행: "#FFCC00",
  신한은행: "#0046FF",
  우리은행: "#0067B3",
  하나은행: "#00857D",
  농협은행: "#00A94E",
  IBK기업은행: "#0C64C3",
  SC제일은행: "#006F5F",
  한국씨티은행: "#1C5BA3",
  카카오뱅크: "#FFE600",
  토스뱅크: "#0050FF",
  케이뱅크: "#A50034",
  미래에셋증권: "#FF6F00",
  NH투자증권: "#0078D7",
  삼성증권: "#1428A0",
  키움증권: "#AA0061",
  한국투자증권: "#005BAC",
  KB증권: "#FFB400",
  신한투자증권: "#0046FF",
  하나증권: "#00857D",
  메리츠증권: "#D71921",
  교보증권: "#1B5E20",
  유안타증권: "#0D47A1",
};

const BANKS = Object.keys(BRAND_COLOR).filter((n) => !n.includes("증권"));
const BROKERS = Object.keys(BRAND_COLOR).filter((n) => n.includes("증권"));

/* ===== 유틸 ===== */
function shortBank(name: string) {
  const m = name.replace(/은행|뱅크|증권/g, "");
  return m.length <= 3 ? m : m.slice(0, 3);
}

/* ===== 페이지 ===== */
export default function MyAccountsPage() {
  const [list, setList] = useState<BankAccountItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [errMsg, setErrMsg] = useState<string>("");

  // 추가 폼
  const [openAdd, setOpenAdd] = useState(false);
  const [orgKind, setOrgKind] = useState<OrgKind>("은행");
  const [bankName, setBankName] = useState("");
  const [holderName, setHolderName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [pickerOpen, setPickerOpen] = useState(false);
  const total = useMemo(() => list.length, [list]);

  // 초기 로드
  useEffect(() => {
    (async () => {
      setLoading(true);
      setErrMsg("");
      try {
        const r = await fetch("/api/mypage/myaccounts", {
          cache: "no-store",
          credentials: "include",
        });
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        const d: FetchListRes = await r.json();
        if (!d.ok) throw new Error(d.error);
        setList(d.items);
      } catch {
        setErrMsg("계좌 목록을 불러오지 못했습니다.");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // 등록
  async function onAdd() {
    if (!bankName || !holderName || !accountNumber) {
      alert("모든 값을 입력하세요.");
      return;
    }
    try {
      const payload: CreateReq = { bankName, holderName, accountNumber };
      const r = await fetch("/api/mypage/myaccounts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(payload),
      });

      if (!r.ok) {
        if (r.status === 409) {
          alert("이미 등록된 계좌입니다.");
          return;
        }
        throw new Error(`HTTP ${r.status}`);
      }

      const d: CreateRes = await r.json();
      if (!d.ok) {
        if (d.error === "DUPLICATE_ACCOUNT") {
          alert("이미 등록된 계좌입니다.");
          return;
        }
        throw new Error(d.error);
      }

      setList((prev) => [d.item, ...prev]);
      setOrgKind("은행");
      setBankName("");
      setHolderName("");
      setAccountNumber("");
      setOpenAdd(false);
    } catch {
      alert("계좌 등록에 실패했습니다.");
    }
  }

  // 기본설정(로컬)
  function setDefaultLocal(id: string) {
    setList((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, isDefault: true } : { ...a, isDefault: false }
      )
    );
  }
  // 삭제(로컬)
  function removeLocal(id: string) {
    if (!confirm("해당 계좌를 삭제할까요?")) return;
    setList((prev) => prev.filter((a) => a.id !== id));
  }

  if (loading) {
    return (
      <div className="mt-6 overflow-hidden rounded-2xl border bg-white shadow-sm p-6 animate-pulse">
        로딩중…
      </div>
    );
  }

  return (
    <>
      <h1 className="text-2xl font-extrabold">수익 계좌</h1>

      <div className="mt-6 overflow-hidden rounded-2xl border bg-white shadow-sm">
        {/* 헤더 */}
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <p className="text-sm text-gray-600">
            총 <span className="font-semibold text-gray-900">{total}</span>건
          </p>
          <button
            className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white"
            onClick={() => setOpenAdd((v) => !v)}
          >
            {openAdd ? "닫기" : "계좌 추가"}
          </button>
        </div>

        {errMsg && (
          <div className="px-6 py-3 text-sm text-red-600 border-b">
            {errMsg}
          </div>
        )}

        {/* 추가 폼 */}
        {openAdd && (
          <div className="px-6 py-5 border-b grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="sm:col-span-3">
              <div className="inline-flex rounded-xl border p-1 bg-gray-50">
                {(["은행", "증권"] as const).map((k) => (
                  <button
                    key={k}
                    onClick={() => {
                      setOrgKind(k);
                      setBankName("");
                    }}
                    className={`px-3 py-1.5 text-sm font-semibold rounded-lg ${
                      orgKind === k
                        ? "bg-white shadow-sm"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    {k}
                  </button>
                ))}
              </div>
            </div>

            <div className="sm:col-span-1">
              <label className="block text-xs text-gray-500 mb-1">
                {orgKind} 선택
              </label>
              <button
                type="button"
                onClick={() => setPickerOpen(true)}
                className="w-full rounded-lg border px-3 py-2 text-sm text-left hover:bg-gray-50"
              >
                {bankName ? bankName : `${orgKind}을(를) 선택하세요`}
              </button>
            </div>

            <div>
              <label className="block text-xs text-gray-500 mb-1">예금주</label>
              <input
                value={holderName}
                onChange={(e) => setHolderName(e.target.value)}
                className="w-full rounded-lg border px-3 py-2 text-sm"
                placeholder="예금주"
              />
            </div>

            <div>
              <label className="block text-xs text-gray-500 mb-1">
                계좌번호
              </label>
              <input
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
                className="w-full rounded-lg border px-3 py-2 text-sm"
                placeholder="하이픈 포함 입력 (저장은 숫자만)"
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
                  setOrgKind("은행");
                  setBankName("");
                  setHolderName("");
                  setAccountNumber("");
                  setOpenAdd(false);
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
                <LogoBadge name={a.bankName} className="w-9 h-9" />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="font-medium text-gray-900">
                      {a.bankName}
                    </span>
                    <span className="text-gray-700">{a.accountNumber}</span>
                    <span className="text-gray-500">/ {a.holderName}</span>
                    {/* 기본일 때만 배지 노출 */}
                    {a.isDefault && <StatusBadge status="기본" />}
                  </div>
                </div>
                <div className="ml-4 flex items-center gap-2">
                  {!a.isDefault && (
                    <SmallBtn onClick={() => setDefaultLocal(a.id)}>
                      기본설정
                    </SmallBtn>
                  )}
                  <SmallBtn onClick={() => removeLocal(a.id)}>삭제</SmallBtn>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* 기관 선택 모달 */}
      <BankPickerModal
        kind={orgKind}
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        onSelect={(name) => {
          setBankName(name);
          setPickerOpen(false);
        }}
      />
    </>
  );
}

/* ===== 서브 컴포넌트 ===== */
function LogoBadge({
  name,
  className = "w-8 h-8",
}: {
  name: string;
  className?: string;
}) {
  const bg = BRAND_COLOR[name] ?? "#E5E7EB";
  return (
    <div
      className={`${className} rounded-full flex items-center justify-center text-xs font-bold text-white`}
      style={{ backgroundColor: bg }}
      title={name}
    >
      {shortBank(name)}
    </div>
  );
}

function StatusBadge({ status }: { status: AccountStatus }) {
  const map: Record<AccountStatus, string> = {
    기본: "bg-blue-50 text-blue-700 border-blue-200",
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

function BankPickerModal({
  kind,
  open,
  onClose,
  onSelect,
}: {
  kind: OrgKind;
  open: boolean;
  onClose: () => void;
  onSelect: (name: string) => void;
}) {
  const [query, setQuery] = useState("");
  const source = kind === "은행" ? BANKS : BROKERS;
  const data = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? source.filter((n) => n.toLowerCase().includes(q)) : source;
  }, [source, query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="absolute inset-0 bg-black/30"
        onClick={onClose}
        aria-hidden
      />
      <div className="relative w-full max-w-lg rounded-2xl bg-white shadow-xl border">
        <div className="flex items-center justify-between px-5 py-4 border-b">
          <h3 className="text-lg font-bold">{kind} 선택</h3>
          <button
            onClick={onClose}
            className="rounded-md px-2 py-1 text-sm hover:bg-gray-100"
          >
            닫기
          </button>
        </div>
        <div className="p-5">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`${kind}명 검색`}
            className="w-full rounded-lg border px-3 py-2 text-sm"
          />
          <div className="mt-4 max-h-80 overflow-auto rounded-xl border">
            {data.length === 0 ? (
              <div className="p-6 text-center text-sm text-gray-500">
                결과가 없습니다.
              </div>
            ) : (
              <ul className="divide-y">
                {data.map((name) => (
                  <li key={name}>
                    <button
                      onClick={() => onSelect(name)}
                      className="w-full px-4 py-3 text-left hover:bg-gray-50 focus:bg-gray-50"
                    >
                      <div className="flex items-center gap-3">
                        <LogoBadge name={name} />
                        <span className="text-sm">{name}</span>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
