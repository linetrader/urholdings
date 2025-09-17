// src/components/Footer.tsx
"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useState, useCallback, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import TermsArticle from "@/components/legal/TermsArticle";
import PrivacyArticle from "@/components/legal/PrivacyArticle";
import PolicyArticle from "@/components/legal/PolicyArticle";

type LegalDoc = "terms" | "privacy" | "policy";

/* ── 모달 (파일 내 정의: 푸터만으로 동작) ── */
function LegalModal({
  open,
  title,
  onClose,
  children,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    setTimeout(() => closeRef.current?.focus(), 0);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <>
      <div className="fixed inset-0 z-[60] bg-black/60" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-dialog-title"
        className="fixed z-[61] left-1/2 top-1/2 w-[92vw] max-w-3xl -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white shadow-2xl ring-1 ring-black/10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4">
          <h2
            id="legal-dialog-title"
            className="text-base font-semibold text-gray-900"
          >
            {title}
          </h2>
          <button
            ref={closeRef}
            aria-label="닫기"
            onClick={onClose}
            className="p-2 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-300"
          >
            ×
          </button>
        </div>
        <div className="border-t" />

        {/* Body */}
        <div className="px-6 py-6 h-[60vh] overflow-y-auto">{children}</div>

        {/* Footer */}
        <div className="border-t px-6 py-3 flex justify-end">
          <button
            onClick={onClose}
            className="h-9 rounded-[10px] border border-gray-300 bg-white px-4 text-sm text-gray-700 hover:bg-gray-50"
          >
            닫기
          </button>
        </div>
      </div>
    </>,
    document.body
  );
}

/* ── 푸터 본체 ── */
export default function Footer() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // 약관/개인정보/마케팅 페이지 or 모달 임베드(?embed=1)에서는 푸터 숨김
  const isLegal =
    pathname === "/terms" ||
    pathname === "/privacy" ||
    pathname === "/marketing";
  const isEmbed = searchParams.get("embed") === "1";

  // 모달 상태
  const [open, setOpen] = useState(false);
  const [doc, setDoc] = useState<LegalDoc | null>(null);

  const close = useCallback(() => setOpen(false), []);

  // terms/privacy: 새 탭 허용 | policy: 항상 모달(새 탭도 막음)
  const onClickLegal =
    (d: LegalDoc, forceModal = false) =>
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (!forceModal && (e.metaKey || e.ctrlKey || e.button === 1)) return;
      e.preventDefault();
      setDoc(d);
      setOpen(true);
    };

  // 글로벌 폰트 스타일은 항상 주입 (푸터 숨길 때도 유지)
  const GlobalFontStyle = (
    <style jsx global>{`
      @import url("https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css");

      html,
      body {
        font-family: "Pretendard", system-ui, -apple-system, "Segoe UI", Roboto,
          "Noto Sans KR", "Apple SD Gothic Neo", "Helvetica Neue", Arial,
          "PingFang SC", "Hiragino Sans", "Malgun Gothic", sans-serif;
      }
    `}</style>
  );

  if (isLegal || isEmbed) {
    // 푸터는 숨기되, 글로벌 스타일만 유지
    return <>{GlobalFontStyle}</>;
  }

  return (
    <>
      <footer className="bg-[#f9f9f9]">
        <div className="container mx-auto max-w-7xl px-6 py-12">
          {/* 상단 정보 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-end">
            {/* 왼쪽 */}
            <div className="flex flex-col text-gray-800">
              <div className="mt-1 space-y-2 text-base leading-relaxed">
                <p>© 주식회사 MH그룹</p>
                <p className="flex flex-wrap items-center gap-x-5 gap-y-1">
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

              <p className="mt-4 text-base leading-relaxed">
                본사 :{" "}
                <span className="ml-1">
                  서울특별시 강남구 테헤란로 143, 고운빌딩 7층
                </span>
              </p>
            </div>

            {/* 오른쪽 */}
            <div className="flex flex-col text-gray-800 md:pl-10 lg:pl-20">
              <p className="text-xl font-semibold">고객센터</p>

              <div className="mt-1.5 space-y-1">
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

          {/* 하단 메뉴 */}
          <div className="mt-12 flex flex-wrap justify-center items-center gap-y-2 text-xs md:text-sm text-gray-800">
            {[
              { href: "/company", label: "회사소개" },
              { href: "/terms", label: "이용약관" },
              { href: "/privacy", label: "개인정보처리방침" },
              { href: "/policy", label: "상품가입 유의사항" },
              { href: "/faq", label: "자주 묻는 질문" },
            ].map((item, i, arr) => (
              <span key={item.href} className="flex items-center">
                <a
                  href={item.href}
                  className="hover:underline"
                  onClick={
                    item.href === "/terms"
                      ? onClickLegal("terms")
                      : item.href === "/privacy"
                      ? onClickLegal("privacy")
                      : item.href === "/policy"
                      ? onClickLegal("policy", true) // ← policy는 항상 모달
                      : undefined
                  }
                >
                  {item.label}
                </a>
                {i < arr.length - 1 && (
                  <span className="mx-3 md:mx-5 text-gray-300">|</span>
                )}
              </span>
            ))}
          </div>
        </div>
      </footer>

      {/* 모달 한 번만 렌더, 본문은 doc에 따라 교체 */}
      <LegalModal
        open={open}
        onClose={close}
        title={
          doc === "privacy"
            ? "개인정보처리방침"
            : doc === "policy"
            ? "상품가입 유의사항"
            : "이용약관"
        }
      >
        {doc === "privacy" ? (
          <PrivacyArticle />
        ) : doc === "policy" ? (
          <PolicyArticle />
        ) : (
          <TermsArticle />
        )}
      </LegalModal>

      {GlobalFontStyle}
    </>
  );
}
