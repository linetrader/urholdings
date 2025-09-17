"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export default function AccountRecoverPage() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // 1) URL 쿼리에서 초기 탭 결정 (?tab=id | ?tab=pw)
  const initialTab = useMemo<"id" | "pw">(() => {
    const t = (searchParams.get("tab") || "").toLowerCase();
    return t === "pw" ? "pw" : "id";
  }, [searchParams]);

  const [tab, setTab] = useState<"id" | "pw">(initialTab);

  // 2) 탭이 바뀌면 URL 쿼리도 같이 반영 (새로고침/뒤로가기 친화적)
  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("tab", tab);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-6">
        <h1 className="text-2xl font-bold mb-4">ID/PW 찾기</h1>

        {/* 탭 헤더 */}
        <div
          role="tablist"
          className="mb-6 grid grid-cols-2 bg-gray-100 rounded-xl p-1"
        >
          <button
            role="tab"
            aria-selected={tab === "id"}
            onClick={() => setTab("id")}
            className={`py-2 rounded-lg font-semibold transition ${
              tab === "id" ? "bg-white shadow" : "text-gray-500"
            }`}
          >
            아이디
          </button>
          <button
            role="tab"
            aria-selected={tab === "pw"}
            onClick={() => setTab("pw")}
            className={`py-2 rounded-lg font-semibold transition ${
              tab === "pw" ? "bg-white shadow" : "text-gray-500"
            }`}
          >
            비밀번호
          </button>
        </div>

        {/* 카드(폼 영역) */}
        <div className="rounded-2xl border border-gray-200 p-5 space-y-5">
          {tab === "id" ? <IdForm /> : <PwForm />}
        </div>
      </div>
    </div>
  );
}

function IdForm() {
  return (
    <form
      action="/account/recover-id/submit"
      method="POST"
      className="space-y-4"
    >
      <p className="text-sm text-gray-600">
        가입 시 입력한 정보로 아이디를 찾아드립니다.
      </p>

      <div>
        <label className="block text-sm mb-1">이름</label>
        <input
          name="name"
          autoComplete="name"
          required
          className="w-full rounded-xl border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
        />
      </div>

      <div>
        <label className="block text-sm mb-1">이메일</label>
        <input
          type="email"
          name="email"
          autoComplete="email"
          required
          className="w-full rounded-xl border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
        />
      </div>

      <button className="w-full py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700">
        아이디 확인
      </button>
    </form>
  );
}

function PwForm() {
  return (
    <form
      action="/account/recover-password/submit"
      method="POST"
      className="space-y-4"
    >
      <p className="text-sm text-gray-600">
        아이디와 이메일을 입력하면 재설정 메일을 보내드립니다.
      </p>

      <div>
        <label className="block text-sm mb-1">아이디</label>
        <input
          name="userId"
          autoComplete="username"
          required
          className="w-full rounded-xl border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
        />
      </div>

      <div>
        <label className="block text-sm mb-1">이메일</label>
        <input
          type="email"
          name="email"
          autoComplete="email"
          required
          className="w-full rounded-xl border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
        />
      </div>

      <button className="w-full py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700">
        재설정 메일 보내기
      </button>
    </form>
  );
}
