// src/app/layout.tsx
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { headers } from "next/headers";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // 미들웨어가 주입한 사용자 식별자
  const h = await headers();
  const authed = Boolean(h.get("x-user-id"));

  console.log("RootLayout", { authed });

  return (
    <html lang="ko">
      {/* 화면 전체 세로 플렉스 */}
      <body className="min-h-screen flex flex-col bg-white text-gray-900">
        <Header authed={authed} />
        {/* 고정 헤더(h-16) 만큼 여백 + 남는 높이 차지 */}
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
