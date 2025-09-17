// app/events/[id]/page.tsx
"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import Image from "next/image";
import eventDetailImg from "@/images/eventdetail.png";

// 테스트용 이벤트 데이터 (나중에 백엔드 fetch로 교체)
const EVENTS = [
  {
    id: "sep-prod1",
    title: "이번 달 상품1 이벤트",
    period: "2025.09.01 ~ 2025.09.30",
    description: "이번 달 상품1 이벤트의 상세 내용이 들어갑니다.",
  },
  {
    id: "referral-2025",
    title: "올 해 추천 이벤트",
    period: "2025.01.01 ~ 2025.12.31",
    description: "추천 이벤트 상세 내용이 들어갑니다.",
  },
  {
    id: "sep-prod2",
    title: "이번 달 상품 2 이벤트",
    period: "2025.09.01 ~ 2025.09.30",
    description: "상품2 이벤트 상세 내용이 들어갑니다.",
  },
  {
    id: "newyear-2025",
    title: "2025 신년 이벤트 (마감)",
    period: "2025.01.01 ~ 2025.01.31",
    description: "신년 이벤트 상세 내용이 들어갑니다.",
  },
  {
    id: "spring-2025",
    title: "2025 봄 이벤트 (마감)",
    period: "2025.03.01 ~ 2025.05.31",
    description: "봄 이벤트 상세 내용이 들어갑니다.",
  },
];

export default function EventDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id;

  const [event, setEvent] = useState<(typeof EVENTS)[0] | null>(null);

  useEffect(() => {
    const found = EVENTS.find((ev) => ev.id === id);
    setEvent(found || null);
  }, [id]);

  if (!event)
    return <p className="text-center py-10">이벤트를 찾을 수 없습니다.</p>;

  return (
    <div className="min-h-screen p-6 flex justify-center">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-2xl p-6 flex flex-col space-y-6">
        {/* 이벤트 제목 */}
        <h1 className="text-2xl font-bold ">{event.title}</h1>

        {/* 이벤트 기간 */}
        <div className="bg-white border-b border-gray-300 ">
          <h3 className="text-gray-700 font-medium">{event.period}</h3>
        </div>

        {/* 이벤트 이미지 */}
        {/* 이벤트 이미지 */}
        <div className="relative w-full aspect-[3/4] rounded-lg overflow-hidden">
          <Image
            src={eventDetailImg}
            alt="이벤트 이미지"
            fill
            className="object-contain"
          />
        </div>

        {/* 이벤트 상세 내용 */}
        <p className="text-gray-800">{event.description}</p>

        {/* 목록으로 버튼 */}
        <button
          onClick={() => router.push("/events")}
          className="mt-4 w-full rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-900 shadow-sm hover:bg-gray-100"
        >
          목록으로
        </button>
      </div>
    </div>
  );
}
