"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

/** 이미지(static import) */
import ev1 from "@/images/event_event1.png";
import ev2 from "@/images/event_event2.png";
import ev3 from "@/images/event_event3.png";
import ev4 from "@/images/event_event4.png";
import ev5 from "@/images/event_event5.png";

/** 이벤트 카드 타입 */
type EventCard = {
  id: string;
  title: string;
  period: string; // "YYYY.MM.DD ~ YYYY.MM.DD"
  href: string;
  img: StaticImageData; // 4:3 권장(예: 1200x900)
  tag?: string; // 배지(선택): "진행중" / "마감" 등
};

/** 데이터: 요청안대로 교체 */
const EVENTS: EventCard[] = [
  {
    id: "sep-prod1",
    title: "이번 달 상품1 이벤트",
    period: "2025.09.01 ~ 2025.09.30",
    href: "/events/sep-prod1",
    img: ev1,
    tag: "진행중",
  },
  {
    id: "referral-2025",
    title: "올 해 추천 이벤트",
    period: "2025.01.01 ~ 2025.12.31",
    href: "/events/referral-2025",
    img: ev2,
    tag: "진행중",
  },
  {
    id: "sep-prod2",
    title: "이번 달 상품 2 이벤트",
    period: "2025.09.01 ~ 2025.09.30",
    href: "/events/sep-prod2",
    img: ev3,
    tag: "진행중",
  },
  {
    id: "newyear-2025",
    title: "2025 신년 이벤트 (마감)",
    period: "2025.01.01 ~ 2025.01.31",
    href: "/events/newyear-2025",
    img: ev4,
    tag: "마감",
  },
  {
    id: "spring-2025",
    title: "2025 봄 이벤트 (마감)",
    period: "2025.03.01 ~ 2025.05.31",
    href: "/events/spring-2025",
    img: ev5,
    tag: "마감",
  },
];

/** 4:3 고정 비율 카드 그리드 */
export default function EventsGrid() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 md:px-8 py-6 md:py-10">
      <header className="mb-5 md:mb-8">
        <h2 className="text-xl md:text-2xl font-extrabold text-gray-900">
          진행중인 이벤트
        </h2>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {EVENTS.map((ev) => (
          <EventCardItem key={ev.id} card={ev} />
        ))}
      </div>
    </section>
  );
}

function EventCardItem({ card }: { card: EventCard }) {
  return (
    <Link
      href={card.href}
      aria-label={card.title}
      className="group block rounded-2xl border border-gray-200 bg-white shadow-sm transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-md"
    >
      {/* 이미지: 4:3 고정 비율 */}
      {/* 이미지: 4:3 고정 비율 */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-2xl">
        <Image
          src={card.img}
          alt={card.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          priority={false}
        />
        {card.tag && (
          <span
            className={`absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold ring-1 ring-black/5
      ${card.tag === "진행중" ? "text-green-600" : ""}
      ${card.tag === "마감" ? "text-red-600" : ""}`}
          >
            {card.tag}
          </span>
        )}
      </div>

      {/* 텍스트 영역 */}
      <div className="p-4 md:p-5">
        <h3 className="line-clamp-2 text-[17px] md:text-[18px] font-semibold text-gray-900">
          {card.title}
        </h3>
        <p className="mt-1 text-sm text-gray-500">{card.period}</p>
      </div>
    </Link>
  );
}
