"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams, useRouter } from "next/navigation";
import Image from "next/image";
import logo from "@/images/logo.png";
import wLogo from "@/images/w_logo.png";

type Me = { id: string; name?: string; email?: string } | null;

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // 로그인 상태: undefined=로딩, null=비로그인, object=로그인
  const [me, setMe] = useState<Me | undefined>(undefined);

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

  // 최초 + 경로 변경 시 재조회
  useEffect(() => {
    loadMe();
  }, [pathname]);

  // 탭 포커스 복귀 시 재조회
  useEffect(() => {
    const onFocus = () => loadMe();
    const onVis = () => document.visibilityState === "visible" && loadMe();
    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  const authed = !!me;
  const displayName =
    me?.name ?? (me?.email ? me.email.split("@")[0] : "내 계정");

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setOpen(false), [pathname]);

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
    { name: "투자 상품", href: "/products" },
    { name: "거래 내역", href: "/transactions" },
    { name: "출금", href: "/withdraw" },
    { name: "이벤트", href: "/events" },
    { name: "고객센터", href: "/support" },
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
                    "text-sm",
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

      <div aria-hidden className="h-16" />
    </>
  );
}
