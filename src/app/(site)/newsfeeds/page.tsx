// src/app/(site)/newsfeeds/page.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

// ---------------------------
// 타입 정의: any 금지, 엄격 타입
// ---------------------------
export type NewsItem = {
  id: string;
  title: string;
  summary: string;
  createdAt: string; // ISO
  tags: string[];
  href?: string;
  source?: string;
  views?: number; // 조회수 추가
  thumb?: string; // 썸네일(옵션)
};

// ---------------------------
// 더미 데이터: 조회수·썸네일 추가 예시
// 실제 API 연동 시 이 구조를 그대로 사용
// ---------------------------
const NEWS: Readonly<NewsItem[]> = [
  {
    id: "n1",
    title: "월간 운용 리포트: 9월 성과 브리핑",
    summary:
      "조합 운용 현황과 리스크 지표, 섹터별 수익률을 정리했습니다. 가입 상품별 환급/이자 일정도 함께 확인하세요.",
    createdAt: "2025-09-29T09:00:00+09:00",
    tags: [],
    href: "/newsfeeds/[id]",
    source: "MH 그룹",
    views: 9821,
    thumb: "/images/news/sample1.jpg",
  },
  {
    id: "n2",
    title: "고객 공지: 지급 일정 조정 안내",
    summary:
      "다음 주 월요일(공휴일)로 인해 일부 상품의 이자 지급일이 화요일로 조정됩니다.",
    createdAt: "2025-09-29T03:00:00+09:00",
    tags: [],
    views: 5412,
    thumb: "/images/news/sample2.jpg",
  },
  {
    id: "n3",
    title: "신규 상품 사전예약 시작",
    summary:
      "만기 12개월, 분기 이자 지급형 상품의 사전예약이 오늘부터 시작됩니다. 한정 수량.",
    createdAt: "2025-09-27T09:00:00+09:00",
    tags: [],
    views: 12034,
    thumb: "/images/news/sample3.jpg",
  },
  {
    id: "n4",
    title: "보안 점검 완료 공지",
    summary: "2단계 인증(OTP) 베타가 곧 오픈됩니다. 계정 보안을 강화하세요.",
    createdAt: "2025-09-22T09:00:00+09:00",
    tags: [],
    views: 3110,
    thumb: "/images/news/sample4.jpg",
  },
];

// 페이지네이션 페이지 크기
const PAGE_SIZE = 10 as const;

// ---------------------------
// 시간 포맷터: 좌측에 시:분, 보조로 날짜 표기
// ---------------------------
const timeFmt = new Intl.DateTimeFormat("ko-KR", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

const dateFmt = new Intl.DateTimeFormat("ko-KR", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  weekday: "short",
});

function useNow(): number {
  const [now, setNow] = useState<number>(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(id);
  }, []);
  return now;
}

function timeAgo(iso: string, nowMs: number): string {
  const diff = nowMs - new Date(iso).getTime();
  const s = Math.max(0, Math.floor(diff / 1000));
  if (s < 60) return `${s}초 전`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}분 전`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}시간 전`;
  const d = Math.floor(h / 24);
  if (d < 7) return `${d}일 전`;
  const w = Math.floor(d / 7);
  if (w < 5) return `${w}주 전`;
  const mo = Math.floor(d / 30);
  if (mo < 12) return `${mo}개월 전`;
  const y = Math.floor(d / 365);
  return `${y}년 전`;
}

// ---------------------------
// 컴포넌트 시작
// ---------------------------
export default function Page() {
  // 탭: 최신 vs 많이 본
  const [tab, setTab] = useState<"latest" | "most">("latest");

  // 검색·태그
  const [q, setQ] = useState<string>("");
  const now = useNow();
  const [page, setPage] = useState<number>(1);

  // 정렬된 원천 데이터
  const sorted = useMemo(() => {
    const arr = [...NEWS];
    if (tab === "most") arr.sort((a, b) => (b.views ?? 0) - (a.views ?? 0));
    else
      arr.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    return arr;
  }, [tab]);

  // 필터링
  const items = useMemo(() => {
    const key = q.trim().toLowerCase();
    return sorted.filter((n) => {
      if (key === "") return true;
      const bucket = `${n.title} ${n.summary} ${n.source ?? ""}`.toLowerCase();
      return bucket.includes(key);
    });
  }, [q, sorted]);

  // 페이지네이션 계산
  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(items.length / PAGE_SIZE)),
    [items]
  );
  const pageItems = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return items.slice(start, start + PAGE_SIZE);
  }, [items, page]);

  // 페이지 변경 시 검색·탭이 바뀌면 1페이지로 초기화
  useEffect(() => {
    setPage(1);
  }, [q, tab]);

  return (
    <div className="mx-auto max-w-5xl px-6 py-8">
      {/* 상단 탭: 최신 뉴스 / 많이 본 뉴스 */}
      <div className="mb-4 flex items-center gap-2">
        <button
          onClick={() => setTab("latest")}
          className={`rounded-full px-4 py-2 text-sm font-semibold border ${
            tab === "latest"
              ? "bg-gray-900 text-white border-gray-900"
              : "bg-white text-gray-800"
          }`}
        >
          최신 뉴스
        </button>
        <button
          onClick={() => setTab("most")}
          className={`rounded-full px-4 py-2 text-sm font-semibold border ${
            tab === "most"
              ? "bg-gray-900 text-white border-gray-900"
              : "bg-white text-gray-800"
          }`}
        >
          많이 본 뉴스
        </button>
      </div>

      {/* 검색·초기화 */}
      <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-extrabold">뉴스피드</h1>
        <div className="flex gap-2">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="검색 (제목/내용/출처)"
            className="w-72 rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gray-900"
          />
          <button
            onClick={() => {
              setQ("");
            }}
            className="rounded-xl border px-3 py-2 text-sm"
          >
            초기화
          </button>
        </div>
      </div>

      {/* 리스트 레이아웃: 이미지 오른쪽, 좌측 시간, 중앙 본문 */}
      <div className="divide-y rounded-2xl border bg-white shadow-sm">
        {pageItems.map((n) => {
          const dt = new Date(n.createdAt);
          const hhmm = timeFmt.format(dt);
          const ymdw = dateFmt.format(dt);
          return (
            <article
              key={n.id}
              className="grid grid-cols-[72px_1fr_128px] items-center gap-4 p-4 sm:grid-cols-[88px_1fr_176px]"
            >
              {/* 좌측: 시간/날짜 블럭 */}
              <div className="text-center">
                <div className="text-base font-bold text-gray-900">{hhmm}</div>
                <div className="mt-0.5 text-[11px] text-gray-500">{ymdw}</div>
              </div>

              {/* 중앙: 콘텐츠 */}
              <div>
                <div className="flex flex-wrap items-center gap-1 text-[11px] text-gray-500">
                  {n.source ? <span>· {n.source}</span> : null}
                  <span>· {timeAgo(n.createdAt, now)}</span>
                  {/* 조회수 */}
                  <span className="ml-1 inline-flex items-center gap-1">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12Z"
                        stroke="currentColor"
                        strokeWidth="1.6"
                      />
                      <circle
                        cx="12"
                        cy="12"
                        r="3"
                        stroke="currentColor"
                        strokeWidth="1.6"
                      />
                    </svg>
                    <span>{(n.views ?? 0).toLocaleString()}</span>
                  </span>
                </div>

                <h2 className="mt-1 line-clamp-1 text-base font-semibold text-gray-900">
                  {n.title}
                </h2>
                <p className="mt-1 line-clamp-2 text-sm text-gray-600">
                  {n.summary}
                </p>

                <div className="mt-2 flex items-center justify-between">
                  <span className="text-xs text-gray-500">
                    {n.source ?? "MH 그룹"}
                  </span>
                  {n.href ? (
                    <Link
                      href={`/newsfeeds/${n.id}`}
                      className="text-sm font-semibold text-[#4f86ff] hover:underline"
                    >
                      자세히 보기
                    </Link>
                  ) : (
                    <button
                      className="text-sm font-semibold text-[#4f86ff] opacity-60"
                      disabled
                    >
                      자세히 보기
                    </button>
                  )}
                </div>
              </div>

              {/* 우측: 썸네일 */}
              <div className="relative h-20 w-full overflow-hidden rounded-xl bg-gray-100 sm:h-24">
                {n.thumb ? (
                  <Image
                    src={n.thumb}
                    alt="thumbnail"
                    fill
                    sizes="176px"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-xs text-gray-400">
                    이미지 없음
                  </div>
                )}
              </div>
            </article>
          );
        })}

        {pageItems.length === 0 && (
          <div className="p-10 text-center text-gray-600">
            조건에 맞는 소식이 없습니다.
          </div>
        )}
      </div>

      {/* 페이지네이션 */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
          className={`rounded-lg border px-3 py-1.5 text-sm ${
            page === 1 ? "opacity-50" : "hover:bg-gray-50"
          }`}
        >
          이전
        </button>
        {Array.from({ length: totalPages }, (_, i) => i + 1)
          .slice(Math.max(0, page - 3), Math.max(0, page - 3) + 5)
          .map((p) => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className={`rounded-lg border px-3 py-1.5 text-sm ${
                p === page
                  ? "bg-gray-900 text-white border-gray-900"
                  : "hover:bg-gray-50"
              }`}
            >
              {p}
            </button>
          ))}
        <button
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          disabled={page === totalPages}
          className={`rounded-lg border px-3 py-1.5 text-sm ${
            page === totalPages ? "opacity-50" : "hover:bg-gray-50"
          }`}
        >
          다음
        </button>
      </div>
    </div>
  );
}
