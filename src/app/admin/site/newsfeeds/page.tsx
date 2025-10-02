// src/app/admin/site/Newsfeeds/page.tsx
"use client";

import { useEffect, useMemo, useRef, useState } from "react";

// ---------------------------
// 타입 정의: any 금지, 엄격 타입
// ---------------------------
export type NewsStatus = "draft" | "published" | "hidden";

export type NewsfeedPayload = {
  id?: string; // 서버에서 생성 or 수동 지정(옵션)
  title: string; // 제목
  summary: string; // 요약(짧은 본문)
  source?: string; // 출처명
  href?: string; // 외부 또는 내부 상세 링크
  createdAt: string; // yyyy-MM-ddTHH:mm
  tags: string[]; // 태그 목록
  views?: number; // 초기 조회수(기본 0)
  status: NewsStatus; // 공개 상태
  pinTop: boolean; // 상단 고정
  allowComments: boolean; // 댓글 허용(향후 확장)
  thumb?: File | null; // 썸네일(로컬 미리보기만)
};

// 아이디 생성 유틸(간단 slug)
function makeId(title: string): string {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9가-힣\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
  const suffix = Math.random().toString(36).slice(2, 7);
  return base ? `${base}-${suffix}` : `news-${suffix}`;
}

export default function NewsfeedCreateForm() {
  // ---------------------------
  // 폼 상태
  // ---------------------------
  const [form, setForm] = useState<NewsfeedPayload>({
    id: "",
    title: "",
    summary: "",
    source: "",
    href: "",
    createdAt: new Date().toISOString().slice(0, 16), // datetime-local과 호환
    tags: [],
    views: 0,
    status: "draft",
    pinTop: false,
    allowComments: true,
    thumb: null,
  });

  const [saving, setSaving] = useState<boolean>(false);
  const [tagInput, setTagInput] = useState<string>("");
  const fileRef = useRef<HTMLInputElement | null>(null);

  // ---------------------------
  // 유효성 체크
  // ---------------------------
  const canSave = useMemo(() => {
    if (!form.title.trim()) return false;
    if (!form.summary.trim()) return false;
    if (!form.createdAt) return false;
    return true;
  }, [form.title, form.summary, form.createdAt]);

  // 제목이 바뀌면 id 미지정 시 프리뷰용 임시 id 생성
  useEffect(() => {
    if (!form.id) setForm((f) => ({ ...f, id: makeId(f.title) }));
  }, [form.title, form.id]);

  // ---------------------------
  // 태그 조작
  // ---------------------------
  function addTagsFromInput(): void {
    const raw = tagInput.trim();
    if (!raw) return;
    const bits = Array.from(
      new Set([
        ...form.tags,
        ...raw
          .split(/[\n,]/)
          .map((s) => s.trim())
          .filter(Boolean),
      ])
    );
    setForm((f) => ({ ...f, tags: bits }));
    setTagInput("");
  }

  function removeTag(t: string): void {
    setForm((f) => ({ ...f, tags: f.tags.filter((x) => x !== t) }));
  }

  // ---------------------------
  // 파일 조작
  // ---------------------------
  function onPickThumb(files: FileList | null): void {
    if (!files || files.length === 0) return;
    setForm((f) => ({ ...f, thumb: files[0] }));
  }
  function removeThumb(): void {
    setForm((f) => ({ ...f, thumb: null }));
    if (fileRef.current) fileRef.current.value = "";
  }

  // ---------------------------
  // 제출
  // ---------------------------
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!canSave) return;
    setSaving(true);

    // 👉 서버 POST 예시 (주석 해제하여 사용)
    // const fd = new FormData();
    // const { thumb, ...rest } = form;
    // Object.entries(rest).forEach(([k, v]) => fd.append(k, String(v ?? "")));
    // if (thumb) fd.append("thumb", thumb);
    // await fetch("/api/admin/newsfeeds", { method: "POST", body: fd });

    alert("더미 저장 완료. 콘솔에서 페이로드 확인하세요.");

    console.log("Newsfeed payload (dummy):", form);

    setSaving(false);
  }

  function resetAll(): void {
    setForm({
      id: "",
      title: "",
      summary: "",
      source: "",
      href: "",
      createdAt: new Date().toISOString().slice(0, 16),
      tags: [],
      views: 0,
      status: "draft",
      pinTop: false,
      allowComments: true,
      thumb: null,
    });
    setTagInput("");
    if (fileRef.current) fileRef.current.value = "";
  }

  // ---------------------------
  // 미리보기 구성
  // ---------------------------
  const preview = useMemo(() => {
    const thumbUrl = form.thumb ? URL.createObjectURL(form.thumb) : "";
    return {
      id: form.id || "(생성 예정)",
      title: form.title || "(제목 미입력)",
      summary: form.summary || "(요약 미입력)",
      meta: [
        form.source ? `출처: ${form.source}` : "",
        form.href ? `링크: ${form.href}` : "",
      ]
        .filter(Boolean)
        .join(" · "),
      created: new Date(form.createdAt).toLocaleString(),
      tags: form.tags,
      views: form.views ?? 0,
      status:
        form.status === "draft"
          ? "드래프트"
          : form.status === "hidden"
          ? "비공개"
          : "공개",
      pinTop: form.pinTop,
      allowComments: form.allowComments,
      thumbUrl,
    };
  }, [form]);

  return (
    <form onSubmit={onSubmit} className="grid gap-6 lg:grid-cols-[1fr_360px]">
      {/* 왼쪽: 입력 */}
      <div className="space-y-6">
        {/* 기본 정보 */}
        <section className="rounded-2xl border bg-white p-5">
          <h2 className="mb-4 text-lg font-semibold">기본 정보</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <L label="제목 *" span>
              <input
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="예) XRP, ETF 승인 변수…"
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2"
              />
            </L>
            <L label="요약 *" span>
              <textarea
                value={form.summary}
                onChange={(e) => setForm({ ...form, summary: e.target.value })}
                placeholder="짧은 본문 요약"
                className="h-24 w-full resize-y rounded-xl border px-3 py-2 text-sm"
              />
            </L>
            <L label="출처">
              <input
                value={form.source}
                onChange={(e) => setForm({ ...form, source: e.target.value })}
                placeholder="예) 디지털투데이"
                className="w-full rounded-xl border px-3 py-2 text-sm"
              />
            </L>
            <L label="상세 링크">
              <input
                value={form.href}
                onChange={(e) => setForm({ ...form, href: e.target.value })}
                placeholder="예) /newsfeeds/n1 또는 외부 URL"
                className="w-full rounded-xl border px-3 py-2 text-sm"
              />
            </L>
            <L label="작성 시각">
              <input
                type="datetime-local"
                value={form.createdAt}
                onChange={(e) =>
                  setForm({ ...form, createdAt: e.target.value })
                }
                className="w-full rounded-xl border px-3 py-2 text-sm"
              />
            </L>
            <L label="공개 상태">
              <select
                value={form.status}
                onChange={(e) =>
                  setForm({ ...form, status: e.target.value as NewsStatus })
                }
                className="w-full rounded-xl border px-3 py-2 text-sm"
              >
                <option value="draft">드래프트</option>
                <option value="published">공개</option>
                <option value="hidden">비공개</option>
              </select>
            </L>
            <L label="상단 고정">
              <SelectBool
                value={form.pinTop}
                onChange={(v) => setForm({ ...form, pinTop: v })}
              />
            </L>
            <L label="댓글 허용">
              <SelectBool
                value={form.allowComments}
                onChange={(v) => setForm({ ...form, allowComments: v })}
              />
            </L>
            <L label="초기 조회수">
              <input
                type="number"
                min={0}
                value={form.views ?? 0}
                onChange={(e) =>
                  setForm({ ...form, views: Number(e.target.value) || 0 })
                }
                className="w-full rounded-xl border px-3 py-2 text-sm text-right"
              />
            </L>
          </div>
        </section>

        {/* 태그 입력 */}
        <section className="rounded-2xl border bg-white p-5">
          <h2 className="mb-4 text-lg font-semibold">태그</h2>
          <div className="flex gap-2">
            <input
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={(e) =>
                e.key === "Enter" && (e.preventDefault(), addTagsFromInput())
              }
              placeholder="쉼표(,) 또는 줄바꿈으로 여러 개"
              className="w-72 rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2"
            />
            <button
              type="button"
              onClick={addTagsFromInput}
              className="rounded-xl border px-3 py-2 text-sm"
            >
              추가
            </button>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {form.tags.map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs"
              >
                {t}
                <button
                  type="button"
                  onClick={() => removeTag(t)}
                  className="opacity-60 hover:opacity-100"
                >
                  ✕
                </button>
              </span>
            ))}
            {form.tags.length === 0 && (
              <span className="text-sm text-gray-500">
                등록된 태그가 없습니다.
              </span>
            )}
          </div>
        </section>

        {/* 액션 */}
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={resetAll}
            className="rounded-xl border px-4 py-2 text-sm"
          >
            초기화
          </button>
          <button
            type="submit"
            disabled={!canSave || saving}
            className="rounded-xl bg-black px-4 py-2 text-sm font-medium text-white disabled:opacity-40"
          >
            {saving ? "저장 중..." : "저장(더미)"}
          </button>
        </div>
      </div>

      {/* 오른쪽: 썸네일 & 미리보기 */}
      <aside className="space-y-6">
        <section className="rounded-2xl border bg-white p-5">
          <h2 className="mb-4 text-lg font-semibold">썸네일</h2>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={(e) => onPickThumb(e.target.files)}
            className="block w-full text-sm"
          />
          <div className="mt-3">
            {form.thumb ? (
              <div className="relative inline-block overflow-hidden rounded-xl border">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={preview.thumbUrl}
                  alt="thumb"
                  className="h-28 w-44 object-cover"
                />
                <button
                  type="button"
                  onClick={removeThumb}
                  className="absolute right-1 top-1 rounded bg-black/60 px-1.5 py-0.5 text-[10px] text-white"
                >
                  삭제
                </button>
              </div>
            ) : (
              <p className="text-sm text-gray-500">
                썸네일을 선택하세요. (1장)
              </p>
            )}
          </div>
        </section>

        <section className="rounded-2xl border bg-white p-5">
          <h2 className="mb-2 text-lg font-semibold">미리보기</h2>
          <div className="rounded-xl border p-4">
            <div className="text-xs text-gray-500">ID: {preview.id}</div>
            <div className="mt-1 text-lg font-semibold line-clamp-1">
              {preview.title}
            </div>
            <div className="mt-1 text-sm text-gray-600 line-clamp-3">
              {preview.summary}
            </div>
            <div className="mt-2 text-xs text-gray-500">{preview.meta}</div>
            <div className="mt-1 text-xs text-gray-500">
              작성: {preview.created}
            </div>
            <div className="mt-1 text-xs text-gray-500">
              조회수: {preview.views.toLocaleString()}
            </div>
            <div className="mt-1 text-xs text-gray-500">
              상태: {preview.status}
              {preview.pinTop ? " · 상단고정" : ""}
              {preview.allowComments ? " · 댓글허용" : ""}
            </div>
            {preview.tags.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1">
                {preview.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border px-2 py-0.5 text-[11px]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            )}
          </div>
        </section>
      </aside>
    </form>
  );
}

// ---------------------------
// 공용 UI 컴포넌트
// ---------------------------
function L({
  label,
  children,
  span,
}: {
  label: string;
  children: React.ReactNode;
  span?: boolean;
}) {
  return (
    <div className={span ? "sm:col-span-2" : ""}>
      <div className="mb-1 text-sm text-gray-500">{label}</div>
      {children}
    </div>
  );
}

function SelectBool({
  value,
  onChange,
}: {
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <select
      value={String(value)}
      onChange={(e) => onChange(e.target.value === "true")}
      className="w-full rounded-xl border px-3 py-2 text-sm"
    >
      <option value="true">예</option>
      <option value="false">아니오</option>
    </select>
  );
}
