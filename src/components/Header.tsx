import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b bg-white/80 backdrop-blur">
      <div className="container mx-auto max-w-6xl px-4 h-14 flex items-center justify-between">
        <Link href="/" className="font-semibold text-lg">
          워딩홀딩스
        </Link>

        <nav className="hidden md:flex items-center gap-5 text-sm">
          <Link href="/products" className="hover:underline">
            투자 상품
          </Link>
          <Link href="/company" className="hover:underline">
            회사소개
          </Link>
          <Link href="/dashboard" className="hover:underline">
            대시보드
          </Link>
          <Link href="/reviews" className="hover:underline">
            가입후기
          </Link>
          <Link href="/events" className="hover:underline">
            이벤트
          </Link>
          <Link href="/support" className="hover:underline">
            고객센터
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <Link
            href="/auth/login"
            className="h-9 px-4 rounded-xl border hover:bg-gray-50"
          >
            로그인
          </Link>
          <Link
            href="/auth/register"
            className="h-9 px-4 rounded-xl bg-gray-900 text-white hover:opacity-90"
          >
            회원가입
          </Link>
        </div>

        {/* 모바일 메뉴는 필요 시 나중에 추가 */}
      </div>
    </header>
  );
}
