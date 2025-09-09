// src/components/Footer.tsx
"use client";

export default function Footer() {
  return (
    <>
      <footer className="bg-[#f9f9f9]">
        <div className="container mx-auto max-w-7xl px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end">
            {/* 왼쪽 */}
            <div className="flex flex-col text-gray-800">
              <div className="mt-2 space-y-1.5 text-base leading-relaxed">
                <p>© 주식회사 MH그룹</p>
                <p className="flex flex-wrap items-center gap-x-5">
                  <span>
                    대표 <span className="font-medium">김명한</span>
                  </span>
                  <span>
                    사업자 등록번호 :{" "}
                    <span className="ml-2">000-000-00000</span>
                  </span>
                </p>
                <p>
                  이메일 :{" "}
                  <span className="ml-1">contact@wordingholdings.com</span>
                </p>
              </div>

              <p className="mt-auto pt-5 text-base leading-relaxed">
                본사 :{" "}
                <span className="ml-1">
                  서울특별시 강남구 테헤란로 143, 고운빌딩 7층
                </span>
              </p>
            </div>

            {/* 오른쪽 */}
            <div className="flex flex-col text-gray-800 md:pl-10 lg:pl-20">
              <div>
                <p className="text-xl font-semibold">고객센터</p>

                <div className="space-y-0.5">
                  <p className="text-2xl font-medium tracking-wide">
                    02-555-7700
                  </p>
                  <p className="text-sm md:text-base text-gray-700">
                    (010-8040-1822)
                  </p>
                </div>

                <div className="mt-4 space-y-0.5 text-base">
                  <p>
                    평일 : <span className="ml-1">10:00 ~ 18:00</span>
                  </p>
                  <p className="text-gray-700">(점심시간 11:30 ~ 13:00)</p>
                </div>
              </div>
            </div>
          </div>

          {/* 하단 메뉴 */}
          <div className="mt-12 flex flex-wrap justify-center text-xs md:text-sm text-gray-800">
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
                  <span className="mx-4 md:mx-5 text-gray-300">|</span>
                )}
              </span>
            ))}
          </div>
        </div>
      </footer>

      {/* 👇 글로벌 스타일 (Pretendard 폰트 포함) */}
      <style jsx global>{`
        @import url("https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css");

        html,
        body {
          font-family: "Pretendard", system-ui, -apple-system, "Segoe UI",
            Roboto, "Noto Sans KR", "Apple SD Gothic Neo", "Helvetica Neue",
            Arial, "PingFang SC", "Hiragino Sans", "Malgun Gothic", sans-serif;
        }
      `}</style>
    </>
  );
}
