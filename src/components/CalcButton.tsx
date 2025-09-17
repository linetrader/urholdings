// src/components/CalcButton.tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import calcIcon from "@/images/calc-navy.png"; // 투명배경 계산기 아이콘
import CalcModal from "@/components/CalcModal";

export default function CalcButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* ✅ 오른쪽 하단 고정, 채팅 버튼보다 살짝 위 */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="수익률 계산기"
        className="
          fixed
          right-6
          bottom-24    /* 채팅버튼 bottom-6 보다 위쪽 */
          z-[1000]
          flex h-14 w-14 items-center justify-center
          rounded-full bg-white shadow-lg ring-1 ring-gray-200
          hover:scale-105 transition-transform
          overflow-hidden
        "
      >
        <Image
          src={calcIcon}
          alt="계산기 아이콘"
          fill
          sizes="56px"
          className="object-contain"
          priority={false}
        />
      </button>

      {/* 모달 */}
      <CalcModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
