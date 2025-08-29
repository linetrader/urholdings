// src/app/company/page.tsx
import Image from "next/image";
import Link from "next/link";
import companyImg from "@/images/company.jpg";
import initiativeImg from "@/images/initiative.jpg";
import challengeImg from "@/images/challenge.jpg";
import smartImg from "@/images/smart.jpg";
import respectImg from "@/images/respect.jpg";

export default function Company() {
  return (
    // ✅ 컨테이너 폭/패딩을 다른 페이지와 동일하게
    <main className="mx-auto max-w-7xl px-4 md:px-6 pt-16 pb-20">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-2xl">
        {/* 비디오 배경 */}
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src="/videos/company.mp4" type="video/mp4" />
          브라우저가 video 태그를 지원하지 않습니다.
        </video>

        {/* 오버레이 */}
        <div className="relative z-10 bg-black/40 text-white">
          <div className="p-8 md:p-12 lg:p-16">
            <h1 className="text-3xl font-bold sm:text-5xl">비전 & 경영이념</h1>
            <p className="mt-4 max-w-2xl text-sm sm:text-base text-white/90">
              고객의 가치를 최우선으로, 데이터와 기술로 금융의 새 기준을
              만듭니다.
            </p>
          </div>
        </div>
      </section>

      {/* 메인 카피 + 썸네일 */}
      <section className="mt-14 grid gap-8 md:grid-cols-2">
        {/* 이미지 */}
        <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
          <Image
            src={companyImg}
            alt="회사 전경 이미지"
            fill
            className="object-cover"
          />
        </div>

        {/* 텍스트 */}
        <div className="rounded-2xl bg-white p-8 shadow-sm">
          <h2 className="text-xl font-semibold">
            고객과 미래를 바라보는
            <br />
            워딩홀딩스의 시선
          </h2>
          <p className="mt-4 leading-7 text-gray-600">
            우리는 투명한 정보와 안정적인 기술을 바탕으로 신뢰받는 파트너가
            되겠습니다. 작은 개선을 반복해 큰 변화를 만들고, 더 나은 재무 경험을
            제공합니다.
          </p>
        </div>
      </section>

      {/* 3 카드(미션/비전/핵심가치 요약) */}
      <section className="mt-14 grid gap-6 md:grid-cols-3">
        {[
          { title: "Mission", desc: "누구나 신뢰할 수 있는 투자 경험을 제공" },
          { title: "Vision", desc: "데이터 기반의 초개인화 금융 플랫폼" },
          { title: "Value", desc: "투명성 · 책임감 · 속도 · 협업" },
        ].map((c) => (
          <div
            key={c.title}
            className="rounded-2xl border bg-white p-6 shadow-sm"
          >
            <h3 className="text-lg font-semibold">{c.title}</h3>
            <p className="mt-2 text-gray-600">{c.desc}</p>
          </div>
        ))}
      </section>

      {/* 핵심가치 그리드 */}
      <section className="mt-16">
        <div className="grid gap-8 md:grid-cols-2">
          {VALUES.map((v) => (
            <div key={v.k} className="overflow-hidden rounded-2xl shadow-sm">
              <Image
                src={v.img}
                alt={v.title}
                className="h-48 w-full object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold">{v.title}</h3>
                <p className="mt-2 text-gray-600">{v.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mt-16 rounded-2xl bg-gray-50 p-8 text-center">
        <h5 className="text-lg font-semibold">더 알고 싶으신가요?</h5>
        <p className="mt-2 text-gray-600">
          서비스와 제휴 문의는 고객센터로 연락 주세요.
        </p>
        <div className="mt-4">
          <Link
            href="/support"
            className="font-medium text-gray-800 hover:underline"
          >
            고객센터 바로가기 →
          </Link>
        </div>
      </section>
    </main>
  );
}

const VALUES = [
  {
    k: "Initiative",
    title: "Initiative",
    desc: "주도적으로 문제를 정의하고, 가장 빠른 해결책을 제안합니다.",
    img: initiativeImg,
  },
  {
    k: "Challenge",
    title: "Challenge",
    desc: "현상 유지를 경계하고, 데이터로 더 나은 방법을 탐구합니다.",
    img: challengeImg,
  },
  {
    k: "Smart",
    title: "Smart",
    desc: "핵심에 집중하고, 효율적으로 일합니다.",
    img: smartImg,
  },
  {
    k: "Respect",
    title: "Respect",
    desc: "상호 존중을 바탕으로 투명하게 소통합니다.",
    img: respectImg,
  },
];
