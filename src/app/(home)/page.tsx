// src/app/page.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

// 로컬 이미지
import companyImg from "@/images/company.jpg";
import clickImg from "@/images/click.png";
import event1 from "@/images/event1.png";
import event2 from "@/images/event2.png";
import event3 from "@/images/event3.png";
import mainCompany from "@/images/main_company.png";
import mainDashboard from "@/images/main_dashboard.png";
import profile from "@/images/profile.png";

/* =========================
   숫자 카운트업 (스크롤로 보일 때 시작)
   ========================= */
function CountUp({
  to,
  duration = 2000,
  decimals = 0,
  delay = 0,
}: {
  to: number;
  duration?: number;
  decimals?: number;
  delay?: number;
}) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement | null>(null);

  // 가시영역에 들어오면 시작
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !started) {
            setStarted(true);
          }
        });
      },
      { threshold: 0.35 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [started]);

  // 애니메이션
  useEffect(() => {
    if (!started) return;
    let startTime = 0;
    let raf = 0;

    const step = (t: number) => {
      if (!startTime) startTime = t;
      const elapsed = Math.max(0, t - startTime - delay);
      const p = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(to * eased);

      if (p < 1) {
        raf = requestAnimationFrame(step);
      }
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [started, to, duration, delay]);

  const formatted = count.toLocaleString("ko-KR", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return <span ref={ref}>{formatted}</span>;
}

export default function Home() {
  const events = [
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

  // ▶ 상단 히어로 비디오 배속
  const HERO_RATE = 2;
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const v = heroVideoRef.current;
    if (!v) return;

    const applyRate = () => {
      v.defaultPlaybackRate = HERO_RATE;
      v.playbackRate = HERO_RATE;
    };

    const onLoaded = () => applyRate();
    const onPlay = () => applyRate();

    v.addEventListener("loadedmetadata", onLoaded);
    v.addEventListener("play", onPlay);

    applyRate();
    v.play().catch(() => {});

    const t = setInterval(applyRate, 200);
    const timeout = setTimeout(() => clearInterval(t), 1200);

    return () => {
      v.removeEventListener("loadedmetadata", onLoaded);
      v.removeEventListener("play", onPlay);
      clearInterval(t);
      clearTimeout(timeout);
    };
  }, [HERO_RATE]);

  return (
    <main className="mx-auto max-w-7xl px-6 pb-20">
      {/* 1) 상단 전체폭 비디오 (헤더와 겹치게 -mt-16 유지) */}
      <section className="relative -mt-16 mb-12">
        <div className="relative left-1/2 right-1/2 w-screen -ml-[50vw] -mr-[50vw] overflow-hidden">
          <video
            ref={heroVideoRef}
            className="w-screen h-[60vh] sm:h-[70vh] lg:h-[80vh] object-cover"
            autoPlay
            loop
            muted
            playsInline
          >
            <source src="/videos/main.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/25" />
        </div>
      </section>

      {/* 2) 이미지(2) + 로그인(1) : 섹션 간 간격 통일 (mt-10) */}
      <section className="mt-10">
        <div className="grid items-stretch gap-6 md:grid-cols-3">
          {/* LEFT: 프로모션 이미지 */}
          <figure className="md:col-span-2 rounded-2xl shadow-sm overflow-hidden">
            <div className="relative h-[320px] md:h-[360px] lg:h-[400px]">
              <Image
                src={clickImg}
                alt="프로모션 이미지"
                fill
                className="object-cover object-center"
                sizes="(min-width:768px) 66vw, 100vw"
                priority
              />
            </div>
          </figure>

          {/* RIGHT: 로그인 패널 */}
          <aside className="md:col-span-1">
            <div className="flex h-full min-h-[320px] md:min-h-[360px] lg:min-h-[400px] flex-col justify-between rounded-2xl border bg-white shadow-sm">
              <div className="relative px-6 pt-6 pb-4">
                <p className="text-center text-sm text-gray-500">
                  상품 가입을 위해 로그인을 해주세요
                </p>
                <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
              </div>

              <div className="px-6 text-center">
                <h3 className="text-xl sm:text-[20px] font-bold text-gray-900">
                  1억 투자하면
                </h3>
                <p className="mt-2 text-[15px] text-gray-700 leading-relaxed">
                  1년간{" "}
                  <span className="font-semibold text-blue-600 underline underline-offset-2">
                    매월 이자율 5%
                  </span>{" "}
                  <br />
                  받을 수 있어요.
                </p>
              </div>

              <div className="grid gap-3 px-6 pb-6">
                <Link
                  href="/auth/register"
                  className="h-11 rounded-xl border text-gray-700 font-medium inline-flex items-center justify-center hover:bg-gray-50"
                >
                  회원가입
                </Link>
                <Link
                  href="/auth/login"
                  className="h-11 rounded-xl bg-[#4f86ff] text-white font-semibold inline-flex items-center justify-center hover:bg-[#4379ff]"
                >
                  로그인
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* 3) 이벤트 3카드 (풀블리드) */}
      <section className="mt-10 w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]">
        <div className="mx-auto max-w-7xl px-6 py-10">
          <div className="grid gap-6 sm:grid-cols-3">
            {events.map((c, idx) => (
              <div
                key={c.title}
                className="overflow-hidden rounded-2xl bg-white shadow-sm"
              >
                <div className="relative aspect-[4/3] flex items-center justify-center bg-gray-50">
                  <Image
                    src={c.img}
                    alt={c.title}
                    className="object-contain object-center p-8 w-full h-full"
                    sizes="(min-width:1280px) 20vw, (min-width:768px) 33vw, 100vw"
                    priority={idx === 0}
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold">{c.title}</h3>
                  <p className="mt-1 text-sm text-gray-500">{c.period}</p>
                </div>
              </div>
            ))}
          </div>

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
      {/* 4) 지표 4카드 (Chip Compact) */}
      {/* 4) 지표 4카드 (파란 칩 통일) */}
      <section className="mt-12 w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-5 sm:grid-cols-4">
            {[
              {
                label: "누적 가입자 수",
                unit: "명",
                value: 9716,
                chip: "9월 ▲ 1,728",
              },
              {
                label: "누적 투자금액",
                unit: "억원",
                value: 312,
                chip: "9월 ▲ 31.4",
              },
              { label: "고객 만족도", unit: "%", value: 98.5, chip: "2025.9~" },
              { label: "이자 지급률", unit: "%", value: 100, chip: "2025.9~" },
            ].map((m, i) => (
              <div
                key={i}
                className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100 text-center"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-gray-600">{m.label}</p>
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#4f86ff]/10 text-[#4f86ff] font-medium">
                    {m.chip}
                  </span>
                </div>
                <div className="mt-3">
                  <span className="align-baseline text-3xl/tight font-extrabold text-gray-900">
                    <CountUp to={m.value} decimals={m.unit === "%" ? 1 : 0} />
                  </span>
                  <span className="ml-1 align-baseline text-lg font-semibold text-gray-800">
                    {m.unit}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5) 회사 소개 / 대시보드 타일 */}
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
                내가 투자한 상품이 얼마의 수익을 얻었는지 궁금하다면?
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

      {/* 6) 하단 큰 비디오 섹션 */}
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

      {/* 7) 가입 후기 */}
      <section className="mt-10">
        <h3 className="mb-4 text-lg font-semibold">가입 후기</h3>
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            {
              name: "김OO",
              body: "처음 투자도 어렵지 않게 시작할 수 있었어요. 수익/위험 정보가 명확합니다.",
              amount: "가입금액: 100,000,000원",
              fixed: "고정 출자금: 500,000원",
              profit: "지금까지 수익: 120,000원",
            },
            {
              name: "이OO",
              body: "데이터 기반 알림과 분석이 좋아요. 포트폴리오 리밸런싱도 간단합니다.",
              amount: "가입금액: 200,000,000원",
              fixed: "고정 출자금: 1,000,000원",
              profit: "지금까지 수익: 350,000원",
            },
            {
              name: "박OO",
              body: "입출금이 빠르고, UI가 깔끔해서 매일 확인하게 됩니다.",
              amount: "가입금액: 500,000,000원",
              fixed: "고정 출자금: 200,000원",
              profit: "지금까지 수익: 60,000원",
            },
          ].map((r) => (
            <div
              key={r.name}
              className="rounded-2xl border bg-white p-5 shadow-sm flex flex-col"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="h-10 w-10 overflow-hidden rounded-full">
                  <Image
                    src={profile}
                    alt={r.name}
                    className="object-contain object-center w-full h-full"
                    sizes="40px"
                    priority
                  />
                </div>
                <span className="font-semibold text-gray-900">{r.name}</span>
              </div>
              <div className="flex text-yellow-400 mb-2">
                {"★★★★★".split("").map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>
              <p className="text-gray-600 flex-1">{r.body}</p>
              <hr className="my-4 border-gray-200" />
              <div className="space-y-1 text-sm text-gray-700">
                <p>{r.amount}</p>
                <p>{r.fixed}</p>
                <p>{r.profit}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-center">
          <Link
            href="/events"
            className="inline-flex items-center gap-2 rounded-xl bg-gray-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-black"
          >
            더 많은 후기 모두 보러가기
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
      </section>
    </main>
  );
}
