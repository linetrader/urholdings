// file: src/app/(site)/support/page.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

/** 문의 유형 (상수 + 리터럴 타입) */
const INQ_TYPES = ["상품 문의", "회원 문의", "출금 문의", "기타 문의"] as const;
type InqType = (typeof INQ_TYPES)[number];

/** 프로필 API 응답 타입 */
type ProfileRes =
  | {
      ok: true;
      user: { name: string; email: string; phone: string };
    }
  | { ok: false; error: string };

export default function SupportPage() {
  const router = useRouter();

  // 상태
  const [inqType, setInqType] = useState<InqType>("상품 문의");
  const [phoneMid, setPhoneMid] = useState(""); // 4자리
  const [phoneEnd, setPhoneEnd] = useState(""); // 4자리
  const [writer, setWriter] = useState("작성자"); // DB에서 채움, readOnly
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [fileCount, setFileCount] = useState(0);
  const fileRef = useRef<HTMLInputElement | null>(null);

  // 제한/유틸
  const MAX_CONTENT = 200;
  const remain = MAX_CONTENT - content.length;
  const only4 = (v: string) => v.replace(/\D/g, "").slice(0, 4);
  const validPhone =
    phoneMid.replace(/\D/g, "").length === 4 &&
    phoneEnd.replace(/\D/g, "").length === 4;

  /** 제출 버튼 비활성: 전화/제목/내용 필요 */
  const disabled = loading || !validPhone || !title.trim() || !content.trim();

  // 최초 로드: 프로필 자동 채움 (실패해도 조용히 무시)
  useEffect(() => {
    (async () => {
      try {
        const r = await fetch("/api/profile", {
          cache: "no-store",
          credentials: "include",
        });
        if (!r.ok) return;
        const d: ProfileRes = await r.json();
        if (!d.ok) return;

        // 작성자: 이름 → 고정
        setWriter(d.user.name || "작성자");

        // 휴대폰: 자동 채움(수정 가능)
        const digits = (d.user.phone || "").replace(/\D/g, "");
        const is010 = digits.startsWith("010") && digits.length >= 11;
        const mid = is010 ? digits.slice(3, 7) : "";
        const end = is010 ? digits.slice(7, 11) : "";
        if (mid.length === 4) setPhoneMid(mid);
        if (end.length === 4) setPhoneEnd(end);
      } catch {
        /* silent */
      }
    })();
  }, []);

  // 제출
  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (disabled || content.length > MAX_CONTENT) return;

    setLoading(true);
    try {
      const fd = new FormData();
      fd.append("type", inqType);
      fd.append("phone", `010-${phoneMid}-${phoneEnd}`); // 서버에서 최종 검증
      // fd.append("email", ...);  // 전송 안 함. 서버가 DB 이메일로 강제
      // fd.append("writer", ...); // 전송 안 함. 서버가 DB 이름으로 강제
      fd.append("title", title.trim());
      fd.append("content", content.trim());
      if (fileRef.current?.files?.length) {
        Array.from(fileRef.current.files).forEach((f) => fd.append("files", f));
      }

      const res = await fetch("/api/support", { method: "POST", body: fd });
      if (!res.ok) throw new Error((await res.text()) || "전송 실패");

      alert("문의가 전송되었습니다.");
      router.replace("/mypage/myinquiries");
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : typeof err === "string"
          ? err
          : "전송 중 오류가 발생했습니다.";
      alert(msg);
    } finally {
      setLoading(false);
    }
  };

  /* ==== 스타일 토큰 ==== */
  const page = "bg-white";
  const container = "mx-auto w-full max-w-5xl px-6 py-10";
  const rowFirst =
    "grid grid-cols-[150px_1fr] items-center border-t-2 border-black";
  const row =
    "grid grid-cols-[150px_1fr] items-center border-t border-gray-200";
  const th = "px-4 py-4 text-sm font-medium text-gray-800";
  const td = "px-4 py-4";
  const input =
    "h-10 w-full rounded border border-gray-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900/10";
  const inputSeg =
    "h-10 w-24 rounded border border-gray-300 px-3 text-center text-sm focus:outline-none focus:ring-2 focus:ring-gray-900/10";
  const readonly =
    "h-10 w-full rounded border border-gray-200 bg-gray-50 px-3 text-sm text-gray-600";
  const btnPrimary =
    "inline-flex items-center justify-center h-11 rounded-[10px] bg-[#2B5FFF] px-5 text-sm font-semibold text-white shadow-sm hover:bg-[#1F4FFF] focus:outline-none focus:ring-2 focus:ring-[#2B5FFF]/300";
  const btnOutlineBlue =
    "inline-flex items-center justify-center h-11 rounded-[10px] border border-[#2B5FFF] px-5 text-sm font-semibold text-[#2B5FFF] hover:bg-[#2B5FFF]/5";

  return (
    <main className={page}>
      <form onSubmit={onSubmit} className={container}>
        {/* 문의 유형 */}
        <div className={rowFirst}>
          <div className={th}>
            문의 유형 <span className="text-rose-500">*</span>
          </div>
          <div className={td}>
            <select
              value={inqType}
              onChange={(e) => setInqType(e.target.value as InqType)}
              className={`${input} max-w-[260px]`}
            >
              {INQ_TYPES.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
        </div>

        {/* 작성자 (읽기 전용) */}
        <div className={row}>
          <div className={th}>작성자</div>
          <div className={td}>
            <input
              value={writer}
              readOnly
              aria-readonly="true"
              className={readonly}
            />
          </div>
        </div>

        {/* 휴대폰 번호 (수정 가능) */}
        <div className={row}>
          <div className={th}>
            휴대폰 번호 <span className="text-rose-500">*</span>
          </div>
          <div className={`${td} flex items-center gap-2`}>
            <span className="inline-flex h-10 select-none items-center rounded border border-gray-300 bg-gray-50 px-3 text-sm text-gray-700">
              010
            </span>
            <span className="text-gray-400">-</span>
            <input
              value={phoneMid}
              onChange={(e) => setPhoneMid(only4(e.target.value))}
              placeholder="1234"
              inputMode="numeric"
              className={inputSeg}
            />
            <span className="text-gray-400">-</span>
            <input
              value={phoneEnd}
              onChange={(e) => setPhoneEnd(only4(e.target.value))}
              placeholder="5678"
              inputMode="numeric"
              className={inputSeg}
            />
            {!validPhone && (
              <span className="ml-2 text-xs text-rose-600">
                4자리 + 4자리 입력
              </span>
            )}
          </div>
        </div>

        {/* 제목 */}
        <div className={row}>
          <div className={th}>
            제목 <span className="text-rose-500">*</span>
          </div>
          <div className={td}>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="제목을 입력해주세요"
              className={input}
            />
          </div>
        </div>

        {/* 파일 첨부 */}
        <div className={row}>
          <div className={th}>파일 첨부</div>
          <div className={`${td} flex items-center gap-3`}>
            <label className={`${btnPrimary} cursor-pointer`}>
              파일 선택
              <input
                ref={fileRef}
                type="file"
                multiple
                className="hidden"
                onChange={(e) => setFileCount(e.target.files?.length ?? 0)}
              />
            </label>
            <span className="text-sm text-gray-500">
              {fileCount > 0 ? `${fileCount}개 선택됨` : "선택된 파일 없음"}
            </span>
          </div>
        </div>

        {/* 내용 */}
        <div className={row}>
          <div className={th}>
            내용 <span className="text-rose-500">*</span>
          </div>
          <div className={td}>
            <div className="mb-2 flex items-center justify-between">
              <span className="sr-only">내용 입력</span>
              <span
                className={`text-xs ${
                  remain < 0 ? "text-rose-600" : "text-gray-500"
                }`}
              >
                {content.length}/{MAX_CONTENT}자
              </span>
            </div>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value.slice(0, MAX_CONTENT))}
              maxLength={MAX_CONTENT}
              placeholder="내용을 입력해주세요 (200자 이내)"
              className={`${input} min-h-40`}
              aria-describedby="content-counter"
            />
            <p id="content-counter" className="mt-1 text-xs text-gray-500">
              최대 {MAX_CONTENT}자까지 입력 가능
            </p>
          </div>
        </div>

        {/* 하단 버튼 */}
        <div className="mt-6 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => history.back()}
            className={btnOutlineBlue}
            disabled={loading}
          >
            취소
          </button>
          <button type="submit" className={btnPrimary} disabled={disabled}>
            {loading ? "전송 중..." : "등록"}
          </button>
        </div>
      </form>
    </main>
  );
}
