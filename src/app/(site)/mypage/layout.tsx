"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { useEffect, useState } from "react";
import profile from "@/images/profile.png";

const NAV_ACTIVE_BG = "#007aff";
const NAV_ACTIVE_COLOR = "#fff";

function NavLink({ href, label }: { href: string; label: string }) {
  const pathname = usePathname();
  const active =
    pathname === href || (pathname.startsWith(href) && href !== "/mypage");
  return (
    <Link
      href={href}
      className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm transition ${
        active ? "" : "hover:bg-gray-50"
      }`}
      style={
        active ? { background: NAV_ACTIVE_BG, color: NAV_ACTIVE_COLOR } : {}
      }
    >
      <span className={active ? "font-semibold" : "font-medium text-gray-800"}>
        {label}
      </span>
      <span />
    </Link>
  );
}

type Me = { id: string; name?: string; email?: string } | null;

export default function MyPageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  /** ✅ 표시에만 사용할 사용자 정보 (리다이렉트 X) */
  const [me, setMe] = useState<Me>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const r = await fetch("/api/auth/me", {
          cache: "no-store",
          credentials: "include",
        });
        const d = await r.json();
        if (!alive) return;
        setMe(d?.user ?? null);
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  // 간단 스켈레톤 (미들웨어가 비인증은 아예 접근 차단하므로 여기서 리다이렉트 하지 않음)
  if (loading) {
    return (
      <main className="mx-auto max-w-7xl px-6 py-10">
        <div className="flex gap-8">
          <aside className="basis-1/3 shrink-0 max-w-[500px]">
            <div className="h-24 rounded-2xl border bg-white shadow-sm animate-pulse" />
            <div className="mt-4 h-64 rounded-2xl border bg-white shadow-sm animate-pulse" />
          </aside>
          <section className="min-w-0 flex-1">
            <div className="h-72 rounded-2xl border bg-white shadow-sm animate-pulse" />
          </section>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <div className="flex gap-8">
        {/* LEFT: 사이드바 */}
        <aside className="basis-1/3 shrink-0 max-w-[500px]">
          {/* 프로필 */}
          <div className="mb-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden border border-gray-300 shrink-0">
              <Image
                src={profile}
                alt="프로필"
                className="w-full h-full object-contain object-center"
                sizes="40px"
                priority
              />
            </div>
            <div className="leading-tight">
              <p className="text-2xl font-bold">{me?.name ?? "사용자"}</p>
              {me?.email && <p className="mt-0.5 text-gray-600">{me.email}</p>}
            </div>
          </div>

          <div className="h-px bg-gray-200 mb-4" />

          <nav className="space-y-2">
            <NavLink href="/mypage/myprofile" label="회원 정보" />
            <NavLink href="/mypage/myorders" label="주문한 상품" />
            <NavLink href="/mypage/myproducts" label="가입한 상품" />
            <NavLink href="/mypage/mypage/mywithdrawals" label="상품 출금" />
            <NavLink href="/mypage/myaccounts" label="수익 계좌" />
            <NavLink href="/mypage/myinquiries" label="내가 작성한 문의" />
            <div className="my-4 h-px bg-gray-200" />
            <NavLink href="/mypage/mynotifications" label="알림 설정" />
          </nav>
        </aside>

        {/* RIGHT: 페이지별 콘텐츠 */}
        <section className="min-w-0 flex-1">{children}</section>
      </div>
    </main>
  );
}
