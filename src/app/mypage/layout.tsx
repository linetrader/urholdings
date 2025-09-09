"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import profile from "@/images/profile.png"; // 프로필 이미지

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

export default function MyPageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <div className="flex gap-8">
        {/* LEFT: 사이드바 */}
        <aside className="basis-1/3 shrink-0 max-w-[500px]">
          {/* 프로필 블록 */}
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
              <p className="text-2xl font-bold">김미정</p>
              <p className="mt-0.5 text-gray-600">test@gmail.com</p>
            </div>
          </div>

          {/* 구분선 */}
          <div className="h-px bg-gray-200 mb-4" />

          {/* 메뉴 */}

          <nav className="space-y-2">
            <NavLink href="/mypage/myprofile" label="회원 정보" />
            <NavLink href="/mypage/myproducts" label="가입한 상품" />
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
