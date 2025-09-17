"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

const INQ_TYPES = ["상품 문의", "회원 문의", "출금 문의", "기타 문의"] as const;
type InqType = (typeof INQ_TYPES)[number];

export default function SupportNewPage() {
  const router = useRouter();

  // 상태
  const [inqType, setInqType] = useState<InqType>("상품 문의");
  const [phoneMid, setPhoneMid] = useState(""); // 4자리
  const [phoneEnd, setPhoneEnd] = useState(""); // 4자리
  const [email, setEmail] = useState("");
  const [writer] = useState("임시작성자"); // 고정
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [fileCount, setFileCount] = useState(0);
  const fileRef = useRef<HTMLInputElement | null>(null);

  // 상태/변수들 아래에 추가
  const MAX_CONTENT = 200;
  const remain = MAX_CONTENT - content.length;

  // 유효성
  const only4 = (v: string) => v.replace(/\D/g, "").slice(0, 4);
  const validPhone =
    phoneMid.replace(/\D/g, "").length === 4 &&
    phoneEnd.replace(/\D/g, "").length === 4;

  const disabled =
    loading || !validPhone || !email.trim() || !title.trim() || !content.trim();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (disabled || content.length > MAX_CONTENT) return;

    setLoading(true);
    try {
      const fd = new FormData();
      fd.append("type", inqType);
      fd.append("phone", `010-${phoneMid}-${phoneEnd}`);
      fd.append("email", email.trim());
      fd.append("writer", writer);
      fd.append("title", title.trim());
      fd.append("content", content.trim());
      if (fileRef.current?.files?.length) {
        Array.from(fileRef.current.files).forEach((f) => fd.append("files", f));
      }

      const res = await fetch("/api/support", { method: "POST", body: fd });
      if (!res.ok) throw new Error((await res.text()) || "전송 실패");

      alert("문의가 전송되었습니다.");
      router.push("/support");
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
  // 행: 좌우 보더 없음, 위쪽 선만. 첫 줄만 진하게.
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

  // 버튼: 더 선명한 블루 + 정중앙 정렬
  const btnPrimary =
    "inline-flex items-center justify-center h-11 rounded-[10px] bg-[#2B5FFF] px-5 text-sm font-semibold text-white shadow-sm hover:bg-[#1F4FFF] focus:outline-none focus:ring-2 focus:ring-[#2B5FFF]/300";
  const btnOutlineBlue =
    "inline-flex items-center justify-center h-11 rounded-[10px] border border-[#2B5FFF] px-5 text-sm font-semibold text-[#2B5FFF] hover:bg-[#2B5FFF]/5";

  return (
    <main className={page}>
      <form onSubmit={onSubmit} className={container}>
        {/* 문의 유형 (맨 위만 진한 검정선) */}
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

        {/* 작성자 */}
        <div className={row}>
          <div className={th}>작성자</div>
          <div className={td}>
            <input value={writer} readOnly className={readonly} />
          </div>
        </div>

        {/* 휴대폰 번호 */}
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

        {/* 이메일 주소 */}
        <div className={row}>
          <div className={th}>
            이메일 주소 <span className="text-rose-500">*</span>
          </div>
          <div className={td}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="이메일주소를 입력해주세요"
              className={input}
            />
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

        {/* 파일 첨부 (파란 Primary 버튼) */}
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

        <div className={row}>
          <div className={th}>
            내용 <span className="text-rose-500">*</span>
          </div>
          <div className={td}>
            <div className="flex items-center justify-between mb-2">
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

        {/* 하단 버튼: 보더/배경 없음 */}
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
