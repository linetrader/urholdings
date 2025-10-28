"use client";

import Link from "next/link";
import { useAccountPanel } from "../hooks/useAccountPanel";
import type { Subscription } from "../types/home";
import { isSubscription } from "../guard/isSubscription";

export function RightPanel() {
  const { loading, me, subs, isLoggedIn, hasSubs, logout } = useAccountPanel();

  if (loading) {
    return (
      <aside className="md:col-span-1">
        <div className="h-full min-h-[360px] rounded-2xl border bg-white shadow-sm animate-pulse" />
      </aside>
    );
  }

  if (!isLoggedIn) {
    return (
      <aside className="md:col-span-1">
        <div className="flex h-full min-h-[360px] flex-col justify-between rounded-2xl border bg-white shadow-sm">
          <div className="px-6 pt-6 text-center">
            <p className="text-sm text-gray-500">
              상품 가입을 위해 로그인을 해주세요
            </p>
            <div className="mt-3 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
          </div>

          <div className="px-6 text-center">
            <h3 className="text-2xl font-extrabold text-gray-900">
              1억 투자하면
            </h3>
            <p className="mt-2 text-base text-gray-700">
              1년간{" "}
              <span className="font-semibold text-blue-600 underline underline-offset-2">
                매월 이자 500만원
              </span>
              을 받을 수 있어요.
            </p>
          </div>

          <div className="grid gap-3 px-6 pb-6">
            <Link
              href="/auth/register"
              className="h-12 rounded-xl border bg-white text-gray-800 font-medium inline-flex items-center justify-center"
            >
              회원가입
            </Link>
            <Link
              href="/auth/login"
              className="h-12 rounded-xl bg-[#4f86ff] text-white font-semibold inline-flex items-center justify-center"
            >
              로그인
            </Link>
          </div>
        </div>
      </aside>
    );
  }

  const safeSubs: Subscription[] = subs.filter(isSubscription);

  return (
    <aside className="md:col-span-1">
      <div className="flex h-full min-h-[360px] flex-col rounded-2xl border bg-white shadow-sm">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="text-base font-semibold text-gray-900">
            {me?.name ?? "사용자"}님
          </div>
          <button
            onClick={logout}
            className="text-sm text-gray-600 hover:underline"
          >
            로그아웃
          </button>
        </div>
        <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />

        <div className="px-6 py-6 flex-1 flex items-center justify-center">
          {!hasSubs ? (
            <div className="text-center">
              <p className="text-sm text-gray-500">가입 중인 상품이 없어요</p>
              <h3 className="mt-3 text-2xl font-extrabold text-gray-900">
                1억 투자하면
              </h3>
              <p className="mt-2 text-base text-gray-700">
                1년간{" "}
                <span className="font-semibold text-blue-600 underline underline-offset-2">
                  매월 이자 500만원
                </span>
                을 받을 수 있어요.
              </p>
            </div>
          ) : (
            <>
              <h4 className="mb-3 text-sm font-medium text-gray-700">
                내 가입 상품
              </h4>
              <ul className="space-y-2">
                {safeSubs.slice(0, 3).map((s) => (
                  <li
                    key={s.id}
                    className="rounded-lg border px-3 py-2 text-sm flex items-center justify-between"
                  >
                    <span className="font-medium text-gray-900">{s.name}</span>
                    <span className="text-gray-600">
                      {(s.principal ?? 0).toLocaleString()}원
                      {typeof s.profit === "number" && (
                        <span className="ml-2 text-blue-600">
                          +{s.profit.toLocaleString()}원
                        </span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        <div className="px-6 pb-6">
          <Link
            href="/products"
            className="h-12 w-full rounded-xl bg-[#4f86ff] text-white font-semibold inline-flex items-center justify-center"
          >
            {hasSubs ? "내 투자상품 보러가기" : "투자상품 보러가기"}
          </Link>
        </div>
      </div>
    </aside>
  );
}
