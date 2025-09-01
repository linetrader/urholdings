// src/app/products/page.tsx
import Image, { type StaticImageData } from "next/image";

// 커버 이미지(파일명 그대로)
import coverDoge from "@/images/cover-doge.jpg";
import coverDatacenter from "@/images/cover-datacenter.png";
import coverAI from "@/images/cover-ai.jpg";

// 타입
type Funding = {
  id: string;
  title: string;
  status: "ACTIVE" | "COMPLETED" | "COMING_SOON";
  cover: StaticImageData;
  desc: string;

  investAmount: number; // 구매 금액(투자금)
  totalProfit: number; // 누적 수익
  dailyAvgProfit: number; // 일 평균 수익(표시만 유지)
  dayChangePct: number; // 24시간 변동(%)

  progressPct: number; // 진행률
  raised: number; // 현재 모금액
  target: number; // 목표 모금액
};

const WON = (n: number) => n.toLocaleString("ko-KR") + "원";
//const PCT = (n: number) => `${n > 0 ? "+" : ""}${n.toFixed(2)}%`;

// 상태 뱃지(한글)
function Badge({ status }: { status: Funding["status"] }) {
  const map =
    status === "ACTIVE"
      ? { text: "모집중", cls: "bg-emerald-500" }
      : status === "COMPLETED"
      ? { text: "완료", cls: "bg-slate-400" }
      : { text: "COMING SOON", cls: "bg-amber-500" };
  return (
    <span
      className={`absolute top-3 right-3 rounded-full px-3 py-1 text-xs font-bold text-white ${map.cls}`}
    >
      {map.text}
    </span>
  );
}

// 한 줄 라인 항목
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

// 진행률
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

// 카드
function FundingCard({ f }: { f: Funding }) {
  const isComing = f.status === "COMING_SOON";
  //const totalAmount = f.investAmount + f.totalProfit;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white text-slate-900 shadow-sm">
      {/* 커버 */}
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

      {/* 본문 */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-2xl font-bold tracking-tight">{f.title}</h3>
        <p className="mt-2 text-sm text-slate-600">{f.desc}</p>

        {/* 금액: 한 줄씩 */}
        <div className="mt-4 grid gap-2">
          <LineStat label="구매 금액" value={WON(f.investAmount)} />
          <LineStat label="총 수익" value={WON(f.totalProfit)} highlight />
        </div>

        {/* 원 수익 표시(누적) */}
        <div className="mt-4 rounded-xl border bg-gray-900 text-white p-4">
          <div className="text-xs text-gray-300">원 표시</div>
          <div className="mt-1 text-2xl font-bold tabular-nums">
            {WON(f.totalProfit)}
          </div>
          <div className="text-xs text-gray-400 mt-1">/ 누적 수익</div>
        </div>

        {/* 진행률 */}
        <div className="mt-5">
          <span className="text-sm text-slate-500">진행률</span>
          <Progress pct={f.progressPct} />
          <div className="mt-2 flex justify-between text-xs text-slate-500">
            <span className="tabular-nums">{WON(f.raised)}</span>
            <span className="tabular-nums">{WON(f.target)}</span>
          </div>
        </div>

        {/* 버튼(고정 높이) */}
        <button
          disabled={isComing}
          className={`mt-auto h-12 w-full rounded-xl px-4 text-sm font-semibold transition-colors ${
            isComing
              ? "cursor-not-allowed bg-gray-200 text-gray-500"
              : "bg-indigo-600 text-white hover:bg-indigo-500"
          }`}
        >
          {isComing ? "COMING SOON" : "가입하기"}
        </button>
      </div>
    </article>
  );
}

/* ───────── 데이터 ─────────
   요청: 펀딩1=99%, 펀딩1·2 가입 가능(모집중), 펀딩3만 커밍순 */
const data: Funding[] = [
  {
    id: "f1",
    title: "펀딩 I",
    status: "ACTIVE",
    cover: coverDoge,
    desc: "도지코인 채굴 사업으로 안정적인 수익을 얻으세요. 친환경 에너지와 글로벌 파트너십으로 안정적 수익을 제공합니다.",
    investAmount: 1_000_000_000,
    totalProfit: 5_000_000,
    dailyAvgProfit: 1_000_000,
    dayChangePct: -0.85,
    progressPct: 99,
    raised: 2_970_000_000,
    target: 3_000_000_000,
  },
  {
    id: "f2",
    title: "펀딩 II",
    status: "ACTIVE",
    cover: coverDatacenter,
    desc: "태양광 기반 데이터센터로 전력 변동 영향 없이 수익을 추구합니다.",
    investAmount: 1_000_000_000,
    totalProfit: 8_000_000,
    dailyAvgProfit: 500_000,
    dayChangePct: 5.23,
    progressPct: 34,
    raised: 1_020_000_000,
    target: 3_000_000_000,
  },
  {
    id: "f3",
    title: "펀딩 III",
    status: "COMING_SOON",
    cover: coverAI,
    desc: "디지털 참여 혁신 플랫폼. 단일 토큰 스테이킹으로 간편하게 수익을 얻는 서비스입니다.",
    investAmount: 0,
    totalProfit: 0,
    dailyAvgProfit: 0,
    dayChangePct: 0,
    progressPct: 0,
    raised: 0,
    target: 8_000_000_000,
  },
];

export default function Products() {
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
