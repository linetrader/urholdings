// src/app/layout.tsx
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      {/* 화면 전체 세로 플렉스 */}
      <body className="min-h-screen flex flex-col bg-white text-gray-900">
        <Header />
        {/* 고정 헤더(h-16) 만큼 여백 + 남는 높이 차지 */}
        <main className="flex-1 pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
