// src/app/withdraw/success/page.tsx
import { cookies } from "next/headers";
import Link from "next/link";
import type { ReactNode } from "react";

export const dynamic = "force-dynamic";

type Unit = "KRW" | "DOGE" | "VAST";
type Ticket = {
  requestId?: string;
  requestedAt?: string | number;
  fund: string;
  unit: Unit;
  amount: number;
  bank: string;
  account: string;
  holder: string;
  ts: number;
  fee?: number;
  receive?: number;
};

function isTicket(v: unknown): v is Ticket {
  if (typeof v !== "object" || v === null) return false;
  const o = v as Record<string, unknown>;
  const unitOk = o.unit === "KRW" || o.unit === "DOGE" || o.unit === "VAST";
  return (
    typeof o.fund === "string" &&
    unitOk &&
    typeof o.amount === "number" &&
    typeof o.bank === "string" &&
    typeof o.account === "string" &&
    typeof o.holder === "string" &&
    typeof o.ts === "number"
  );
}
function tryParseTicket(raw: string): Ticket | null {
  try {
    const a: unknown = JSON.parse(raw);
    if (isTicket(a)) return a;
  } catch {}
  try {
    const decoded = decodeURIComponent(raw);
    const b: unknown = JSON.parse(decoded);
    if (isTicket(b)) return b;
  } catch {}
  return null;
}

const fmtKRW = (n: number) => "₩" + (n || 0).toLocaleString("ko-KR");
const fmtNum = (n: number) => (n || 0).toLocaleString("ko-KR");

export default async function WithdrawSuccessPage() {
  const cookieStore = await cookies();
  const raw = cookieStore.get("withdrawTicket")?.value ?? null;
  const t = raw ? tryParseTicket(raw) : null;

  const Shell = ({
    title,
    subtitle,
    children,
  }: {
    title: string;
    subtitle?: string;
    children: ReactNode;
  }) => (
    <main className="mx-auto max-w-3xl px-4 md:px-6 py-14">
      <div className="rounded-2xl border p-8 bg-white ring-1 ring-black/5">
        <h1 className="text-xl font-bold">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-gray-600">{subtitle}</p>}
        {children}
      </div>
    </main>
  );

  if (!t) {
    return (
      <Shell
        title="출금 요청 완료"
        subtitle="요약 정보를 찾을 수 없습니다. 홈으로 이동해 주세요."
      >
        <div className="mt-6 flex justify-end">
          <Link
            href="/"
            className="h-11 inline-flex items-center rounded-[10px] bg-blue-600 px-5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            홈으로
          </Link>
        </div>
      </Shell>
    );
  }

  const whenRaw = t.requestedAt ?? t.ts;
  const when =
    typeof whenRaw === "string" ? new Date(whenRaw) : new Date(whenRaw);
  const timeLabel = new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(when);
  const rid = `WD-${when.getFullYear()}${String(when.getMonth() + 1).padStart(
    2,
    "0"
  )}${String(when.getDate()).padStart(2, "0")}-${Math.floor(
    (t.ts || Date.now()) % 1_000_000
  )
    .toString()
    .padStart(6, "0")}`;

  return (
    <Shell
      title="출금 요청이 접수되었습니다."
      subtitle="처리 상태는 마이페이지 > 출금 내역에서 확인하실 수 있습니다."
    >
      <br />
      <section>
        <h2 className="text-lg font-semibold border-b pb-3 leading-snug">
          출금 요청 정보
        </h2>
        <div className="mt-4 grid gap-2 text-base text-gray-900">
          <Row label="출금요청 번호" value={rid} />
          <Row label="출금요청 시간" value={timeLabel} />
          <Row
            label="출금요청 금액"
            value={
              t.unit === "KRW"
                ? fmtKRW(t.amount)
                : `${fmtNum(t.amount)} ${t.unit}`
            }
          />
          <Row label="출금요청 상품" value={t.fund} />
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold border-b pb-3 leading-snug">
          출금 계좌 정보
        </h2>
        <div className="mt-4 grid gap-2 text-base text-gray-900">
          <Row label="은행명" value={t.bank} />
          <Row label="예금주" value={t.holder} />
          <Row
            label="계좌번호"
            value={<span className="tabular-nums">{t.account}</span>}
          />
        </div>
      </section>

      {(typeof t.fee === "number" || typeof t.receive === "number") && (
        <section className="mt-8">
          <h2 className="text-lg font-semibold border-b pb-3 leading-snug">
            정산 요약
          </h2>
          <div className="mt-4 grid gap-2 text-base text-gray-900">
            {"fee" in t && (
              <Row
                label="수수료"
                value={
                  t.unit === "KRW"
                    ? fmtKRW(t.fee ?? 0)
                    : `${fmtNum(t.fee ?? 0)} ${t.unit}`
                }
              />
            )}
            {"receive" in t && (
              <Row
                label="실수령액"
                value={
                  t.unit === "KRW"
                    ? fmtKRW(t.receive ?? 0)
                    : `${fmtNum(t.receive ?? 0)} ${t.unit}`
                }
              />
            )}
          </div>
        </section>
      )}

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="h-12 inline-flex items-center rounded-2xl bg-blue-600 px-6 text-sm md:text-base font-semibold text-white hover:bg-blue-700"
        >
          홈으로
        </Link>
        <Link
          href="/mypage/mywithdrawals"
          className="h-12 inline-flex items-center rounded-2xl bg-gray-100 px-6 text-sm md:text-base font-medium text-gray-900 hover:bg-gray-200"
        >
          출금내역 보기
        </Link>
      </div>
    </Shell>
  );
}

function Row({ label, value }: { label: string; value: ReactNode }) {
  return (
    <p className="flex items-start justify-between gap-3">
      <span className="font-medium shrink-0">{label}:</span>
      <span className="text-gray-900">{value}</span>
    </p>
  );
}
