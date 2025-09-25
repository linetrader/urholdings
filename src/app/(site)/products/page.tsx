// src/app/(site)/products/page.tsx
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { listProducts } from "@/lib/db";

// ✅ 커버 이미지(디폴트용)
import coverDoge from "@/images/cover-doge.jpg";
import coverDatacenter from "@/images/cover-datacenter.png";
import coverAI from "@/images/cover-ai.jpg";

const coverMap: Record<string, StaticImageData> = {
  "/images/cover-doge.jpg": coverDoge,
  "/images/cover-datacenter.png": coverDatacenter,
  "/images/cover-ai.jpg": coverAI,
  // DB에 키만 저장했다면: "doge": coverDoge, 등으로 매핑
};

const normalizeCover = (src: string | StaticImageData) =>
  typeof src === "string" ? coverMap[src] ?? src : src;

type Funding = {
  id: string;
  title: string;
  status: "ACTIVE" | "COMPLETED" | "COMING_SOON";
  cover: string | StaticImageData; // ← string도 허용 (DB의 coverUrl)
  desc: string;
  investAmount: number;
  totalProfit: number;
  dailyAvgProfit: number;
  progressPct: number;
  raised: number;
  target: number;
};

const WON = (n: number) => n.toLocaleString("ko-KR") + "원";

// === 뱃지 ===
function Badge({ status }: { status: Funding["status"] }) {
  const map = {
    ACTIVE: { text: "모집중", cls: "bg-emerald-500" },
    COMPLETED: { text: "완료", cls: "bg-slate-400" },
    COMING_SOON: { text: "COMING SOON", cls: "bg-amber-500" },
  }[status];
  return (
    <span
      className={`absolute top-3 right-3 rounded-full px-3 py-1 text-xs font-bold text-white ${map.cls}`}
    >
      {map.text}
    </span>
  );
}

// === 진행률 바 ===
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

// === 카드 ===
function FundingCard({ f }: { f: Funding }) {
  const isComing = f.status === "COMING_SOON";
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white text-slate-900 shadow-sm">
      {/* Cover */}
      <div className="relative h-56 w-full overflow-hidden">
        <Image
          src={f.cover}
          alt={f.title}
          fill
          className={`object-cover ${isComing ? "opacity-90" : ""}`}
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <Badge status={f.status} />
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-2xl font-bold tracking-tight">{f.title}</h3>
        <p className="mt-2 text-sm text-slate-600">{f.desc}</p>

        {/* 금액 정보 */}
        <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
          <dt className="text-slate-500">투자금</dt>
          <dd className="text-slate-800">{WON(f.investAmount)}</dd>
          <dt className="text-slate-500">총 수익금</dt>
          <dd className="text-slate-800">{WON(f.totalProfit)}</dd>
          <dt className="text-slate-500">일 평균 수익금</dt>
          <dd className="text-slate-800">{WON(f.dailyAvgProfit)}</dd>
        </dl>

        <div className="mt-5">
          <span className="text-sm text-slate-500">진행률</span>
          <Progress pct={f.progressPct} />
          <div className="mt-2 flex justify-between text-xs text-slate-500">
            <span>{WON(f.raised)}</span>
            <span>{WON(f.target)}</span>
          </div>
        </div>

        {/* 버튼 */}
        {isComing ? (
          <button
            disabled
            className="mt-auto h-12 w-full rounded-xl px-4 text-sm font-semibold cursor-not-allowed bg-gray-200 text-gray-500"
          >
            COMING SOON
          </button>
        ) : (
          <Link href={`/products/${f.id}`} className="mt-auto">
            <button className="h-12 w-full rounded-xl px-4 text-sm font-semibold bg-indigo-600 text-white transition-colors hover:bg-indigo-500">
              가입하기
            </button>
          </Link>
        )}
      </div>
    </article>
  );
}

// export const dynamic = "force-dynamic";

export default async function Products() {
  const rows = await listProducts();

  const fallback: Funding[] = [
    {
      id: "f1",
      title: "펀딩 I",
      status: "ACTIVE",
      cover: coverDoge,
      desc: "도지코인 채굴 사업으로 안정적인 수익.",
      investAmount: 1_000_000_000,
      totalProfit: 5_000_000,
      dailyAvgProfit: 1_000_000,
      progressPct: 99,
      raised: 2_970_000_000,
      target: 3_000_000_000,
    },
    {
      id: "f2",
      title: "펀딩 II",
      status: "ACTIVE",
      cover: coverDatacenter,
      desc: "태양광 기반 데이터센터로 수익 추구.",
      investAmount: 1_000_000_000,
      totalProfit: 8_000_000,
      dailyAvgProfit: 500_000,
      progressPct: 34,
      raised: 1_020_000_000,
      target: 3_000_000_000,
    },
    {
      id: "f3",
      title: "펀딩 III",
      status: "COMING_SOON",
      cover: coverAI,
      desc: "단일 토큰 스테이킹 기반 수익.",
      investAmount: 0,
      totalProfit: 0,
      dailyAvgProfit: 0,
      progressPct: 0,
      raised: 0,
      target: 8_000_000_000,
    },
  ];

  // …데이터 변환부
  const data: Funding[] =
    rows.length > 0
      ? rows.map((p) => ({
          id: p.id,
          title: p.name,
          status: p.status ?? "ACTIVE",
          cover: normalizeCover(p.coverUrl ?? coverDoge),
          desc: p.shortDesc ?? "",
          investAmount: p.investAmount ?? 0,
          totalProfit: p.totalProfit ?? 0,
          dailyAvgProfit: p.dailyAvgProfit ?? 0,
          progressPct: p.progressPct ?? 0,
          raised: p.raised ?? 0,
          target: p.target ?? 0,
        }))
      : fallback;

  return (
    <main className="mx-auto max-w-7xl px-4 md:px-6 py-10">
      <section className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
        {data.map((f) => (
          <FundingCard key={f.id} f={f} />
        ))}
      </section>
    </main>
  );
}
