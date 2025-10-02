// src/app/(site)/auth/register/page.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

/* 다음 우편번호 타입 */
declare global {
  interface Window {
    daum?: {
      Postcode: new (opts: {
        oncomplete: (data: {
          address: string;
          addressType: string;
          bname: string;
          buildingName: string;
          zonecode: string;
        }) => void;
      }) => { open: () => void };
    };
  }
}

type FormState = {
  email: string;
  password: string;
  passwordConfirm: string;
  name: string;
  phone: string;
  terms: boolean;
  privacy: boolean;
  marketing: boolean;
  dob: string; // 필수
  address: string; // 선택
  addressDetail: string; // 선택
  referralCode: string; // 선택
};

function Modal({
  open,
  title,
  onClose,
  children,
}: {
  open: boolean;
  title?: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    if (open) {
      document.body.classList.add("overflow-hidden");
      window.addEventListener("keydown", onKey);
    }
    return () => {
      document.body.classList.remove("overflow-hidden");
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl rounded-2xl bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b px-5 py-3">
          <h2 className="text-base font-semibold">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="rounded p-1 hover:bg-gray-100"
          >
            ✕
          </button>
        </div>
        <div className="max-h-[70vh] overflow-y-auto px-5 py-4">{children}</div>
        <div className="flex justify-end border-t px-5 py-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border px-4 py-2 text-sm hover:bg-gray-50"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Register() {
  // ---- state
  const [form, setForm] = useState<FormState>({
    email: "",
    password: "",
    passwordConfirm: "",
    name: "",
    phone: "",
    terms: false,
    privacy: false,
    marketing: false,
    dob: "",
    address: "",
    addressDetail: "",
    referralCode: "", // 선택
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof FormState, string>>
  >({});
  const [submitting, setSubmitting] = useState(false);
  const [openModal, setOpenModal] = useState<
    null | "terms" | "privacy" | "marketing"
  >(null);

  // 이메일 중복 검사 상태 + 디바운서
  const [emailStatus, setEmailStatus] = useState<
    "idle" | "checking" | "ok" | "taken"
  >("idle");
  const emailTimer = useRef<number | null>(null);

  // 다음 우편번호 스크립트 로드
  useEffect(() => {
    const s = document.createElement("script");
    s.src =
      "https://t1.daumcdn.net/mapjsapi/bundle/postcode/prod/postcode.v2.js";
    s.async = true;
    document.body.appendChild(s);
  }, []);

  // URL ?ref= 로 추천인 코드 자동 채움(있을 때만)
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const ref = sp.get("ref") || sp.get("referral");
    if (ref && !form.referralCode) {
      setForm((p) => ({ ...p, referralCode: ref.toUpperCase() }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---- helpers
  const formatPhoneKR = (v: string) => {
    const d = v.replace(/\D/g, "").slice(0, 11);
    if (d.length <= 3) return d;
    if (d.length <= 7) return `${d.slice(0, 3)}-${d.slice(3)}`;
    return `${d.slice(0, 3)}-${d.slice(3, 7)}-${d.slice(7)}`;
  };
  const formatDob = (v: string) => {
    const d = v.replace(/\D/g, "").slice(0, 8);
    const y = d.slice(0, 4);
    const m = d.slice(4, 6);
    const day = d.slice(6, 8);
    let out = y;
    if (m) out += `-${m}`;
    if (day) out += `-${day}`;
    return out;
  };
  const isValidDate = (yyyyMmDd: string) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(yyyyMmDd)) return false;
    const [y, m, d] = yyyyMmDd.split("-").map(Number);
    const dt = new Date(y, m - 1, d);
    return (
      dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d
    );
  };

  // ---- handlers
  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;

    if (name === "phone") {
      setForm((p) => ({ ...p, phone: formatPhoneKR(value) }));
      setErrors((p) => ({ ...p, phone: "" }));
      return;
    }
    if (name === "dob") {
      setForm((p) => ({ ...p, dob: formatDob(value) }));
      setErrors((p) => ({ ...p, dob: "" }));
      return;
    }

    setForm((p) => ({ ...p, [name]: type === "checkbox" ? checked : value }));

    if (name === "email") {
      setErrors((p) => ({ ...p, email: "" }));
      setEmailStatus("idle");
      if (emailTimer.current) window.clearTimeout(emailTimer.current);

      emailTimer.current = window.setTimeout(async () => {
        const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        if (!ok) return;
        try {
          setEmailStatus("checking");
          const res = await fetch(
            `/api/auth/check-email?email=${encodeURIComponent(value)}`
          );
          const data = await res.json();
          if (!res.ok) throw new Error();
          if (data.exists) {
            setEmailStatus("taken");
            setErrors((p) => ({ ...p, email: "이미 사용 중인 이메일입니다." }));
          } else {
            setEmailStatus("ok");
          }
        } catch {
          setEmailStatus("idle");
        }
      }, 400) as unknown as number;
    }
  };

  useEffect(() => {
    return () => {
      if (emailTimer.current) window.clearTimeout(emailTimer.current);
    };
  }, []);

  // 주소검색
  const searchAddress = () => {
    if (!window.daum?.Postcode) {
      alert("주소 검색 모듈이 아직 로드되지 않았습니다.");
      return;
    }
    new window.daum.Postcode({
      oncomplete: (data) => {
        let full = data.address;
        if (data.addressType === "R") {
          if (data.bname) full += " " + data.bname;
          if (data.buildingName) full += " " + data.buildingName;
        }
        setForm((p) => ({ ...p, address: full }));
      },
    }).open();
  };

  const validate = () => {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "유효한 이메일을 입력하세요.";
    if (form.password.length < 8)
      e.password = "비밀번호는 8자 이상이어야 합니다.";
    if (form.password !== form.passwordConfirm)
      e.passwordConfirm = "비밀번호가 일치하지 않습니다.";
    if (!form.name.trim()) e.name = "이름을 입력하세요.";
    if (!/^0\d{1,2}-\d{3,4}-\d{4}$/.test(form.phone))
      e.phone = "전화번호 형식이 올바르지 않습니다. 예) 010-1234-5678";
    if (!form.dob.trim()) e.dob = "생년월일을 입력하세요.";
    else if (!isValidDate(form.dob))
      e.dob = "생년월일 형식이 올바르지 않습니다.";

    // 추천인 코드는 선택. 입력한 경우만 형식 체크.
    if (
      form.referralCode.trim() &&
      !/^[A-Z0-9]{4,12}$/i.test(form.referralCode.trim())
    )
      e.referralCode = "추천인 코드는 영문/숫자 4~12자입니다.";

    if (!form.terms) e.terms = "이용약관에 동의해야 합니다.";
    if (!form.privacy) e.privacy = "개인정보처리방침에 동의해야 합니다.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form), // dob, address, addressDetail, referralCode 포함
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        if (data?.field === "email")
          setErrors((p) => ({ ...p, email: "이미 사용 중인 이메일입니다." }));
        if (data?.field === "phone")
          setErrors((p) => ({ ...p, phone: "이미 사용 중인 전화번호입니다." }));
        if (data?.field === "referralCode")
          setErrors((p) => ({
            ...p,
            referralCode: "유효하지 않은 추천인 코드입니다.",
          }));
        if (data?.error === "PASSWORD_MISMATCH")
          setErrors((p) => ({
            ...p,
            passwordConfirm: "비밀번호가 일치하지 않습니다.",
          }));
        if (!data?.field && !data?.error) alert("가입 실패");
        return;
      }

      alert("회원가입 완료");
      window.location.href = "/auth/login";
    } catch {
      alert("네트워크 오류");
    } finally {
      setSubmitting(false);
    }
  };

  // ---- render
  return (
    <div className="container mx-auto max-w-lg px-4 py-8">
      <h1 className="mb-6 text-2xl font-semibold">회원가입</h1>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-2xl border bg-white p-6 shadow-sm"
      >
        {/* 이메일 */}
        <div className="mb-4">
          <label htmlFor="email" className="mb-1 block text-sm font-medium">
            이메일
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={onChange}
            aria-invalid={!!errors.email}
            className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-gray-900"
            required
          />
          {emailStatus === "checking" && (
            <p className="mt-1 text-sm text-gray-500">이메일 확인 중…</p>
          )}
          {emailStatus === "ok" && !errors.email && form.email && (
            <p className="mt-1 text-sm text-green-600">
              사용 가능한 이메일입니다.
            </p>
          )}
          {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email}</p>
          )}
        </div>

        {/* 비밀번호 */}
        <div className="mb-4">
          <label htmlFor="password" className="mb-1 block text-sm font-medium">
            비밀번호
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            placeholder="8자 이상"
            value={form.password}
            onChange={onChange}
            aria-invalid={!!errors.password}
            className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-gray-900"
            minLength={8}
            required
          />
          {errors.password && (
            <p className="mt-1 text-sm text-red-600">{errors.password}</p>
          )}
        </div>

        {/* 비밀번호 확인 */}
        <div className="mb-4">
          <label
            htmlFor="passwordConfirm"
            className="mb-1 block text-sm font-medium"
          >
            비밀번호 확인
          </label>
          <input
            id="passwordConfirm"
            name="passwordConfirm"
            type="password"
            autoComplete="new-password"
            value={form.passwordConfirm}
            onChange={onChange}
            aria-invalid={!!errors.passwordConfirm}
            className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-gray-900"
            required
          />
          {errors.passwordConfirm && (
            <p className="mt-1 text-sm text-red-600">
              {errors.passwordConfirm}
            </p>
          )}
        </div>

        {/* 이름 */}
        <div className="mb-4">
          <label htmlFor="name" className="mb-1 block text-sm font-medium">
            이름
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="홍길동"
            value={form.name}
            onChange={onChange}
            aria-invalid={!!errors.name}
            className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-gray-900"
            required
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-600">{errors.name}</p>
          )}
        </div>

        {/* 전화번호 */}
        <div className="mb-4">
          <label htmlFor="phone" className="mb-1 block text-sm font-medium">
            전화번호
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            placeholder="010-1234-5678"
            value={form.phone}
            onChange={onChange}
            aria-invalid={!!errors.phone}
            className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-gray-900"
            required
          />
          {errors.phone && (
            <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
          )}
        </div>

        {/* 생년월일(필수) */}
        <div className="mb-4">
          <label htmlFor="dob" className="mb-1 block text-sm font-medium">
            생년월일
          </label>
          <input
            id="dob"
            name="dob"
            type="text"
            placeholder="YYYY-MM-DD"
            value={form.dob}
            onChange={onChange}
            aria-invalid={!!errors.dob}
            maxLength={10}
            className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-gray-900"
            required
          />
          {errors.dob && (
            <p className="mt-1 text-sm text-red-600">{errors.dob}</p>
          )}
        </div>

        {/* 주소(선택) */}
        <div className="mb-4">
          <label className="mb-1 block text-sm font-medium">주소(선택)</label>
          <div className="flex">
            <input
              type="text"
              placeholder="주소를 입력하세요"
              value={form.address}
              readOnly
              className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button
              type="button"
              onClick={searchAddress}
              className="ml-2 whitespace-nowrap rounded-xl bg-blue-600 px-3 py-2 text-white hover:bg-blue-700"
            >
              주소검색
            </button>
          </div>
          <input
            type="text"
            name="addressDetail"
            placeholder="상세주소(선택)"
            value={form.addressDetail}
            onChange={(e) =>
              setForm((p) => ({ ...p, addressDetail: e.target.value }))
            }
            className="mt-2 w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* 동의 */}
        <div className="mb-4 space-y-2">
          <label className="text-sm font-medium">동의 항목</label>

          <div className="flex items-start gap-3">
            <input
              id="terms"
              name="terms"
              type="checkbox"
              checked={form.terms}
              onChange={onChange}
              className="mt-1 size-4 rounded border"
              required
            />
            <label htmlFor="terms" className="text-sm">
              (필수) 이용약관에 동의합니다.
            </label>
            <button
              type="button"
              onClick={() => setOpenModal("terms")}
              className="ml-2 text-sm text-blue-600 underline"
            >
              보기
            </button>
          </div>

          <div className="flex items-start gap-3">
            <input
              id="privacy"
              name="privacy"
              type="checkbox"
              checked={form.privacy}
              onChange={onChange}
              className="mt-1 size-4 rounded border"
              required
            />
            <label htmlFor="privacy" className="text-sm">
              (필수) 개인정보처리방침에 동의합니다.
            </label>
            <button
              type="button"
              onClick={() => setOpenModal("privacy")}
              className="ml-2 text-sm text-blue-600 underline"
            >
              보기
            </button>
          </div>

          <div className="flex items-start gap-3">
            <input
              id="marketing"
              name="marketing"
              type="checkbox"
              checked={form.marketing}
              onChange={onChange}
              className="mt-1 size-4 rounded border"
            />
            <label htmlFor="marketing" className="text-sm">
              (선택) 마케팅 정보 수신에 동의합니다.
            </label>
            <button
              type="button"
              onClick={() => setOpenModal("marketing")}
              className="ml-2 text-sm text-blue-600 underline"
            >
              보기
            </button>
          </div>
        </div>

        {/* 추천인 코드(선택) — 폼 맨 아래 */}
        <div className="mb-4">
          <label
            htmlFor="referralCode"
            className="mb-1 block text-sm font-medium"
          >
            추천인 코드(선택)
          </label>
          <input
            id="referralCode"
            name="referralCode"
            type="text"
            placeholder="예) ABC123"
            value={form.referralCode}
            onChange={onChange}
            aria-invalid={!!errors.referralCode}
            className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-gray-900"
          />
          {errors.referralCode && (
            <p className="mt-1 text-sm text-red-600">{errors.referralCode}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="mt-2 w-full rounded-xl bg-gray-900 px-4 py-3 text-white disabled:opacity-60"
        >
          {submitting ? "처리 중..." : "회원가입"}
        </button>
      </form>

      <p className="mt-4 text-center text-sm text-gray-600">
        이미 계정이 있으신가요?{" "}
        <Link href="/auth/login" className="underline">
          로그인
        </Link>
      </p>

      <Modal
        open={openModal === "terms"}
        onClose={() => setOpenModal(null)}
        title="이용약관"
      >
        <iframe src="/terms" className="h-[60vh] w-full" title="이용약관" />
      </Modal>
      <Modal
        open={openModal === "privacy"}
        onClose={() => setOpenModal(null)}
        title="개인정보처리방침"
      >
        <iframe
          src="/privacy"
          className="h-[60vh] w-full"
          title="개인정보처리방침"
        />
      </Modal>
      <Modal
        open={openModal === "marketing"}
        onClose={() => setOpenModal(null)}
        title="마케팅 정보 수신 동의"
      >
        <iframe src="/marketing" className="h-[60vh] w-full" title="마케팅" />
      </Modal>
    </div>
  );
}
