// src/components/Header.tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import logo from "@/images/logo.png";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // 라우트 변경 시 모바일 메뉴 닫기
    setOpen(false);
  }, [pathname]);

  const LEFT = [
    { name: "회사소개", href: "/company" },
    { name: "대시보드", href: "/dashboard" },
  ];

  const CENTER = [
    { name: "투자 상품", href: "/products" },
    { name: "거래 내역", href: "/transactions" },
    { name: "출금", href: "/withdraw" },
    { name: "고객센터", href: "/support" },
  ];

  const RIGHT = [
    { name: "로그인", href: "/auth/login" },
    { name: "회원가입", href: "/auth/register" },
  ];

  const MENUS_WITHOUT_AUTH = [...LEFT, ...CENTER];

  const linkClass = (active: boolean) =>
    [
      "px-2 py-1 transition-colors",
      "text-gray-700",
      "hover:text-black hover:font-semibold",
      active && "text-black font-semibold",
    ]
      .filter(Boolean)
      .join(" ");

  return (
    <header className="fixed top-0 left-0 right-0 z-40 border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* 로고 */}
        <Link href="/" className="flex items-center gap-2">
          <Image src={logo} alt="로고" className="h-8 w-auto" priority />
          <span className="hidden sm:inline font-semibold">워딩홀딩스</span>
        </Link>

        {/* 데스크톱 내비게이션 (가운데 고정) */}
        <nav className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:block">
          <div className="flex items-center text-sm">
            {/* 왼쪽 묶음 */}
            <div className="flex items-center gap-6">
              {LEFT.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  className={linkClass(pathname === n.href)}
                >
                  {n.name}
                </Link>
              ))}
            </div>

            {/* 구분자 */}
            <span className="mx-6 select-none text-gray-300">|</span>

            {/* 중앙 묶음 */}
            <div className="flex items-center gap-6">
              {CENTER.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  className={linkClass(pathname === n.href)}
                >
                  {n.name}
                </Link>
              ))}
            </div>
          </div>
        </nav>

        {/* 오른쪽: 로그인/회원가입 (모바일/데스크톱 공통 노출) */}
        <div className="flex items-center gap-4 sm:gap-6">
          {RIGHT.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={linkClass(pathname === n.href)}
            >
              {n.name}
            </Link>
          ))}

          {/* 모바일 햄버거 버튼 (md 이상에서는 감춤) */}
          <button
            type="button"
            aria-label="메뉴 열기"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-md border bg-white/70 text-gray-700 shadow-sm hover:bg-white"
          >
            {/* 3선 아이콘 */}
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* 모바일 드롭다운 메뉴 (로그인/회원가입 제외) */}
      <div
        className={[
          "md:hidden transition-[max-height] overflow-hidden border-t bg-white",
          open ? "max-h-96" : "max-h-0",
        ].join(" ")}
      >
        <nav className="px-4 py-3 sm:px-6">
          <ul className="space-y-1 text-sm">
            {MENUS_WITHOUT_AUTH.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  className={[
                    "block rounded-md px-3 py-2",
                    pathname === n.href
                      ? "bg-gray-100 text-black font-semibold"
                      : "text-gray-700 hover:bg-gray-50 hover:text-black",
                  ].join(" ")}
                >
                  {n.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
