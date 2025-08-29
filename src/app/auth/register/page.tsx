"use client";

import { useState } from "react";
import Link from "next/link";

type FormState = {
  email: string;
  password: string;
  passwordConfirm: string;
  name: string;
  phone: string;
  terms: boolean; // 이용약관(필수)
  privacy: boolean; // 개인정보처리방침(필수)
  marketing: boolean; // 마케팅 정보 수신(선택)
};

export default function Register() {
  const [form, setForm] = useState<FormState>({
    email: "",
    password: "",
    passwordConfirm: "",
    name: "",
    phone: "",
    terms: false,
    privacy: false,
    marketing: false,
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof FormState, string>>
  >({});
  const [submitting, setSubmitting] = useState(false);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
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
    if (!/^0\d{1,2}-?\d{3,4}-?\d{4}$/.test(form.phone))
      e.phone = "전화번호 형식이 올바르지 않습니다. 예) 010-1234-5678";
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
      // TODO: 실제 가입 API 연동
      // 예) REST: await fetch("/api/register", { method: "POST", body: JSON.stringify(form) })
      // 예) GraphQL: mutation signup { ... }
      console.log("submit payload:", form);

      alert("회원가입 요청이 전송되었습니다.");
    } catch {
      alert("회원가입 중 오류가 발생했습니다.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container mx-auto max-w-lg px-4 py-8">
      <h1 className="text-2xl font-semibold mb-6">회원가입</h1>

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
          {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email}</p>
          )}
        </div>

        {/* 패스워드 */}
        <div className="mb-4">
          <label htmlFor="password" className="mb-1 block text-sm font-medium">
            패스워드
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

        {/* 패스워드 컨펌 */}
        <div className="mb-4">
          <label
            htmlFor="passwordConfirm"
            className="mb-1 block text-sm font-medium"
          >
            패스워드 컨펌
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
        <div className="mb-5">
          <label htmlFor="phone" className="mb-1 block text-sm font-medium">
            전화번호
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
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

        {/* 약관 동의 */}
        <div className="mb-2 space-y-2">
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
              (필수){" "}
              <Link href="/terms" className="underline">
                이용약관
              </Link>
              에 동의합니다.
            </label>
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
              (필수){" "}
              <Link href="/privacy" className="underline">
                개인정보처리방침
              </Link>
              에 동의합니다.
            </label>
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
          </div>

          {(errors.terms || errors.privacy) && (
            <p className="mt-1 text-sm text-red-600">
              {errors.terms || errors.privacy}
            </p>
          )}
        </div>

        {/* 제출 */}
        <button
          type="submit"
          disabled={submitting}
          className="mt-4 w-full rounded-xl bg-gray-900 px-4 py-3 text-white disabled:opacity-60"
        >
          {submitting ? "처리 중..." : "회원가입"}
        </button>
      </form>

      {/* 부가 링크 */}
      <p className="mt-4 text-center text-sm text-gray-600">
        이미 계정이 있으신가요?{" "}
        <Link href="/auth/login" className="underline">
          로그인
        </Link>
      </p>
    </div>
  );
}
