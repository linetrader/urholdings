"use client";

import { useEffect, useState } from "react";
import { formatPhoneKR } from "@/lib/formatPhoneKR";

type Profile = {
  name: string;
  email: string;
  phone: string;
  referralCode: string;
};

export default function ProfilePage() {
  const [data, setData] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  // ✅ 서버에서 DB값 가져오기(쿠키 동봉, 캐시 금지)
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const r = await fetch("/api/mypage/myprofile", {
          credentials: "include",
          cache: "no-store",
        });
        const d = await r.json();
        if (!alive) return;
        if (r.ok && d?.ok) setData(d.user);
        else setData(null);
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  if (loading) {
    return (
      <>
        <h1 className="text-2xl font-extrabold">회원 정보</h1>
        <div className="mt-6 h-72 rounded-2xl border bg-white shadow-sm animate-pulse" />
      </>
    );
  }

  return (
    <>
      <h1 className="text-2xl font-extrabold">회원 정보</h1>

      <div className="mt-6 overflow-hidden rounded-2xl border bg-white shadow-sm">
        <ReadOnlyRow label="이름" value={data?.name ?? ""} />
        <Divider />
        <ReadOnlyRow label="이메일" value={data?.email ?? ""} />
        <Divider />
        <ReadOnlyRow
          label="휴대폰 번호"
          value={formatPhoneKR(data?.phone ?? "")}
        />
        <Divider />
        <ReadOnlyRow
          label="추천인 코드"
          value={data?.referralCode ?? ""}
          rightExtra={
            <SmallBtn
              onClick={() =>
                data?.referralCode &&
                navigator.clipboard.writeText(data.referralCode)
              }
            >
              복사
            </SmallBtn>
          }
        />
      </div>
    </>
  );
}

/* ---------- 기존 디자인 유지용 공용 컴포넌트 ---------- */

function ReadOnlyRow({
  label,
  value,
  rightExtra,
}: {
  label: string;
  value: string;
  rightExtra?: React.ReactNode;
}) {
  return (
    <div className="flex items-center px-6 py-5">
      <div className="w-36 shrink-0 text-sm font-medium text-gray-600">
        {label}
      </div>
      <div className="mx-6 h-5 w-px shrink-0 bg-gray-200" />
      <div className="flex-1 text-gray-900">{value}</div>
      <div className="ml-4">{rightExtra}</div>
    </div>
  );
}

function Divider() {
  return <div className="h-px w-full bg-gray-200" />;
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
      onClick={onClick}
      disabled={disabled}
      type="button"
      className="rounded-lg border px-3 py-1.5 text-sm font-semibold hover:bg-gray-50 disabled:opacity-60 disabled:cursor-not-allowed"
    >
      {children}
    </button>
  );
}
