"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

export default function Login() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get("next") || "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validate = () => {
    const e = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) {
      setError("유효한 이메일을 입력하세요.");
      return false;
    }
    if (password.length < 8) {
      setError("비밀번호는 8자 이상이어야 합니다.");
      return false;
    }
    setError(null);
    return true;
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      if (res.ok) {
        // JWT 쿠키가 설정되었으므로 라우팅만 하면 됨
        router.replace(next);
        router.refresh();
        return;
      } else {
        const j = await res.json().catch(() => ({}));
        setError(j?.message || "로그인에 실패했습니다.");
      }
    } catch {
      setError("로그인 중 오류가 발생했습니다.");
    } finally {
      setSubmitting(false);
    }
  };

  // 소셜은 준비되면 엔드포인트 연결
  const handleGoogle = () => {
    window.location.href = "/api/auth/google";
  };
  const handleKakao = () => {
    window.location.href = "/api/auth/kakao";
  };

  return (
    <div className="container mx-auto max-w-md px-4 py-10">
      <h1 className="mb-6 text-2xl font-semibold">로그인</h1>

      <form
        onSubmit={handleLogin}
        className="rounded-2xl border bg-white p-6 shadow-sm"
      >
        {/* 상단 안내 */}
        <div className="mb-6 text-sm text-gray-600 flex items-center justify-center">
          회원이 아니신가요?{" "}
          <Link href="/auth/register" className="underline text-blue-700 ml-1">
            회원가입
          </Link>
        </div>

        {/* 소셜 로그인 */}
        <div className="mb-4 space-y-3">
          <button
            type="button"
            onClick={handleGoogle}
            disabled={submitting}
            className="flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-3 disabled:opacity-60"
          >
            {/* Google 아이콘 */}
            <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
              <path
                fill="#FFC107"
                d="M43.6 20.5H42V20H24v8h11.3C33.7 33.7 29.3 37 24 37c-7.2 0-13-5.8-13-13S16.8 11 24 11c3.1 0 5.9 1.1 8.1 2.9l5.7-5.7C34.5 5.1 29.5 3 24 3 12 3 2 13 2 25s10 22 22 22c11 0 21-8 21-22 0-1.5-.2-2.9-.4-4.5z"
              />
              <path
                fill="#FF3D00"
                d="M6.3 14.7l6.6 4.8C14.7 16.3 18.9 13 24 13c3.1 0 5.9 1.1 8.1 2.9l5.7-5.7C34.5 5.1 29.5 3 24 3 15.4 3 8.1 7.9 6.3 14.7z"
              />
              <path
                fill="#4CAF50"
                d="M24 47c5.2 0 10.1-1.9 13.8-5.2l-6.4-5.4C29.3 37 26.8 38 24 38c-5.3 0-9.7-3.3-11.3-8l-6.5 5C8 42.1 15.3 47 24 47z"
              />
              <path
                fill="#1976D2"
                d="M43.6 20.5H42V20H24v8h11.3c-1 2.9-3.2 5-5.9 6.4l6.4 5.4C38.5 37.4 42 32 42 25c0-1.5-.2-2.9-.4-4.5z"
              />
            </svg>
            <span>Google로 계속하기</span>
          </button>

          <button
            type="button"
            onClick={handleKakao}
            disabled={submitting}
            className="flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 disabled:opacity-60"
            style={{ backgroundColor: "#FEE500" }}
          >
            {/* Kakao 아이콘 */}
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 3C6.48 3 2 6.58 2 11c0 2.36 1.28 4.47 3.3 5.94L4 21l3.42-1.88C8.32 19.37 10.11 19.8 12 19.8c5.52 0 10-3.58 10-8s-4.48-8-10-8z" />
            </svg>
            <span className="font-medium">카카오로 계속하기</span>
          </button>
        </div>

        {/* 구분선 */}
        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-gray-200" />
          <span className="text-xs text-gray-500">또는 이메일로 로그인</span>
          <div className="h-px flex-1 bg-gray-200" />
        </div>

        {/* 이메일 */}
        <div className="mb-4">
          <label htmlFor="email" className="mb-1 block text-sm font-medium">
            이메일
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="username"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={submitting}
            className="w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-gray-900 disabled:opacity-60"
            required
          />
        </div>

        {/* 패스워드 */}
        <div className="mb-2">
          <label htmlFor="password" className="mb-1 block text-sm font-medium">
            패스워드
          </label>
          <div className="relative">
            <input
              id="password"
              name="password"
              type={showPw ? "text" : "password"}
              autoComplete="current-password"
              placeholder="8자 이상"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={submitting}
              className="w-full rounded-xl border px-3 py-2 pr-12 outline-none focus:ring-2 focus:ring-gray-900 disabled:opacity-60"
              required
            />
            <button
              type="button"
              onClick={() => setShowPw((v) => !v)}
              disabled={submitting}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg px-2 py-1 text-xs text-gray-600 hover:bg-gray-100 disabled:opacity-60"
              aria-label={showPw ? "비밀번호 숨기기" : "비밀번호 보이기"}
            >
              {showPw ? "숨김" : "표시"}
            </button>
          </div>
        </div>

        {/* 오류 안내 */}
        {error && (
          <p
            className="mb-2 text-sm text-red-600"
            role="alert"
            aria-live="polite"
          >
            {error}
          </p>
        )}

        {/* 로그인 버튼 */}
        <button
          type="submit"
          disabled={submitting}
          className="mt-4 w-full rounded-xl bg-gray-900 px-4 py-3 text-white disabled:opacity-60"
        >
          {submitting ? "처리 중..." : "로그인"}
        </button>

        {/* 하단 링크 */}
        <div className="flex justify-center gap-4 text-sm text-gray-600 mt-4">
          <Link href="/account/recover?tab=id">아이디 찾기</Link>
          <Link href="/account/recover?tab=pw">비밀번호 찾기</Link>
        </div>
      </form>
    </div>
  );
}
