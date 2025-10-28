// src/app/(site)/layout.tsx
"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

// 고정 버튼들
import ChatButton from "@/components/ChatButton";
import CalcButton from "@/components/CalcButton";
import ConfirmDialog from "@/components/ConfirmDialog";
import ClientChatMount from "@/components/ClientChatMount";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />

      {/* 고정 플로팅 영역: 메인 사이트 전용 */}
      <div className="fixed bottom-6 right-6 z-[60] flex flex-col gap-3">
        <ChatButton />
        <CalcButton />
      </div>

      {/* 전역 모달/포탈 마운트 및 확인 다이얼로그 */}
      <ClientChatMount />
      <ConfirmDialog
        open={false}
        title=""
        message=""
        onCancel={() => {}}
        onConfirm={() => {}}
      />
    </>
  );
}
