"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import Image from "next/image";
import logo from "@/images/logo.png";
import wLogo from "@/images/w_logo.png";

type Me = { id: string; name?: string; email?: string } | null;

export default function Header() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [me, setMe] = useState<Me | undefined>(undefined);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  async function loadMe() {
    try {
      const r = await fetch(`/api/auth/me?t=${Date.now()}`, {
        cache: "no-store",
        credentials: "include",
      });
      if (r.status === 401) return setMe(null);
      const d = await r.json();
      setMe(d?.user ?? null);
    } catch {
      setMe(null);
    }
  }

  useEffect(() => {
    loadMe();
  }, [pathname]);

  useEffect(() => {
    const onFocus = () => loadMe();
    const onVis = () => document.visibilityState === "visible" && loadMe();
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const authed = !!me;
  const displayName =
    me?.name ?? (me?.email ? me.email.split("@")[0] : "내 계정");

  const isHome = pathname === "/";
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
    { name: "투자상품", href: "/products" },
    { name: "거래내역", href: "/transactions" },
    { name: "출금", href: "/withdraw" },
    { name: "이벤트", href: "/events" },
    { name: "고객센터", href: "/support" },
    { name: "뉴스피드", href: "/newsfeeds" },
  ];
  const MENUS_WITHOUT_AUTH = [...LEFT, ...CENTER];

  const isTransparent = isHome && !scrolled;
  const linkClass = (active: boolean) =>
    [
      "inline-flex items-center px-2 py-1 transition-colors whitespace-nowrap break-keep",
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

  async function handleLogout() {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
        cache: "no-store",
      });
    } finally {
      window.location.replace("/");
    }
  }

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
          <Link href="/" className="flex items-center gap-2">
            <Image src={logoSrc} alt="로고" className="h-6 w-auto" priority />
            <span
              className={[
                "hidden sm:inline font-semibold",
                isTransparent ? "text-white" : "text-gray-900",
              ].join(" ")}
            >
              MH그룹
            </span>
          </Link>

          {/* 가운데 네비 - 줄바꿈 방지 */}
          <nav
            className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:block"
            role="navigation"
          >
            <div
              className={[
                "flex flex-nowrap items-center gap-6 text-sm whitespace-nowrap overflow-x-auto",
                isTransparent ? "text-white" : "text-gray-900",
              ].join(" ")}
            >
              <div className="flex flex-nowrap items-center gap-6">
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
              <div className="flex flex-nowrap items-center gap-6">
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

          <div className="flex items-center gap-4 sm:gap-6">
            {me === undefined ? null : !authed ? (
              <>
                <Link
                  href="/auth/login"
                  className={linkClass(pathname === "/auth/login")}
                >
                  로그인
                </Link>
                <Link
                  href="/auth/register"
                  className={linkClass(pathname === "/auth/register")}
                >
                  회원가입
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/mypage"
                  className={[
                    "text-sm whitespace-nowrap break-keep",
                    isTransparent
                      ? "text-white hover:underline"
                      : "text-gray-900 hover:underline",
                  ].join(" ")}
                >
                  {displayName}님
                </Link>
                <button onClick={handleLogout} className={linkClass(false)}>
                  로그아웃
                </button>
              </>
            )}
          </div>
        </div>

        {/* 모바일 드롭다운 */}
        <div
          className={[
            "md:hidden transition-[max-height] overflow-hidden border-top bg-white",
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
                      "block rounded-md px-3 py-2 whitespace-nowrap break-keep",
                      pathname === n.href
                        ? "bg-gray-100 text-black font-semibold"
                        : "text-gray-700 hover:bg-gray-50 hover:text-black",
                    ].join(" ")}
                  >
                    {n.name}
                  </Link>
                </li>
              ))}

              {me === undefined ? null : !authed ? (
                <>
                  <li>
                    <Link
                      href="/auth/login"
                      className="block rounded-md px-3 py-2 text-gray-700 hover:bg-gray-50"
                    >
                      로그인
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/auth/register"
                      className="block rounded-md px-3 py-2 text-gray-700 hover:bg-gray-50"
                    >
                      회원가입
                    </Link>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <Link
                      href="/mypage"
                      className="block rounded-md px-3 py-2 text-gray-900 font-semibold"
                    >
                      {displayName}님
                    </Link>
                  </li>
                  <li>
                    <button
                      onClick={handleLogout}
                      className="block w-full rounded-md px-3 py-2 text-left text-gray-700 hover:bg-gray-50"
                    >
                      로그아웃
                    </button>
                  </li>
                </>
              )}
            </ul>
          </nav>
        </div>
      </header>

      {/* 고정 헤더 높이 보정 */}
      <div aria-hidden className="h-16" />
    </>
  );
}
