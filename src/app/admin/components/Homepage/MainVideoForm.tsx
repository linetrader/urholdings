"use client";

import { useEffect, useState, useRef } from "react";

type VideoType = "none" | "file" | "youtube";
type HomeConfig = { videoUrl: string; videoType?: VideoType } & Record<
  string,
  unknown
>;

const KEY = "HOME_CONFIG_V1";
const isYT = (u: string) => /youtube\.com|youtu\.be/.test(u);

export default function MainVideoForm() {
  const [mode, setMode] = useState<VideoType>("none");
  const [url, setUrl] = useState("");
  const [saved, setSaved] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  // 초기 로드
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return;
      const cfg = JSON.parse(raw) as HomeConfig;
      const has =
        typeof cfg.videoUrl === "string" && cfg.videoUrl.trim().length > 0;
      const detected: VideoType =
        cfg.videoType ??
        (has ? (isYT(cfg.videoUrl) ? "youtube" : "file") : "none");
      setMode(detected);
      setUrl(has ? cfg.videoUrl : "");
    } catch {}
  }, []);

  // 업로드 처리
  const handleUpload = async () => {
    setError(null);
    const f = fileRef.current?.files?.[0];
    if (!f) {
      setError("업로드할 동영상 파일을 선택하세요.");
      return;
    }
    try {
      setUploading(true);
      const fd = new FormData();
      fd.append("file", f);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "업로드 실패");
      setUrl(String(data.url)); // /uploads/xxx.ext
      setMode("file");
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "업로드 실패");
    } finally {
      setUploading(false);
    }
  };
  // 저장
  const save = () => {
    const raw = localStorage.getItem(KEY);
    const prev = raw ? (JSON.parse(raw) as Partial<HomeConfig>) : {};
    const next: HomeConfig = {
      ...prev, // 기존 값 유지
      videoType: mode,
      videoUrl: mode === "none" ? "" : url.trim(), // 필수 필드 채워줌
    };
    localStorage.setItem(KEY, JSON.stringify(next));
    setSaved(true);
    setTimeout(() => setSaved(false), 1200);
  };

  // 초기화
  const resetVideo = () => {
    const raw = localStorage.getItem(KEY);
    const prev = raw ? (JSON.parse(raw) as Partial<HomeConfig>) : {};
    const next: HomeConfig = {
      ...prev,
      videoType: "none",
      videoUrl: "", // 필수 필드 채워줌
    };
    localStorage.setItem(KEY, JSON.stringify(next));
    setMode("none");
    setUrl("");
    setSaved(false);
    setError(null);
    if (fileRef.current) fileRef.current.value = "";
  };

  return (
    <div className="space-y-6">
      {saved && (
        <div className="rounded-md border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-700">
          저장 완료! 홈에서 즉시 반영됩니다.
        </div>
      )}
      {error && (
        <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </div>
      )}

      <fieldset className="grid gap-3 rounded-2xl border p-4">
        <legend className="px-2 text-sm text-slate-500">메인 비디오</legend>

        <div className="flex flex-wrap items-center gap-6 text-sm">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              value="none"
              checked={mode === "none"}
              onChange={() => setMode("none")}
            />
            사용 안 함
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              value="file"
              checked={mode === "file"}
              onChange={() => setMode("file")}
            />
            동영상 파일 (링크/업로드)
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              value="youtube"
              checked={mode === "youtube"}
              onChange={() => setMode("youtube")}
            />
            YouTube 링크
          </label>
        </div>

        {/* 파일 모드: URL 입력 + 업로드 기능 */}
        {mode === "file" && (
          <div className="grid gap-3">
            <label className="text-sm">
              파일 URL (이미 업로드된 경로 사용 시)
              <input
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="mt-1 w-full rounded border px-3 py-2 font-mono"
                placeholder="/uploads/main.mp4 또는 https://…"
              />
            </label>

            <div className="grid gap-2">
              <div className="text-sm">또는 직접 업로드</div>
              <input ref={fileRef} type="file" accept="video/*" />
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleUpload}
                  className="rounded border px-3 py-2 text-sm"
                  disabled={uploading}
                >
                  {uploading ? "업로드 중…" : "업로드"}
                </button>
                {url && (
                  <span className="text-xs text-slate-500">
                    현재 URL: {url}
                  </span>
                )}
              </div>
            </div>
          </div>
        )}

        {/* YouTube 모드 */}
        {mode === "youtube" && (
          <label className="text-sm">
            YouTube 링크 (watch / youtu.be)
            <input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="mt-1 w-full rounded border px-3 py-2 font-mono"
              placeholder="https://www.youtube.com/watch?v=VIDEO_ID"
            />
          </label>
        )}
      </fieldset>

      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={resetVideo}
          className="rounded border px-4 py-2"
        >
          초기화
        </button>
        <button
          type="button"
          onClick={save}
          className="rounded border bg-black px-4 py-2 text-white"
        >
          저장
        </button>
        <a href="/" target="_blank" className="rounded border px-4 py-2">
          홈에서 보기
        </a>
      </div>
    </div>
  );
}
