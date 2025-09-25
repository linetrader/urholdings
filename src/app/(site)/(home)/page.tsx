// src/app/page.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import useStickyPlaybackRate from "@/hooks/useStickyPlaybackRate";
import { useCountUp } from "@/hooks/useCountUp";
import { useAccountPanel } from "@/hooks/useAccountPanel";

// 로컬 이미지
import companyImg from "@/images/company.jpg";
import clickImg from "@/images/click.png";
import event1 from "@/images/event1.png";
import event2 from "@/images/event2.png";
import event3 from "@/images/event3.png";
import mainCompany from "@/images/main_company.png";
import mainDashboard from "@/images/main_dashboard.png";
import profile from "@/images/profile.png";

function RightPanel() {
  const { loading, me, subs, isLoggedIn, hasSubs, logout } = useAccountPanel();

  if (loading) {
    return (
      <aside className="md:col-span-1">
        <div className="h-full min-h-[360px] rounded-2xl border bg-white shadow-sm animate-pulse" />
      </aside>
    );
  }

  //  미로그인
  if (!isLoggedIn) {
    return (
      <aside className="md:col-span-1">
        <div className="flex h-full min-h-[360px] flex-col justify-between rounded-2xl border bg-white shadow-sm">
          <div className="px-6 pt-6 text-center">
            <p className="text-sm text-gray-500">
              상품 가입을 위해 로그인을 해주세요
            </p>
            <div className="mt-3 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
          </div>

          <div className="px-6 text-center">
            <h3 className="text-2xl font-extrabold text-gray-900">
              1억 투자하면
            </h3>
            <p className="mt-2 text-base text-gray-700">
              1년간{" "}
              <span className="font-semibold text-blue-600 underline underline-offset-2">
                매월 이자 500만원
              </span>
              을 받을 수 있어요.
            </p>
          </div>

          <div className="grid gap-3 px-6 pb-6">
            <Link
              href="/auth/register"
              className="h-12 rounded-xl border bg-white text-gray-800 font-medium inline-flex items-center justify-center"
            >
              회원가입
            </Link>
            <Link
              href="/auth/login"
              className="h-12 rounded-xl bg-[#4f86ff] text-white font-semibold inline-flex items-center justify-center"
            >
              로그인
            </Link>
          </div>
        </div>
      </aside>
    );
  }

  // 로그인
  return (
    <aside className="md:col-span-1">
      <div className="flex h-full min-h-[360px] flex-col rounded-2xl border bg-white shadow-sm">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="text-base font-semibold text-gray-900">
            {me?.name ?? "사용자"}님
          </div>
          <button
            onClick={logout}
            className="text-sm text-gray-600 hover:underline"
          >
            로그아웃
          </button>
        </div>
        <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />

        <div className="px-6 py-6 flex-1 flex items-center justify-center">
          {!hasSubs ? (
            <div className="text-center">
              <p className="text-sm text-gray-500">가입 중인 상품이 없어요</p>
              <h3 className="mt-3 text-2xl font-extrabold text-gray-900">
                1억 투자하면
              </h3>
              <p className="mt-2 text-base text-gray-700">
                1년간{" "}
                <span className="font-semibold text-blue-600 underline underline-offset-2">
                  매월 이자 500만원
                </span>
                을 받을 수 있어요.
              </p>
            </div>
          ) : (
            <>
              <h4 className="mb-3 text-sm font-medium text-gray-700">
                내 가입 상품
              </h4>
              <ul className="space-y-2">
                {subs.slice(0, 3).map((s) => (
                  <li
                    key={s.id}
                    className="rounded-lg border px-3 py-2 text-sm flex items-center justify-between"
                  >
                    <span className="font-medium text-gray-900">{s.name}</span>
                    <span className="text-gray-600">
                      {(s.principal ?? 0).toLocaleString()}원
                      {typeof s.profit === "number" && (
                        <span className="ml-2 text-blue-600">
                          +{s.profit.toLocaleString()}원
                        </span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        <div className="px-6 pb-6">
          <Link
            href="/products"
            className="h-12 w-full rounded-xl bg-[#4f86ff] text-white font-semibold inline-flex items-center justify-center"
          >
            {hasSubs ? "내 투자상품 보러가기" : "투자상품 보러가기"}
          </Link>
        </div>
      </div>
    </aside>
  );
}

/* ===== CountUp ===== */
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
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let raf = 0;
    let startTime = 0;

    const format = (n: number) =>
      n.toLocaleString("ko-KR", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      });

    const animate = (t: number) => {
      if (!startTime) startTime = t;
      const elapsed = Math.max(0, t - startTime - delay);
      const p = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(to * eased);
      if (p < 1) raf = requestAnimationFrame(animate);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      startTime = 0;
      raf = requestAnimationFrame(animate);
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          // ★ 다시 화면에 들어올 때마다 재시작
          if (e.isIntersecting) start();
        });
      },
      { threshold: 0.35 }
    );

    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, duration, decimals, delay]);

  return (
    <span ref={ref}>
      {count.toLocaleString("ko-KR", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
    </span>
  );
}

/* ===== Page ===== */
const HERO_RATE = 2;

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

  const heroVideoRef = useRef<HTMLVideoElement | null>(null);
  useStickyPlaybackRate(heroVideoRef, HERO_RATE);

  return (
    <main className="mx-auto max-w-7xl px-6 pb-20">
      {/* 1) 상단 전체폭 비디오 */}
      <section className="relative -mt-16 mb-12">
        <div className="relative left-1/2 right-1/2 w-screen -ml-[50vw] -mr-[50vw] overflow-hidden">
          <video
            ref={heroVideoRef}
            className="w-screen h-[60vh] sm:h-[70vh] lg:h-[80vh] object-cover"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster="/images/company-poster.jpg"
            src="/videos/main.mp4"
          >
            <source src="/videos/main.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/25" />
        </div>
      </section>

      {/* 2) 이미지 + 로그인 */}
      <section className="mt-10">
        <div className="grid items-stretch gap-6 md:grid-cols-3">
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
          <RightPanel />
        </div>
      </section>

      {/* 3) 이벤트 3카드 */}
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

      {/* 4) 지표 4카드 */}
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

      {/* 5) 회사 소개 / 대시보드 */}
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
                <br /> 궁금하다면?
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

      {/* 6) 하단 비디오 */}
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
      </section>
    </main>
  );
}
