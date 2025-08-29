"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

const CATEGORIES = ["투자상품", "출금", "회원", "기타"] as const;
type Category = (typeof CATEGORIES)[number];

const primaryBtn =
  "h-11 inline-flex items-center justify-center rounded-lg bg-gray-900 px-5 text-sm font-semibold text-white hover:bg-black disabled:opacity-60 disabled:cursor-not-allowed";
const subtleBtn =
  "h-11 inline-flex items-center justify-center rounded-lg border px-5 text-sm font-medium text-gray-700 hover:bg-gray-50";

export default function SupportNewPage() {
  const router = useRouter();

  // 로그인 붙기 전 임시 값(비편집)
  const [writer] = useState("임시작성자");
  const [category, setCategory] = useState<Category>("투자상품");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const disabled = loading || !title.trim() || !content.trim();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (disabled) return;
    setLoading(true);

    try {
      const fd = new FormData();
      fd.append("category", category);
      fd.append("title", title.trim());
      fd.append("writer", writer); // 로그인 연동 시 서버에서 교체 가능
      fd.append("content", content.trim());

      const files = fileRef.current?.files;
      if (files && files.length > 0) {
        // 여러 파일 첨부 가능
        Array.from(files).forEach((f) => fd.append("files", f));
      }

      const res = await fetch("/api/support", {
        method: "POST",
        body: fd,
      });

      if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg || "전송 실패");
      }

      alert("문의가 전송되었습니다. 빠르게 답변드릴게요!");
      router.push("/support");
    } catch (err: any) {
      alert(err?.message ?? "전송 중 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto max-w-3xl px-6 pt-16 pb-20">
      {/* 헤더/목록 버튼/안내문 없음 - 요청 반영 */}

      <form
        onSubmit={onSubmit}
        className="rounded-2xl border bg-white p-6 shadow-sm"
      >
        {/* 분류 */}
        <label className="mb-2 block text-sm font-medium text-gray-700">
          분류
        </label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as Category)}
          className="mb-5 w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900/20"
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        {/* 작성자 (고정/비편집) */}
        <label className="mb-2 block text-sm font-medium text-gray-700">
          작성자
        </label>
        <input
          value={writer}
          readOnly
          className="mb-5 w-full rounded-lg border bg-gray-50 px-3 py-2 text-sm text-gray-600"
        />

        {/* 제목 */}
        <label className="mb-2 block text-sm font-medium text-gray-700">
          제목
        </label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="제목을 입력하세요"
          className="mb-5 w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900/20"
          required
        />

        {/* 파일 첨부 (여러 파일) */}
        <label className="mb-2 block text-sm font-medium text-gray-700">
          파일 첨부
        </label>
        <input
          ref={fileRef}
          type="file"
          multiple
          className="mb-6 block w-full text-sm file:mr-3 file:rounded-md file:border file:bg-white file:px-3 file:py-2 file:text-sm file:hover:bg-gray-50"
        />

        {/* 내용 */}
        <label className="mb-2 block text-sm font-medium text-gray-700">
          내용
        </label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="문의 내용을 입력하세요"
          rows={10}
          className="mb-5 w-full rounded-lg border px-3 py-2 text-sm leading-6 focus:outline-none focus:ring-2 focus:ring-gray-900/20"
          required
        />

        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => history.back()}
            className={subtleBtn}
            disabled={loading}
          >
            취소
          </button>
          <button type="submit" className={primaryBtn} disabled={disabled}>
            {loading ? "전송 중..." : "등록"}
          </button>
        </div>
      </form>
    </main>
  );
}
