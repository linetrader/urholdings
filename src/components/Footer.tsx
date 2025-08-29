"use client";

import Image from "next/image";
import logoNoBg from "@/images/logo_no_bg.png";

export default function Footer() {
  return (
    <footer className="bg-[#f9f9f9] tracking-widest">
      <div className="container mx-auto max-w-7xl px-10 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-end">
          {/* 왼쪽 */}
          <div className="flex flex-col">
            <Image src={logoNoBg} alt="로고" width={100} height={56} priority />

            <div className="mt-2 space-y-2 text-gray-700 text-lg leading-relaxed">
              <p>© 주식회사 워딩홀딩스</p>
              <p className="flex flex-wrap items-center gap-x-6">
                <span>
                  대표 <span className="font-medium">김명한</span>
                </span>
                <span>
                  사업자 등록번호 : <span className="ml-2">000-000-00000</span>
                </span>
              </p>
              <p>
                이메일 :{" "}
                <span className="ml-1">contact@wordingholdings.com</span>
              </p>
            </div>

            <p className="mt-auto pt-6 text-gray-700 text-lg leading-relaxed">
              본사 :{" "}
              <span className="ml-1">
                서울특별시 강남구 테헤란로 143, 고운빌딩 7층
              </span>
            </p>
          </div>
          {/* 오른쪽 — 살짝 안쪽으로 끌어오기 */}
          <div className="flex flex-col text-lg leading-relaxed pl-60">
            <div>
              <p className="text-2xl font-bold text-gray-900">고객센터</p>

              {/* 번호 두 줄: 거의 붙임 */}
              <div className="space-y-1">
                <p className="text-4xl font-bold text-gray-900 tracking-widest">
                  02-555-7700
                </p>
                <p className="text-xl text-gray-700">(010-8040-1822)</p>
              </div>

              {/* 번호 블록과 평일 블록은 더 떨어뜨림 */}
              <div className="mt-5 space-y-1">
                <p>
                  평일 : <span className="ml-1">10:00 ~ 18:00</span>
                </p>
                <p className="text-gray-700 text-lg">
                  (점심시간 11:30 ~ 13:00)
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 하단 메뉴 */}
        <div className="mt-16 flex flex-wrap justify-center text-sm md:text-base text-gray-700">
          {[
            { href: "/about", label: "회사소개" },
            { href: "/terms", label: "이용약관" },
            { href: "/privacy", label: "개인정보처리방침" },
            { href: "/policy", label: "상품가입 유의사항" },
            { href: "/faq", label: "자주 묻는 질문" },
          ].map((item, i, arr) => (
            <span key={item.href} className="flex items-center">
              <a href={item.href} className="hover:underline">
                {item.label}
              </a>
              {i < arr.length - 1 && (
                <span className="mx-5 md:mx-6 text-gray-400">|</span>
              )}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
