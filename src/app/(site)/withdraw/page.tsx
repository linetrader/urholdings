// src/app/withdraw/page.tsx
"use client";

import { useMemo, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { GuideItem } from "@/components/GuideItem";
import { ConfirmDialog } from "@/components/ConfirmDialog";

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
const onlyDigits = (s: string) => s.replace(/[^\d]/g, "");

/* ===== 메인 ===== */
export default function WithdrawPage() {
  const router = useRouter();

  const [selectedId, setSelectedId] = useState<string>("");
  const [amount, setAmount] = useState<string>("");
  const [bank, setBank] = useState("");
  const [account, setAccount] = useState("");
  const [holder, setHolder] = useState("");

  const [usedToday, setUsedToday] = useState(USER_STATE.usedToday);
  const [freeFeeRemain, setFreeFeeRemain] = useState(USER_STATE.freeFeeRemain);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // ── 확인 모달 상태
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmMsg, setConfirmMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false); // ⬅️ 서버 저장 중 상태

  const selected = useMemo(
    () => PRODUCTS.find((p) => p.id === selectedId) || null,
    [selectedId]
  );

  const parsedAmount = useMemo(() => {
    const n = Number(onlyDigits(amount));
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

  const overLimit = selected ? parsedAmount > selected.balance : false;

  // 입력 시 자동 콤마
  const handleAmountChange = (raw: string) => {
    const digits = onlyDigits(raw);
    if (!digits) {
      setAmount("");
      return;
    }
    const n = Number(digits);
    setAmount(n.toLocaleString("ko-KR"));
  };

  // 누적 더하기
  const setQuick = (add: number) => {
    setAmount((v) => addKRW(v, add));
  };

  // 누적 가산 + 콤마 포맷
  function addKRW(prev: string, add: number) {
    const n = Number((prev || "0").replace(/[^\d]/g, ""));
    const next = Math.max(0, n + add);
    return next.toLocaleString("ko-KR");
  }

  // 최대 버튼: 보유수익 전액 세팅
  const setMax = () => {
    if (!selected) return;
    setAmount(selected.balance.toLocaleString("ko-KR"));
  };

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

    const summary = [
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
    ].join("\n");

    // 네이티브 confirm 대신 커스텀 모달 오픈
    setConfirmMsg(summary);
    setConfirmOpen(true);
  };

  /* ===== 스타일 프리셋 (스크린샷 톤) ===== */
  const sectionTitle = "text-[22px] font-extrabold leading-none text-gray-900";
  const fieldLabel = "text-sm text-gray-500";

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
              ref={inputRef}
              value={amount}
              onChange={(e) => handleAmountChange(e.target.value)}
              placeholder={
                selected?.unit === "KRW" ? "예: 1,000,000" : "예: 100,000"
              }
              className={inputBase}
              inputMode="numeric"
            />
            <span className="text-sm text-gray-500">
              {selected?.unit === "KRW" ? "원" : ""}
            </span>
          </div>

          {/* 빠른 버튼: 10만 / 100만 / 1000만 / 1억 / 최대 */}
          <div className="mt-3 flex flex-wrap gap-2">
            <button className={chip} onClick={() => setQuick(100_000)}>
              10만
            </button>
            <button className={chip} onClick={() => setQuick(1_000_000)}>
              100만
            </button>
            <button className={chip} onClick={() => setQuick(10_000_000)}>
              1000만
            </button>
            <button className={chip} onClick={() => setQuick(100_000_000)}>
              1억
            </button>
            <button className={chip} disabled={!selected} onClick={setMax}>
              최대
            </button>
          </div>

          {/* 실시간 초과/제약 메시지 */}
          {selected && (
            <div className="mt-2 text-sm">
              {overLimit && (
                <div className="rounded-md bg-red-50 px-3 py-2 text-red-700 ring-1 ring-red-100">
                  최대 출금 가능 금액을 초과했습니다. 보유 수익:{" "}
                  {selected.unit === "KRW"
                    ? fmtKRW(selected.balance)
                    : `${fmtNum(selected.balance)} ${selected.unit}`}
                </div>
              )}
              {!overLimit &&
                selected.unit === "KRW" &&
                parsedAmount > 0 &&
                parsedAmount < RULE.minKrw && (
                  <div className="rounded-md bg-amber-50 px-3 py-2 text-amber-700 ring-1 ring-amber-100">
                    최소 출금 금액은 {fmtKRW(RULE.minKrw)} 입니다.
                  </div>
                )}
            </div>
          )}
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

        {/* 요약 박스 */}
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <GuideItem
            label="출금 금액"
            value={
              selected?.unit === "KRW"
                ? fmtKRW(parsedAmount)
                : `${fmtNum(parsedAmount)} ${selected?.unit ?? ""}`
            }
          />
          <GuideItem
            label="수수료"
            value={
              selected?.unit === "KRW"
                ? fmtKRW(fee)
                : `${fmtNum(fee)} ${selected?.unit ?? ""}`
            }
          />
          <GuideItem
            label="실수령액"
            value={
              selected?.unit === "KRW"
                ? fmtKRW(receive)
                : `${fmtNum(receive)} ${selected?.unit ?? ""}`
            }
          />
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
          <button
            onClick={submit}
            className={primary}
            disabled={
              !selected ||
              overLimit ||
              (selected?.unit === "KRW" &&
                parsedAmount > 0 &&
                parsedAmount < RULE.minKrw)
            }
          >
            출금하기
          </button>
        </div>
      </section>

      {/* 확인 모달 */}
      <ConfirmDialog
        open={confirmOpen}
        title="출금 확인"
        message={confirmMsg}
        cancelText="취소"
        confirmText={isSubmitting ? "요청 중..." : "출금하기"}
        onCancel={() => (isSubmitting ? null : setConfirmOpen(false))}
        onConfirm={async () => {
          if (isSubmitting) return;
          setIsSubmitting(true);

          try {
            // 서버로 저장 요청 (쿠키에 ticket 저장)
            const res = await fetch("/withdraw/submit", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                fund: selected!.name,
                unit: selected!.unit,
                amount: parsedAmount,
                bank,
                account,
                holder,
                fee,
                receive,
              }),
            });

            const json = await res.json().catch(() => null);
            if (!res.ok || !json?.ok) {
              alert(
                "출금 요청 저장에 실패했습니다. 잠시 후 다시 시도해주세요."
              );
              setIsSubmitting(false);
              return;
            }

            // UI 상태 업데이트(선택)
            setUsedToday((x) => x + 1);
            if (freeFeeRemain > 0) setFreeFeeRemain(0);
            setAmount("");

            setConfirmOpen(false);
            router.push("/withdraw/success");
          } catch {
            alert("네트워크 오류로 출금 요청 저장에 실패했습니다.");
            setIsSubmitting(false);
          }
        }}
      />
    </main>
  );
}
