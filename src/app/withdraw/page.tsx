"use client";

import { useMemo, useState } from "react";

/* ===== 셋업(규정/더미데이터) ===== */
type Unit = "KRW" | "DOGE" | "VAST";

type ProductBalance = {
  id: string;
  name: string; // 펀딩 I, II, III …
  unit: Unit; // 원/DOGE/VAST
  balance: number; // 출금 가능 수익
  purchases: number; // 몇 건 구매했는지(보조표시)
  canWithdraw: boolean; // 출금 가능 여부
};

const RULE = {
  minKrw: 500_000, // 최소 출금금액(원)
  feeRate: 0.03, // 수수료 %
  dailyLimit: 3, // 일일 출금 제한 횟수
};

// 로그인 사용자 기준(예시)
const USER_STATE = {
  usedToday: 0,
  freeFeeRemain: 1, // 첫 출금 1회 수수료 무료
};

// 수익 현황(예시 데이터)
const PRODUCTS: ProductBalance[] = [
  {
    id: "p3",
    name: "펀딩 III",
    unit: "VAST",
    balance: 1_000_000,
    purchases: 2,
    canWithdraw: true,
  },
  {
    id: "p1",
    name: "펀딩 I",
    unit: "DOGE",
    balance: 48_941,
    purchases: 1,
    canWithdraw: true,
  },
  {
    id: "p2",
    name: "펀딩 II",
    unit: "KRW",
    balance: 15_832_833,
    purchases: 1,
    canWithdraw: true,
  },
];

/* ===== 유틸 ===== */
const fmtKRW = (n: number) => "₩" + n.toLocaleString("ko-KR");
const fmtNum = (n: number) => n.toLocaleString("ko-KR");

/* ===== 메인 ===== */
export default function WithdrawPage() {
  const [selectedId, setSelectedId] = useState<string>("");
  const [amount, setAmount] = useState<string>(""); // 입력값 문자열 유지
  const [bank, setBank] = useState("");
  const [account, setAccount] = useState("");
  const [holder, setHolder] = useState("");

  // (예시) 로그인 사용자 상태
  const [usedToday, setUsedToday] = useState(USER_STATE.usedToday);
  const [freeFeeRemain, setFreeFeeRemain] = useState(USER_STATE.freeFeeRemain);

  const selected = useMemo(
    () => PRODUCTS.find((p) => p.id === selectedId) || null,
    [selectedId]
  );

  const parsedAmount = useMemo(() => {
    const n = Number(amount.replaceAll(",", ""));
    return Number.isFinite(n) && n > 0 ? n : 0;
  }, [amount]);

  // 수수료/실수령 계산(통화 단위 구분 없이 동일 규칙 적용)
  const fee = useMemo(() => {
    if (!selected) return 0;
    if (parsedAmount <= 0) return 0;
    if (freeFeeRemain > 0) return 0;
    return Math.floor(parsedAmount * RULE.feeRate);
  }, [parsedAmount, selected, freeFeeRemain]);

  const receive = Math.max(0, parsedAmount - fee);

  const remainingToday = Math.max(0, RULE.dailyLimit - usedToday);

  // 검증
  const validate = () => {
    if (!selected) return { ok: false, msg: "펀딩을 선택해주세요." };
    if (!selected.canWithdraw)
      return { ok: false, msg: "해당 펀딩은 현재 출금이 불가합니다." };

    if (parsedAmount <= 0) return { ok: false, msg: "출금 금액을 입력하세요." };
    if (parsedAmount > selected.balance)
      return { ok: false, msg: "보유 수익보다 큰 금액은 출금할 수 없습니다." };

    // KRW인 경우 최소 출금금액 적용
    if (selected.unit === "KRW" && parsedAmount < RULE.minKrw)
      return {
        ok: false,
        msg: `최소 출금 금액은 ${fmtKRW(RULE.minKrw)} 입니다.`,
      };

    if (remainingToday <= 0)
      return { ok: false, msg: "오늘의 출금 가능 횟수를 모두 사용했습니다." };

    if (!bank.trim()) return { ok: false, msg: "은행명을 입력하세요." };
    if (!account.trim()) return { ok: false, msg: "계좌번호를 입력하세요." };
    if (!holder.trim()) return { ok: false, msg: "예금주를 입력하세요." };

    return { ok: true, msg: "" };
  };

  const submit = () => {
    const v = validate();
    if (!v.ok) {
      alert(v.msg);
      return;
    }

    // 실제론 API 호출
    alert(
      [
        "출금 요청이 접수되었습니다.",
        `펀딩: ${selected!.name}`,
        `출금 금액: ${
          selected!.unit === "KRW"
            ? fmtKRW(parsedAmount)
            : `${fmtNum(parsedAmount)} ${selected!.unit}`
        }`,
        `수수료: ${
          selected!.unit === "KRW"
            ? fmtKRW(fee)
            : `${fmtNum(fee)} ${selected!.unit}`
        }`,
        `실수령액: ${
          selected!.unit === "KRW"
            ? fmtKRW(receive)
            : `${fmtNum(receive)} ${selected!.unit}`
        }`,
        `은행: ${bank} / 계좌: ${account} / 예금주: ${holder}`,
      ].join("\n")
    );

    // 폼/상태 업데이트 (예시)
    setUsedToday((x) => x + 1);
    if (freeFeeRemain > 0) setFreeFeeRemain(0);
    setAmount("");
  };

  const primaryBtn =
    "h-11 rounded-xl bg-gray-900 px-4 text-sm font-semibold text-white hover:bg-black disabled:opacity-40 disabled:cursor-not-allowed";

  return (
    <main className="mx-auto max-w-7xl px-4 md:px-6 py-10">
      {/* 헤더 */}
      <header className="text-center mb-6">
        <p className="mt-1 text-sm text-gray-600">누적된 수익을 출금하세요.</p>
      </header>

      {/* 안내 카드 */}
      <section className="rounded-2xl border bg-white p-5 shadow-sm">
        <h2 className="text-base font-semibold text-gray-900">출금 안내</h2>

        <div className="mt-3 grid gap-3 sm:grid-cols-4">
          <GuideItem label="최소 출금 금액" value={fmtKRW(RULE.minKrw)} />
          <GuideItem
            label="출금 수수료"
            value={`${(RULE.feeRate * 100).toFixed(0)}%`}
          />
          <GuideItem label="일일 출금 제한" value={`${RULE.dailyLimit}회`} />
          <GuideItem
            label="오늘 신청 가능"
            value={`${remainingToday}회`}
            highlight={remainingToday > 0}
          />
        </div>

        {freeFeeRemain > 0 && (
          <div className="mt-3 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700 ring-1 ring-emerald-100">
            첫 출금은 수수료가 무료입니다.
          </div>
        )}
      </section>

      {/* 수익 현황 */}
      <section className="mt-6 rounded-2xl border bg-white p-5 shadow-sm">
        <h2 className="text-base font-semibold text-gray-900">수익 현황</h2>
        <div className="mt-3 space-y-3">
          {PRODUCTS.map((p) => (
            <div
              key={p.id}
              className="flex items-center justify-between rounded-xl border px-4 py-3"
            >
              <div>
                <div className="font-semibold text-gray-900">{p.name}</div>
                <div className="text-xs text-gray-500">
                  {p.purchases}건 구매
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="font-bold">
                  {p.unit === "KRW"
                    ? fmtKRW(p.balance)
                    : `${fmtNum(p.balance)} ${p.unit}`}
                </span>
                <span
                  className={`rounded-full px-2 py-1 text-xs ring-1 ${
                    p.canWithdraw
                      ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
                      : "bg-gray-50 text-gray-500 ring-gray-200"
                  }`}
                >
                  {p.canWithdraw ? "출금 가능" : "출금 불가"}
                </span>
                <button
                  onClick={() => setSelectedId(p.id)}
                  className="rounded-lg border px-3 py-2 text-sm hover:bg-gray-50"
                >
                  선택
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 출금 요청 */}
      <section className="mt-6 rounded-2xl border bg-white p-5 shadow-sm">
        <h2 className="text-base font-semibold text-gray-900">출금 요청</h2>

        <div className="mt-4 grid gap-4">
          {/* 펀딩 선택 */}
          <div>
            <label className="mb-1 block text-sm text-gray-600">
              펀딩 선택
            </label>
            <select
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
              className="h-11 w-full rounded-xl border px-3 text-sm"
            >
              <option value="">펀딩을 선택하세요…</option>
              {PRODUCTS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}{" "}
                  {p.unit === "KRW"
                    ? `- ${fmtKRW(p.balance)}`
                    : `- ${fmtNum(p.balance)} ${p.unit}`}
                </option>
              ))}
            </select>
          </div>

          {/* 금액 */}
          <div>
            <label className="mb-1 block text-sm text-gray-600">
              출금 금액{" "}
              {selected
                ? `(${selected.unit === "KRW" ? "원" : selected.unit})`
                : ""}
            </label>
            <div className="flex items-center gap-2">
              <input
                value={amount}
                onChange={(e) =>
                  setAmount(e.target.value.replace(/[^\d,]/g, ""))
                }
                placeholder={
                  selected?.unit === "KRW" ? "예: 1,000,000" : "예: 100,000"
                }
                className="h-11 flex-1 rounded-xl border px-3 text-sm"
              />
              <button
                onClick={() =>
                  setAmount(selected ? selected.balance.toString() : "")
                }
                disabled={!selected}
                className="h-11 rounded-xl border px-3 text-sm hover:bg-gray-50 disabled:opacity-40"
              >
                최대
              </button>
            </div>
            {selected?.unit === "KRW" && (
              <p className="mt-1 text-xs text-gray-500">
                최소 출금 {fmtKRW(RULE.minKrw)} / 현재 잔액{" "}
                {fmtKRW(selected.balance)}
              </p>
            )}
          </div>

          {/* 계산 결과 */}
          <div className="grid gap-2 sm:grid-cols-3">
            <CalcItem
              label="출금 수수료"
              value={
                selected
                  ? selected.unit === "KRW"
                    ? fmtKRW(fee)
                    : `${fmtNum(fee)} ${selected.unit}`
                  : "-"
              }
            />
            <CalcItem
              label="실수령액"
              value={
                selected
                  ? selected.unit === "KRW"
                    ? fmtKRW(receive)
                    : `${fmtNum(receive)} ${selected.unit}`
                  : "-"
              }
              strong
            />
            <CalcItem label="오늘 남은 출금" value={`${remainingToday}회`} />
          </div>

          {/* 계좌 정보 */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="sm:col-span-1">
              <label className="mb-1 block text-sm text-gray-600">은행명</label>
              <input
                value={bank}
                onChange={(e) => setBank(e.target.value)}
                placeholder="예: 국민은행"
                className="h-11 w-full rounded-xl border px-3 text-sm"
              />
            </div>
            <div className="sm:col-span-1">
              <label className="mb-1 block text-sm text-gray-600">
                계좌번호
              </label>
              <input
                value={account}
                onChange={(e) => setAccount(e.target.value)}
                placeholder="예: 123456-78-901234"
                className="h-11 w-full rounded-xl border px-3 text-sm"
              />
            </div>
            <div className="sm:col-span-1">
              <label className="mb-1 block text-sm text-gray-600">예금주</label>
              <input
                value={holder}
                onChange={(e) => setHolder(e.target.value)}
                placeholder="예: 홍길동"
                className="h-11 w-full rounded-xl border px-3 text-sm"
              />
            </div>
          </div>

          {/* 버튼 */}
          <div className="mt-2 flex items-center justify-end gap-2">
            <button
              onClick={() => {
                setSelectedId("");
                setAmount("");
                setBank("");
                setAccount("");
                setHolder("");
              }}
              className="h-11 rounded-xl border px-4 text-sm hover:bg-gray-50"
            >
              취소
            </button>
            <button onClick={submit} className={primaryBtn}>
              출금 요청 제출
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

/* ===== 소품 ===== */
function GuideItem({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="rounded-xl border px-3 py-2">
      <div className="text-xs text-gray-500">{label}</div>
      <div
        className={`mt-1 text-sm font-semibold ${
          highlight ? "text-emerald-700" : "text-gray-900"
        }`}
      >
        {value}
      </div>
    </div>
  );
}

function CalcItem({
  label,
  value,
  strong,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <div className="rounded-xl border px-3 py-2">
      <div className="text-xs text-gray-500">{label}</div>
      <div
        className={`mt-1 ${
          strong ? "text-base font-extrabold" : "text-sm font-semibold"
        } text-gray-900`}
      >
        {value}
      </div>
    </div>
  );
}
