// src/app/(site)/mypage/myprofile/page.tsx
"use client";

import { useEffect, useState } from "react";
import { formatPhoneKR } from "@/lib/formatPhoneKR";

type Profile = {
  name: string;
  email: string;
  phone: string;
  referralCode: string;
  dob: string | null; // ISO 또는 "YYYY-MM-DD"
  address: string | null;
  addressDetail: string | null;
  postcode: string | null;
};

export default function ProfilePage() {
  const [data, setData] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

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
        if (r.ok && d?.ok) setData(d.user as Profile);
        else setData(null);
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const v = (s?: string | null) => (s && s.trim() ? s : "정보없음");
  const fmtDob = (raw?: string | null) => {
    if (!raw) return "정보없음";
    const m = /^(\d{4}-\d{2}-\d{2})/.exec(raw);
    return m ? m[1] : new Date(raw).toISOString().slice(0, 10);
  };
  const fullAddress = (() => {
    const base = [data?.address ?? "", data?.addressDetail ?? ""]
      .filter((x) => x && x.trim())
      .join(" ");
    const pc =
      data?.postcode && data.postcode.trim() ? ` (${data.postcode})` : "";
    return base ? base + pc : "정보없음";
  })();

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
        <ReadOnlyRow label="이름" value={v(data?.name)} />
        <Divider />
        <ReadOnlyRow label="이메일" value={v(data?.email)} />
        <Divider />
        <ReadOnlyRow
          label="휴대폰 번호"
          value={v(formatPhoneKR(data?.phone ?? ""))}
        />
        <Divider />
        <ReadOnlyRow label="생년월일" value={fmtDob(data?.dob)} />
        <Divider />
        <ReadOnlyRow label="주소" value={fullAddress} />
        <Divider />
        <ReadOnlyRow
          label="추천인 코드"
          value={v(data?.referralCode)}
          rightExtra={
            <SmallBtn
              onClick={() =>
                data?.referralCode &&
                navigator.clipboard.writeText(data.referralCode)
              }
              disabled={!data?.referralCode}
            >
              복사
            </SmallBtn>
          }
        />
      </div>
    </>
  );
}

/* ---------- 공용 컴포넌트 ---------- */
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
