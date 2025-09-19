// src/components/Header.tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import Image from "next/image";
import logo from "@/images/logo.png";
import wLogo from "@/images/w_logo.png";

export default function Header() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isLegal =
    pathname === "/terms" ||
    pathname === "/privacy" ||
    pathname === "/marketing";
  const isEmbed = searchParams.get("embed") === "1";
  if (isLegal || isEmbed) return null;

  const LEFT = [
    { name: "회사소개", href: "/company" },
    { name: "대시보드", href: "/dashboard" },
  ];
  const CENTER = [
    { name: "투자 상품", href: "/products" },
    { name: "거래 내역", href: "/transactions" },
    { name: "출금", href: "/withdraw" },
    { name: "이벤트", href: "/events" },
    { name: "고객센터", href: "/support" },
  ];
  const RIGHT = [
    { name: "로그인", href: "/auth/login" },
    { name: "회원가입", href: "/auth/register" },
  ];
  const MENUS_WITHOUT_AUTH = [...LEFT, ...CENTER];

  const isTransparent = isHome && !scrolled;

  const linkClass = (active: boolean) =>
    [
      "px-2 py-1 transition-colors",
      isTransparent
        ? "text-white/90 hover:text-white"
        : "text-gray-700 hover:text-black",
      active &&
        (isTransparent
          ? "text-white font-semibold"
          : "text-black font-semibold"),
    ]
      .filter(Boolean)
      .join(" ");

  const logoSrc = isTransparent ? wLogo : logo;

  // lang 쿼리를 추가해 주는 함수
  const withLang = (lang: "ko" | "en") => {
    const sp = new URLSearchParams(searchParams?.toString());
    sp.set("lang", lang);
    const qs = sp.toString();
    return qs ? `${pathname}?${qs}` : `${pathname}?lang=${lang}`;
  };

  return (
    <>
      <header
        className={[
          "fixed inset-x-0 top-0 z-50 transition-all",
          "border-b",
          isTransparent
            ? "bg-transparent border-transparent"
            : "bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/80 border-gray-200 shadow-sm",
        ].join(" ")}
      >
        <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* 로고 */}
          <Link href="/" className="flex items-center gap-2">
            <Image src={logoSrc} alt="로고" className="h-18 w-auto" priority />
            <span
              className={[
                "hidden sm:inline font-semibold",
                isTransparent ? "text-white" : "text-gray-900",
              ].join(" ")}
            >
              MH그룹
            </span>
          </Link>

          {/* 가운데 메뉴 */}
          <nav className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:block">
            <div
              className={[
                "flex items-center text-sm",
                isTransparent ? "text-white" : "text-gray-900",
              ].join(" ")}
            >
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

              <span
                className={[
                  "mx-6 select-none",
                  isTransparent ? "text-white/40" : "text-gray-300",
                ].join(" ")}
              >
                |
              </span>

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

          {/* 오른쪽 메뉴 + 언어 전환 */}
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

            {/* 언어 스위처: ?lang=ko / ?lang=en */}
            <Link href={withLang("ko")} className={linkClass(false)}>
              한국어
            </Link>
            <Link href={withLang("en")} className={linkClass(false)}>
              English
            </Link>

            {/* 모바일 메뉴 버튼 */}
            <button
              type="button"
              aria-label="메뉴 열기"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className={[
                "md:hidden inline-flex h-9 w-9 items-center justify-center rounded-md border transition-colors",
                isTransparent
                  ? "border-white/30 bg-white/10 text-white hover:bg-white/20"
                  : "border-gray-200 bg-white/80 text-gray-700 hover:bg-white",
              ].join(" ")}
            >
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

        {/* 모바일 드롭다운 */}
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
              {/* 모바일에서도 언어 선택 */}
              <li className="flex gap-3 pt-2">
                <Link href={withLang("ko")} className="text-gray-700">
                  한국어
                </Link>
                <Link href={withLang("en")} className="text-gray-700">
                  English
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>
      <div aria-hidden className="h-16" />
    </>
  );
}
