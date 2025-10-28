// src/app/(site)/dashboard/page.tsx
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Funding = {
  id: string;
  title: string;
  status: "ACTIVE" | "COMPLETED" | "COMING_SOON";
  cover: string;
  desc: string;
  investAmount: number;
  totalProfit: number;
  dailyAvgProfit: number;
  dayChangePct: number;
  progressPct: number;
  raised: number;
  target: number;
};

const WON = (n: number) => n.toLocaleString("ko-KR") + "원";

// ✅ 폴백 카드 3개
const FALLBACK: Funding[] = [
  {
    id: "f1",
    title: "펀딩 I",
    status: "ACTIVE",
    cover: "/images/cover-doge.jpg",
    desc: "도지코인 채굴 사업 요약",
    investAmount: 0,
    totalProfit: 0,
    dailyAvgProfit: 0,
    dayChangePct: 0,
    progressPct: 99,
    raised: 2_970_000_000,
    target: 3_000_000_000,
  },
  {
    id: "f2",
    title: "펀딩 II",
    status: "ACTIVE",
    cover: "/images/cover-datacenter.png",
    desc: "태양광 데이터센터 요약",
    investAmount: 0,
    totalProfit: 0,
    dailyAvgProfit: 0,
    dayChangePct: 0,
    progressPct: 34,
    raised: 1_020_000_000,
    target: 3_000_000_000,
  },
  {
    id: "f3",
    title: "펀딩 III",
    status: "COMING_SOON",
    cover: "/images/cover-ai.jpg",
    desc: "디지털 참여 플랫폼 요약",
    investAmount: 0,
    totalProfit: 0,
    dailyAvgProfit: 0,
    dayChangePct: 0,
    progressPct: 0,
    raised: 0,
    target: 8_000_000_000,
  },
];

function Badge({ status }: { status: Funding["status"] }) {
  const map =
    status === "ACTIVE"
      ? { text: "OPEN", cls: "bg-emerald-500" }
      : status === "COMPLETED"
      ? { text: "DONE", cls: "bg-slate-400" }
      : { text: "COMING SOON", cls: "bg-amber-500" };
  return (
    <span
      className={`absolute top-3 right-3 rounded-full px-3 py-1 text-xs font-bold text-white ${map.cls}`}
    >
      {map.text}
    </span>
  );
}

function LineStat({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex h-12 items-center justify-between rounded-xl border bg-white px-3">
      <span className="text-sm text-slate-600">{label}</span>
      <span
        className={`text-sm font-semibold tabular-nums ${
          highlight ? "text-emerald-600" : "text-slate-900"
        }`}
      >
        {value}
      </span>
    </div>
  );
}

function Progress({ pct }: { pct: number }) {
  const safe = Math.min(100, Math.max(0, pct));
  return (
    <div className="mt-3">
      <div className="h-2 w-full rounded-full bg-gray-200">
        <div
          className="h-2 rounded-full bg-indigo-600"
          style={{ width: `${safe}%` }}
        />
      </div>
      <div className="mt-1 text-right text-xs text-slate-500">{safe}%</div>
    </div>
  );
}

function FundingCard({ f }: { f: Funding }) {
  const isComing = f.status === "COMING_SOON";
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white text-slate-900 shadow-sm">
      <div className="relative h-56 w-full overflow-hidden">
        <Image
          src={f.cover || "/images/placeholder.png"}
          alt={f.title}
          fill
          className={`object-cover ${isComing ? "opacity-90" : ""}`}
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <Badge status={f.status} />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-2xl font-bold tracking-tight">{f.title}</h3>
        <p className="mt-2 text-sm text-slate-600">{f.desc}</p>
        <div className="mt-4 grid gap-2">
          <LineStat label="구매 금액" value={WON(f.investAmount)} />
          <LineStat label="일일 수익" value={WON(f.dailyAvgProfit)} highlight />
        </div>
        <div className="mt-4 rounded-xl border p-4 flex flex-col items-center text-center">
          <div className="text-xs text-gray-400 mt-1">누적 수익</div>
          <div className="mt-1 text-2xl font-bold tabular-nums">
            {WON(f.totalProfit)}
          </div>
        </div>
        <div className="mt-5">
          <span className="text-sm text-slate-500">진행률</span>
          <Progress pct={f.progressPct} />
          <div className="mt-2 flex justify-between text-xs text-slate-500">
            <span className="tabular-nums">{WON(f.raised)}</span>
            <span className="tabular-nums">{WON(f.target)}</span>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function DashboardPage() {
  const [rows, setRows] = useState<Funding[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const r = await fetch("/api/dashboard", { cache: "no-store" });
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        const j = await r.json();
        setRows((j?.items as Funding[]) ?? []);
      } catch (e) {
        setError(e instanceof Error ? e.message : "unknown");
        // 폴백 그대로 렌더
      }
    })();
  }, []);

  const data = rows.length > 0 ? rows : FALLBACK;

  return (
    <main className="mx-auto max-w-7xl px-4 md:px-6 py-10">
      {error && (
        <div className="mb-4 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-800">
          데이터 불러오기 실패: {error} · 폴백 화면 표시 중
        </div>
      )}
      <section className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
        {data.map((f) => (
          <FundingCard key={f.id} f={f} />
        ))}
      </section>
    </main>
  );
}
