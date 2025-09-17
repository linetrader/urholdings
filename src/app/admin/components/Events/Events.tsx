"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type EventItem = {
  id: string;
  title: string;
  startDate: string; // YYYY-MM-DD (필수)
  endDate?: string | null; // YYYY-MM-DD (선택)
  coverUrl?: string | null; // 썸네일 이미지 URL
  description?: string | null;
  createdAt: string; // ISO
};

type Draft = {
  title: string;
  startDate: string;
  endDate: string;
  description: string;
  coverUrl: string;
};

type Phase = "upcoming" | "live" | "ended";

const LS_KEY = "ADMIN_EVENTS_V2";

function newId() {
  return `evt_${Date.now().toString(36)}_${Math.random()
    .toString(36)
    .slice(2, 8)}`;
}
function todayYMD() {
  const d = new Date();
  const m = `${d.getMonth() + 1}`.padStart(2, "0");
  const day = `${d.getDate()}`.padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}
function phaseOf(e: EventItem): Phase {
  const t = todayYMD();
  const s = e.startDate;
  const end = e.endDate ?? null;
  if (t < s) return "upcoming"; // 오늘 < 시작 → 오픈예정
  if (end && t > end) return "ended"; // 오늘 > 종료 → 마감
  return "live"; // 그 외 → 진행중
}
function badge(phase: Phase) {
  const label =
    phase === "upcoming" ? "오픈예정" : phase === "live" ? "진행중" : "마감";
  const cls =
    phase === "live"
      ? "bg-green-100 text-green-700"
      : phase === "upcoming"
      ? "bg-blue-100 text-blue-700"
      : "bg-gray-200 text-gray-700";
  return <span className={`rounded px-2 py-1 text-xs ${cls}`}>{label}</span>;
}
function fmtDate(s?: string | null) {
  if (!s) return "-";
  const [y, m, d] = s.split("-");
  if (!y || !m || !d) return s;
  return `${y}.${m}.${d}`;
}

export default function Events() {
  const [items, setItems] = useState<EventItem[]>([]);
  const [q, setQ] = useState("");
  const [mode, setMode] = useState<"list" | "create" | "edit">("list");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Draft>({
    title: "",
    startDate: "",
    endDate: "",
    description: "",
    coverUrl: "",
  });
  const [error, setError] = useState<string | null>(null);

  // 업로드
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadErr, setUploadErr] = useState<string | null>(null);

  // 초기 로드
  useEffect(() => {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (raw) setItems(JSON.parse(raw) as EventItem[]);
    } catch {
      /* noop */
    }
  }, []);
  // 저장
  useEffect(() => {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(items));
    } catch {
      /* noop */
    }
  }, [items]);

  // 검색 + 최신순
  const filtered = useMemo(() => {
    const n = q.trim().toLowerCase();
    const arr = !n
      ? items
      : items.filter((e) =>
          [e.title, e.description].some((s) =>
            (s ?? "").toLowerCase().includes(n)
          )
        );
    return [...arr].sort((a, b) =>
      (b.startDate || "").localeCompare(a.startDate || "")
    );
  }, [items, q]);

  // 검증
  function validate(d: Draft): string | null {
    if (!d.title.trim()) return "제목을 입력하세요.";
    if (!d.startDate) return "시작 날짜를 선택하세요.";
    if (d.endDate && d.startDate > d.endDate)
      return "종료 날짜가 시작 날짜보다 빠릅니다.";
    return null;
  }

  // CRUD
  function createEvent() {
    const msg = validate(draft);
    if (msg) return setError(msg);
    const item: EventItem = {
      id: newId(),
      title: draft.title.trim(),
      startDate: draft.startDate,
      endDate: draft.endDate || null,
      coverUrl: draft.coverUrl || null,
      description: draft.description || null,
      createdAt: new Date().toISOString(),
    };
    setItems((prev) => [item, ...prev]);
    closeForm();
  }
  function startEdit(id: string) {
    const e = items.find((x) => x.id === id);
    if (!e) return;
    setEditingId(id);
    setDraft({
      title: e.title,
      startDate: e.startDate,
      endDate: e.endDate ?? "",
      description: e.description ?? "",
      coverUrl: e.coverUrl ?? "",
    });
    setMode("edit");
    setError(null);
  }
  function saveEdit() {
    if (!editingId) return;
    const msg = validate(draft);
    if (msg) return setError(msg);
    setItems((prev) =>
      prev.map((it) =>
        it.id === editingId
          ? {
              ...it,
              title: draft.title.trim(),
              startDate: draft.startDate,
              endDate: draft.endDate || null,
              coverUrl: draft.coverUrl || null,
              description: draft.description || null,
            }
          : it
      )
    );
    closeForm();
  }
  function remove(id: string) {
    // eslint-disable-next-line no-alert
    if (!confirm("삭제하시겠습니까?")) return;
    setItems((prev) => prev.filter((x) => x.id !== id));
  }
  function closeForm() {
    setMode("list");
    setEditingId(null);
    setError(null);
    setDraft({
      title: "",
      startDate: "",
      endDate: "",
      description: "",
      coverUrl: "",
    });
    setUploadErr(null);
    if (fileRef.current) fileRef.current.value = "";
  }

  // 이미지 업로드
  async function uploadImage() {
    setUploadErr(null);
    const f = fileRef.current?.files?.[0];
    if (!f) return setUploadErr("이미지 파일을 선택하세요.");
    try {
      setUploading(true);
      const fd = new FormData();
      fd.append("file", f);
      const res = await fetch("/api/admin/media", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "업로드 실패");
      setDraft((d) => ({ ...d, coverUrl: String(data.url) })); // /uploads/xxx.ext
    } catch (e) {
      setUploadErr(e instanceof Error ? e.message : "업로드 실패");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* 헤더 */}
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">이벤트 목록</h2>
        <div className="flex items-center gap-2">
          <input
            className="border rounded px-3 py-2 text-sm"
            placeholder="제목/설명 검색"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <button
            className="rounded border px-3 py-2 text-sm"
            onClick={() => setMode("create")}
          >
            새 이벤트
          </button>
        </div>
      </div>

      {/* 목록 */}
      <div className="overflow-x-auto">
        <table className="min-w-[960px] w-full border">
          <thead className="bg-gray-50 text-sm">
            <tr className="[&>th]:border [&>th]:px-3 [&>th]:py-2 text-left">
              <th>썸네일</th>
              <th>제목</th>
              <th>기간</th>
              <th>상태</th>
              <th>생성일</th>
              <th>작업</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-10 text-center text-gray-500">
                  데이터가 없습니다.
                </td>
              </tr>
            ) : (
              filtered.map((e) => (
                <tr
                  key={e.id}
                  className="[&>td]:border [&>td]:px-3 [&>td]:py-2 align-top"
                >
                  <td>
                    {e.coverUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={e.coverUrl}
                        alt="cover"
                        className="h-10 w-16 rounded object-cover"
                      />
                    ) : (
                      <span className="text-xs text-gray-400">없음</span>
                    )}
                  </td>
                  <td className="font-medium">{e.title}</td>
                  <td>
                    {fmtDate(e.startDate)}
                    {e.endDate ? ` ~ ${fmtDate(e.endDate)}` : ""}
                  </td>
                  <td>{badge(phaseOf(e))}</td>
                  <td>{fmtDate(e.createdAt.slice(0, 10))}</td>
                  <td className="whitespace-nowrap space-x-2">
                    <button
                      className="border rounded px-2 py-1"
                      onClick={() => startEdit(e.id)}
                    >
                      수정
                    </button>
                    <button
                      className="border rounded px-2 py-1"
                      onClick={() => remove(e.id)}
                    >
                      삭제
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* 등록/수정 폼 */}
      {(mode === "create" || mode === "edit") && (
        <div className="rounded-2xl border p-4">
          <div className="mb-3 text-sm text-slate-600">
            {mode === "create" ? "이벤트 등록" : "이벤트 수정"}
          </div>

          {error && (
            <div className="mb-3 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </div>
          )}

          <div className="grid gap-3 md:grid-cols-2">
            <label className="text-sm md:col-span-2">
              제목
              <input
                value={draft.title}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, title: e.target.value }))
                }
                className="mt-1 w-full rounded border px-3 py-2"
                placeholder="예: 9월 웨비나"
              />
            </label>

            <label className="text-sm">
              시작(날짜)
              <input
                type="date"
                value={draft.startDate}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, startDate: e.target.value }))
                }
                className="mt-1 w-full rounded border px-3 py-2"
              />
            </label>

            <label className="text-sm">
              종료(선택)
              <input
                type="date"
                value={draft.endDate}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, endDate: e.target.value }))
                }
                className="mt-1 w-full rounded border px-3 py-2"
              />
            </label>

            <label className="text-sm md:col-span-2">
              설명(선택)
              <textarea
                value={draft.description}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, description: e.target.value }))
                }
                className="mt-1 w-full rounded border px-3 py-2"
                rows={4}
                placeholder="간단한 소개/참고 사항"
              />
            </label>

            {/* 이미지 업로드/URL */}
            <fieldset className="md:col-span-2 grid gap-2 rounded border p-3">
              <legend className="px-1 text-xs text-slate-500">
                썸네일 이미지
              </legend>

              <label className="text-sm">
                이미지 URL
                <input
                  value={draft.coverUrl}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, coverUrl: e.target.value }))
                  }
                  className="mt-1 w-full rounded border px-3 py-2 font-mono"
                  placeholder="/uploads/cover.jpg 또는 https://…"
                />
              </label>

              <div className="flex flex-wrap items-center gap-3">
                <input ref={fileRef} type="file" accept="image/*" />
                <button
                  type="button"
                  onClick={uploadImage}
                  className="rounded border px-3 py-2 text-sm"
                  disabled={uploading}
                >
                  {uploading ? "업로드 중…" : "이미지 업로드"}
                </button>
                {uploadErr && (
                  <span className="text-xs text-red-600">{uploadErr}</span>
                )}
              </div>

              {draft.coverUrl && (
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={draft.coverUrl}
                    alt="preview"
                    className="h-20 w-32 rounded object-cover border"
                  />
                  <button
                    type="button"
                    className="rounded border px-2 py-1 text-xs"
                    onClick={() => setDraft((d) => ({ ...d, coverUrl: "" }))}
                  >
                    제거
                  </button>
                </div>
              )}
            </fieldset>
          </div>

          <div className="mt-4 flex justify-end gap-2">
            <button className="rounded border px-3 py-2" onClick={closeForm}>
              취소
            </button>
            {mode === "create" ? (
              <button
                className="rounded border bg-black px-3 py-2 text-white"
                onClick={createEvent}
              >
                등록
              </button>
            ) : (
              <button
                className="rounded border bg-black px-3 py-2 text-white"
                onClick={saveEdit}
              >
                저장
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
