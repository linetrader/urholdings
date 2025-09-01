"use client";

import { useMemo, useState } from "react";

/* ===== 셋업(규정/더미데이터) ===== */
type Unit = "KRW" | "DOGE" | "VAST";

type ProductBalance = {
  id: string;
  name: string;
  unit: Unit;
  balance: number;
  purchases: number;
  canWithdraw: boolean;
};

const RULE = {
  minKrw: 500_000,
  feeRate: 0.03,
  dailyLimit: 3,
};

const USER_STATE = {
  usedToday: 0,
  freeFeeRemain: 1,
};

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
    name: "출금 II",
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
  const [amount, setAmount] = useState<string>("");
  const [bank, setBank] = useState("");
  const [account, setAccount] = useState("");
  const [holder, setHolder] = useState("");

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

  const fee = useMemo(() => {
    if (!selected) return 0;
    if (parsedAmount <= 0) return 0;
    if (freeFeeRemain > 0) return 0;
    return Math.floor(parsedAmount * RULE.feeRate);
  }, [parsedAmount, selected, freeFeeRemain]);

  const receive = Math.max(0, parsedAmount - fee);
  const remainingToday = Math.max(0, RULE.dailyLimit - usedToday);

  const validate = () => {
    if (!selected) return { ok: false, msg: "펀딩을 선택해주세요." };
    if (!selected.canWithdraw)
      return { ok: false, msg: "해당 펀딩은 현재 출금이 불가합니다." };
    if (parsedAmount <= 0) return { ok: false, msg: "출금 금액을 입력하세요." };
    if (parsedAmount > selected.balance)
      return { ok: false, msg: "보유 수익보다 큰 금액은 출금할 수 없습니다." };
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
    if (!v.ok) return alert(v.msg);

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

    setUsedToday((x) => x + 1);
    if (freeFeeRemain > 0) setFreeFeeRemain(0);
    setAmount("");
  };

  /* ===== 스타일 프리셋 (스크린샷 톤) ===== */
  const sectionTitle = "text-[22px] font-extrabold leading-none text-gray-900";
  const fieldLabel = "text-sm text-gray-500";
  // const valueStrong = "text-base font-semibold text-rose-600"; // (필요 시 사용)
  const inputBase =
    "h-11 w-full rounded-[10px] border border-gray-300 bg-white px-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-200";
  const chip =
    "h-9 rounded-[10px] border border-gray-300 bg-white px-3 text-sm text-gray-700 hover:bg-gray-50";
  const primary =
    "h-11 rounded-[10px] bg-blue-600 px-5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-40";

  return (
    <main className="mx-auto max-w-3xl px-4 md:px-6 py-10 bg-white">
      {/* ── 출금 안내 */}
      <section>
        <h2 className={sectionTitle}>출금 안내</h2>

        {/* (1) Row 리스트 버전 */}
        <div className="mt-6 space-y-5">
          <Row label="최소 출금 금액">
            <span className="text-rose-600 font-semibold">
              {fmtKRW(RULE.minKrw)}
            </span>
          </Row>

          <Row label="출금 수수료">
            <span className="text-gray-900 font-semibold">
              {(RULE.feeRate * 100).toFixed(0)}%
            </span>
          </Row>

          <Row label="일일 출금 제한">
            <span className="text-gray-900 font-semibold">
              {RULE.dailyLimit}회
            </span>
          </Row>

          <Row label="오늘 신청 가능">
            <span
              className={`font-semibold ${
                remainingToday > 0 ? "text-emerald-700" : "text-gray-900"
              }`}
            >
              {remainingToday}회
            </span>
          </Row>
        </div>

        {freeFeeRemain > 0 && (
          <div className="mt-4 rounded-[10px] bg-emerald-50 px-3 py-2 text-sm text-emerald-700 ring-1 ring-emerald-100">
            첫 출금은 수수료가 무료입니다.
          </div>
        )}

        <hr className="my-8 border-gray-200" />

        {/* (1) 한 줄(가로 정렬) 버전 */}
        <div className="mt-6 flex flex-wrap items-baseline gap-x-8 gap-y-2 text-sm">
          <div className="flex items-baseline gap-2">
            <span className="text-gray-500">최소 출금 금액</span>
            <span className="font-semibold text-rose-600">
              {fmtKRW(RULE.minKrw)}
            </span>
          </div>

          <div className="flex items-baseline gap-2">
            <span className="text-gray-500">출금 수수료</span>
            <span className="font-semibold text-gray-900">
              {(RULE.feeRate * 100).toFixed(0)}%
            </span>
          </div>

          <div className="flex items-baseline gap-2">
            <span className="text-gray-500">일일 출금 제한</span>
            <span className="font-semibold text-gray-900">
              {RULE.dailyLimit}회
            </span>
          </div>

          <div className="flex items-baseline gap-2">
            <span className="text-gray-500">오늘 신청 가능</span>
            <span
              className={`font-semibold ${
                remainingToday > 0 ? "text-emerald-700" : "text-gray-900"
              }`}
            >
              {remainingToday}회
            </span>
          </div>
        </div>

        {freeFeeRemain > 0 && (
          <div className="mt-4 rounded-[10px] bg-emerald-50 px-3 py-2 text-sm text-emerald-700 ring-1 ring-emerald-100">
            첫 출금은 수수료가 무료입니다.
          </div>
        )}

        <hr className="my-8 border-gray-200" />

        {/* (2) 화이트 카드(칩형) 버전 */}
        <div className="rounded-2xl border border-gray-200 bg-white mt-4 p-5">
          <div className="grid gap-3 sm:grid-cols-4">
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
            <div className="mt-3 rounded-[10px] bg-emerald-50 px-3 py-2 text-sm text-emerald-700 ring-1 ring-emerald-100">
              첫 출금은 수수료가 무료입니다.
            </div>
          )}
        </div>

        <hr className="my-8 border-gray-200" />

        {/* (3) 회색 박스 톤 버전 */}
        <div className="mt-6 rounded-[12px] bg-gray-50 p-5">
          <div className="grid gap-4 sm:grid-cols-4">
            <div>
              <div className="text-sm text-gray-500">최소 출금 금액</div>
              <div className="mt-1 font-semibold text-rose-600">
                {fmtKRW(RULE.minKrw)}
              </div>
            </div>

            <div>
              <div className="text-sm text-gray-500">출금 수수료</div>
              <div className="mt-1 font-semibold text-gray-900">
                {(RULE.feeRate * 100).toFixed(0)}%
              </div>
            </div>

            <div>
              <div className="text-sm text-gray-500">일일 출금 제한</div>
              <div className="mt-1 font-semibold text-gray-900">
                {RULE.dailyLimit}회
              </div>
            </div>

            <div>
              <div className="text-sm text-gray-500">오늘 신청 가능</div>
              <div
                className={`mt-1 font-semibold ${
                  remainingToday > 0 ? "text-emerald-700" : "text-gray-900"
                }`}
              >
                {remainingToday}회
              </div>
            </div>
          </div>

          {freeFeeRemain > 0 && (
            <div className="mt-4 rounded-[10px] bg-emerald-50 px-3 py-2 text-sm text-emerald-700 ring-1 ring-emerald-100">
              첫 출금은 수수료가 무료입니다.
            </div>
          )}
        </div>
      </section>

      {/* ── 수익 현황 */}
      <section>
        <h2 className={sectionTitle}>수익 현황</h2>

        <div className="mt-4 divide-y divide-gray-200 border-t border-b">
          {PRODUCTS.map((p) => (
            <div key={p.id} className="flex items-center justify-between py-4">
              <div>
                <div className="font-semibold text-gray-900">{p.name}</div>
                <div className="text-xs text-gray-500">
                  {p.purchases}건 구매
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="font-bold text-gray-900">
                  {p.unit === "KRW"
                    ? fmtKRW(p.balance)
                    : `${fmtNum(p.balance)} ${p.unit}`}
                </span>
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs ${
                    p.canWithdraw
                      ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                      : "bg-gray-50 text-gray-500 ring-1 ring-gray-200"
                  }`}
                >
                  {p.canWithdraw ? "출금 가능" : "출금 불가"}
                </span>
                <button
                  onClick={() => setSelectedId(p.id)}
                  className="text-sm text-blue-600 hover:underline"
                >
                  선택
                </button>
              </div>
            </div>
          ))}
        </div>

        <hr className="my-8 border-gray-200" />
      </section>

      {/* ── 출금 요청 */}
      <section>
        <h2 className={sectionTitle}>출금 요청</h2>

        {/* 펀딩 선택 */}
        <div className="mt-6">
          <label className={fieldLabel}>펀딩 선택</label>
          <select
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className={`${inputBase} mt-2`}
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

        {/* 금액 입력 + 빠른버튼 */}
        <div className="mt-5">
          <label className={fieldLabel}>
            출금 금액{" "}
            {selected
              ? `(${selected.unit === "KRW" ? "원" : selected.unit})`
              : ""}
          </label>
          <div className="mt-2 flex items-center gap-2">
            <input
              value={amount}
              onChange={(e) => setAmount(e.target.value.replace(/[^\d,]/g, ""))}
              placeholder={
                selected?.unit === "KRW" ? "10만원 단위 입력" : "예: 100,000"
              }
              className={inputBase}
            />
            <span className="text-sm text-gray-500">
              {selected?.unit === "KRW" ? "원" : ""}
            </span>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            <button
              className={chip}
              onClick={() => setAmount((v) => addKRW(v, 100_000))}
            >
              +100만
            </button>
            <button
              className={chip}
              onClick={() => setAmount((v) => addKRW(v, 500_000))}
            >
              +500만
            </button>
            <button
              className={chip}
              onClick={() => setAmount((v) => addKRW(v, 1_000_000))}
            >
              +1천만
            </button>
            <button
              className={chip}
              onClick={() => setAmount((v) => addKRW(v, 10_000_000))}
            >
              +1억
            </button>
            <button
              className={chip}
              disabled={!selected}
              onClick={() =>
                setAmount(selected ? selected.balance.toString() : "")
              }
            >
              최대
            </button>
          </div>
        </div>

        {/* 계좌 입력 */}
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div>
            <label className={fieldLabel}>은행명</label>
            <input
              value={bank}
              onChange={(e) => setBank(e.target.value)}
              placeholder="예: 국민은행"
              className={`${inputBase} mt-2`}
            />
          </div>
          <div>
            <label className={fieldLabel}>계좌번호</label>
            <input
              value={account}
              onChange={(e) => setAccount(e.target.value)}
              placeholder="예: 123456-78-901234"
              className={`${inputBase} mt-2`}
            />
          </div>
          <div>
            <label className={fieldLabel}>예금주</label>
            <input
              value={holder}
              onChange={(e) => setHolder(e.target.value)}
              placeholder="예: 홍길동"
              className={`${inputBase} mt-2`}
            />
          </div>
        </div>

        {/* 버튼 */}
        <div className="mt-6 flex items-center justify-end gap-2">
          <button
            onClick={() => {
              setSelectedId("");
              setAmount("");
              setBank("");
              setAccount("");
              setHolder("");
            }}
            className="h-11 rounded-[10px] border border-gray-300 bg-white px-5 text-sm text-gray-700 hover:bg-gray-50"
          >
            취소
          </button>
          <button onClick={submit} className={primary}>
            출금하기
          </button>
        </div>
      </section>
    </main>
  );
}

/* ===== 소품 ===== */
function Row({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-[120px_1fr] items-center gap-4">
      <div className="text-sm text-gray-500">{label}</div>
      <div>{children}</div>
    </div>
  );
}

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
    <div className="rounded-xl border border-gray-200 bg-white px-3 py-2">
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

/* ===== 헬퍼: 빠른버튼(원 단위 가산) ===== */
function addKRW(prev: string, add: number) {
  const n = Number((prev || "0").replaceAll(",", ""));
  const next = Math.max(0, n + add);
  return next.toLocaleString("ko-KR");
}
