// src/app/admin/layout.tsx
// import { redirect } from "next/navigation";
// import { getSessionRole } from "@/lib/auth";
import Link from "next/link";
import Image from "next/image";
import wLogo from "@/images/w_logo.png";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // const role = await getSessionRole();
  // if (role !== "admin") redirect("/login");

  // 💡 깔끔한 대분류/소분류 구조
  const NAV = [
    {
      section: "회원",
      items: [
        { label: "회원 관리", href: "/admin/members" },
        { label: "삭제 회원 관리", href: "/admin/members/deleted" },
        { label: "회원 문의", href: "/admin/members/inquiries" },
        { label: "회원 상품 관리", href: "/admin/members/products" },
        { label: "출금 요청 관리", href: "/admin/members/withdrawals" },
      ],
    },
    {
      section: "홈페이지",
      items: [
        { label: "홈페이지 동영상 관리", href: "/admin/site/videos" },
        { label: "이벤트 관리", href: "/admin/site/events" },
        { label: "뉴스피드 관리", href: "/admin/site/newsfeeds" },
      ],
    },
    {
      section: "상품",
      items: [{ label: "상품 관리", href: "/admin/products" }],
    },
  ];

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* 사이드바 */}
      <aside className="w-64 bg-[#11213A] text-white hidden md:flex flex-col">
        <div className="h-16 flex items-center px-5">
          <Link href="/admin" className="flex items-center gap-2">
            <Image src={wLogo} alt="로고" priority className="h-18 w-auto" />
            <span className="hidden sm:inline font-semibold text-white">
              MH그룹
            </span>
          </Link>
        </div>

        <nav className="flex-1 p-3 overflow-y-auto text-sm">
          {NAV.map((group) => (
            <div key={group.section} className="mt-6 first:mt-2">
              <div className="px-3 mb-2 text-[11px] uppercase tracking-wider text-white/60">
                {group.section}
              </div>
              <ul className="space-y-1">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block px-3 py-2 rounded hover:bg-white/10"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </aside>

      {/* 메인 영역 */}
      <div className="flex-1 flex flex-col">
        <header className="h-16 border-b bg-white flex items-center justify-end px-4 text-sm text-gray-600">
          <Link href="/logout" className="hover:text-gray-900">
            로그아웃
          </Link>
        </header>
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}
