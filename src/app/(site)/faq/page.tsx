// app/faq/page.tsx – FAQ 아코디언 페이지
"use client";

import { useState } from "react";

type FaqItem = {
  id: string;
  q: string;
  a: string;
};

const FAQS: FaqItem[] = [
  {
    id: "1",
    q: "정책결정에서 우대를 확인할 수 있나요?",
    a: "서비스 내 공지사항과 마이페이지 > 알림에서 확인하실 수 있습니다. 개별 알림을 허용하시면 주요 변경 시 푸시/메일로도 안내됩니다.",
  },
  {
    id: "2",
    q: "정책적인 절차와 목적은 무엇인가요?",
    a: "서비스 이용자의 권익보호와 안정적 운영을 위한 내부 규정이며, 관련 법령과 가이드라인을 준수합니다.",
  },
  {
    id: "3",
    q: "작업 이후 결과는 언제쯤 받을 수 있을까요?",
    a: "영업일 기준 1~3일 내 처리되며, 복잡도에 따라 상이할 수 있습니다. 처리 완료 시 알림으로 안내됩니다.",
  },
  {
    id: "4",
    q: "작업의 진행 현황을 단계별로 확인할 수 있나요?",
    a: "마이페이지 > 진행현황에서 단계별 상태를 확인할 수 있습니다. 추가 서류가 필요하면 알림으로 요청드립니다.",
  },
  {
    id: "5",
    q: "지도특화(혹은 관련)된 작업은 어떻게 진행되나요?",
    a: "사전 상담 후 요구사항을 정리하여 맞춤형으로 진행합니다. 일정/비용은 확정안 공유 후 동의 절차를 거칩니다.",
  },
  {
    id: "6",
    q: "블록프로토콜 혹은 연계된 방식으로 진행되는 건가요?",
    a: "외부 연계가 필요한 경우 사전에 고지하고 동의를 받습니다. 기본 기능은 단독으로도 이용 가능합니다.",
  },
  {
    id: "7",
    q: "상품 및 서비스 환불은 어떻게 진행되나요?",
    a: "관련 법령 및 약관에 따라 청약철회 기간 내에는 전액 환불 가능하며, 이후에는 제공 범위에 비례하여 부분 환불됩니다.",
  },
  {
    id: "8",
    q: "취소 혹은 환불 규정에 대해 알려 주세요.",
    a: "작업 시작 전에는 전액 환불됩니다. 작업 시작 후에는 진행률에 따라 비용이 산정됩니다. 자세한 내용은 약관을 확인해 주세요.",
  },
  {
    id: "9",
    q: "진행에 필요한 문서는 어떤 것인가요?",
    a: "신분 확인 서류, 요청서(양식), 선택적으로 추가 증빙이 필요할 수 있습니다. 모든 정보는 암호화 저장됩니다.",
  },
  {
    id: "10",
    q: "빠른상담 연결이나 최종확정 문의까지 예약도 가능한가요?",
    a: "네, 고객센터를 통해 당일 콜백 예약이 가능합니다. 평일 10:00~18:00 운영(점심 11:30~13:00).",
  },
];

export default function FaqPage() {
  const [openIds, setOpenIds] = useState<Set<string>>(new Set());

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const expandAll = () => setOpenIds(new Set(FAQS.map((f) => f.id)));
  const collapseAll = () => setOpenIds(new Set());

  return (
    <main className="mx-auto max-w-4xl px-4 md:px-6 py-10">
      <header className="mb-6">
        <h1 className="text-[22px] md:text-2xl font-extrabold text-gray-900">
          자주 묻는 질문
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          궁금하신 질문을 선택하면 답변이 펼쳐집니다.
        </p>
      </header>

      {/* 컨트롤 */}
      <div className="mb-3 flex items-center gap-2 text-sm">
        <button
          onClick={expandAll}
          className="h-9 rounded-[10px] border border-gray-300 bg-white px-3 hover:bg-gray-50"
        >
          전체 펼치기
        </button>
        <button
          onClick={collapseAll}
          className="h-9 rounded-[10px] border border-gray-300 bg-white px-3 hover:bg-gray-50"
        >
          전체 접기
        </button>
      </div>

      {/* 카드 래퍼 */}
      <section className="rounded-[24px] border border-gray-200 bg-white p-2 sm:p-3 md:p-4 shadow-sm">
        <div className="divide-y divide-gray-200">
          {FAQS.map((item, i) => (
            <FaqRow
              key={item.id}
              index={i + 1}
              item={item}
              isOpen={openIds.has(item.id)}
              onToggle={() => toggle(item.id)}
            />
          ))}
        </div>
      </section>
    </main>
  );
}

function FaqRow({
  index,
  item,
  isOpen,
  onToggle,
}: {
  index: number;
  item: FaqItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const num = String(index).padStart(2, "0");

  return (
    <div className="py-2 md:py-2.5">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={`faq-${item.id}`}
        onClick={onToggle}
        className="w-full flex items-center gap-3 md:gap-4 text-left"
      >
        {/* 번호 */}
        <span className="w-8 md:w-10 shrink-0 text-sm md:text-base font-bold tabular-nums text-indigo-500">
          {num}
        </span>

        {/* Q 아이콘 */}
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-50 text-[11px] font-bold text-indigo-500 ring-1 ring-indigo-100">
          Q
        </span>

        {/* 질문 */}
        <span className="flex-1 truncate text-sm md:text-base text-gray-900">
          {item.q}
        </span>

        {/* 화살표 */}
        <Chevron isOpen={isOpen} />
      </button>

      {/* 답변 */}
      <div
        id={`faq-${item.id}`}
        className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="pl-[calc(2rem+2.5rem)] pr-10 md:pr-12 pt-2 pb-2 text-sm leading-relaxed text-gray-700">
            {item.a}
          </div>
        </div>
      </div>
    </div>
  );
}

function Chevron({ isOpen }: { isOpen: boolean }) {
  return (
    <svg
      className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
        isOpen ? "rotate-180" : "rotate-0"
      }`}
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.25a.75.75 0 01-1.06 0L5.25 8.29a.75.75 0 01-.02-1.08z" />
    </svg>
  );
}
