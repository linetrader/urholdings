// src/app/(site)/(home)/page.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import useStickyPlaybackRate from "./hooks/useStickyPlaybackRate";

import clickImg from "@/images/click.png";
import event1 from "@/images/event1.png";
import event2 from "@/images/event2.png";
import event3 from "@/images/event3.png";
import companyImg from "@/images/company.jpg";
import mainCompany from "@/images/main_company.png";
import mainDashboard from "@/images/main_dashboard.png";

import { HeroVideo } from "./view/HeroVideo";
import { PromoAndAccount } from "./view/PromoAndAccount";
import { EventCards } from "./view/EventCards";
import { MetricsGrid } from "./view/MetricsGrid";
import { ReviewsSection } from "./view/ReviewsSection";
import type { EventCardData } from "./types/home";
import { METRICS_ITEMS } from "./utils/constants";

const HERO_RATE = 2;

export default function Home() {
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);
  useStickyPlaybackRate(heroVideoRef, HERO_RATE);

  const events: EventCardData[] = [
    {
      title: "이번 달  상품1 이벤트",
      period: "2025.08.01 ~ 2025.08.31",
      img: event1,
    },
    {
      title: "올 해 추천 이벤트",
      period: "2025.01.01 ~ 2025.12.31",
      img: event2,
    },
    {
      title: "이번 달 상품 2 이벤트",
      period: "2025.08.01 ~ 2025.08.31",
      img: event3,
    },
  ];

  return (
    <main className="mx-auto max-w-7xl px-6 pb-20">
      <section className="relative -mt-16 mb-12">
        <HeroVideo refEl={heroVideoRef} src="/videos/main.mp4" />
      </section>

      <section className="mt-10">
        <PromoAndAccount promoImage={clickImg} />
      </section>

      <section className="mt-10 w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]">
        <div className="mx-auto max-w-7xl px-6 py-10">
          <EventCards items={events} />
          <div className="mt-6 flex justify-center">
            <Link
              href="/events"
              className="inline-flex items-center gap-2 rounded-xl bg-gray-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-black"
            >
              현재 진행중인 다른 이벤트 모두 보러가기
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="size-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      <section className="mt-12 w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]">
        <div className="mx-auto max-w-7xl px-6">
          <MetricsGrid items={METRICS_ITEMS} />
        </div>
      </section>

      <section className="mt-8 grid gap-6 sm:grid-cols-2">
        <Link
          href="/company"
          className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#77A8FF] to-[#7EBCFF] p-6 sm:p-8 shadow-sm"
        >
          <div className="grid h-full grid-cols-12 items-center">
            <div className="col-span-12 sm:col-span-7 text-white">
              <h3 className="text-xl sm:text-2xl font-extrabold">회사 소개</h3>
              <p className="mt-3 text-sm sm:text-base/6 opacity-95">
                워딩 홀딩스의 비전과 경영이념이 궁금하다면?
              </p>
            </div>
            <div className="col-span-12 sm:col-span-5 mt-4 sm:mt-0 justify-self-end">
              <div className="relative aspect-[4/3] w-44 sm:w-56 lg:w-64">
                <Image
                  src={mainCompany}
                  alt="회사 소개"
                  fill
                  className="object-contain object-center drop-shadow"
                  sizes="(min-width:1280px) 20vw, (min-width:768px) 28vw, 80vw"
                  priority
                />
              </div>
            </div>
          </div>
          <div className="pointer-events-none absolute inset-0 transition duration-200 group-hover:brightness-[1.03]" />
        </Link>

        <Link
          href="/dashboard"
          className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#77A8FF] to-[#7EBCFF] p-6 sm:p-8 shadow-sm"
        >
          <div className="grid h-full grid-cols-12 items-center">
            <div className="col-span-12 sm:col-span-7 text-white">
              <h3 className="text-xl sm:text-2xl font-extrabold">대시보드</h3>
              <p className="mt-3 text-sm sm:text-base/6 opacity-95">
                내가 투자한 상품이 얼마의 수익을 얻었는지
                <br />
                궁금하다면?
              </p>
            </div>
            <div className="col-span-12 sm:col-span-5 mt-4 sm:mt-0 justify-self-end">
              <div className="relative aspect-[4/3] w-44 sm:w-56 lg:w-64">
                <Image
                  src={mainDashboard}
                  alt="대시보드"
                  fill
                  className="object-contain object-center drop-shadow"
                  sizes="(min-width:1280px) 20vw, (min-width:768px) 28vw, 80vw"
                />
              </div>
            </div>
          </div>
          <div className="pointer-events-none absolute inset-0 transition duration-200 group-hover:brightness-[1.03]" />
        </Link>
      </section>

      <section className="mt-8 overflow-hidden rounded-2xl">
        <video
          className="aspect-[16/9] w-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          poster={companyImg.src}
        >
          <source src="/videos/company.mp4" type="video/mp4" />
        </video>
      </section>

      <section className="mt-10">
        <ReviewsSection />
      </section>
    </main>
  );
}
