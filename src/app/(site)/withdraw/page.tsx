// src/app/(site)/withdraw/page.tsx
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { GuideItem } from "@/components/GuideItem";
import ConfirmDialog from "@/components/ConfirmDialog";

type Unit = "KRW" | "DOGE" | "VAST";

type PayoutAccount = {
  id: string;
  bank: string;
  account: string;
  holder: string;
  isDefault: boolean;
};

export type ProductSummary = {
  rowId: string;
  positionId: string;
  productId: string;
  withdrawable: number;
  name: string;
  unit: Unit;
  principal: number;
  aprBps: number;
  approvalDate: string;
  interest?: number;
  total?: number;
  canWithdraw: boolean;
  purchases: number;
};

type SummaryResponse =
  | {
      ok: true;
      rule: { feeRate: number; dailyLimit: number };
      usedToday: number;
      firstFree: boolean;
      products: ProductSummary[];
      payoutAccounts: PayoutAccount[];
    }
  | {
      ok: true;
      rule: { feeRate: number; dailyLimit: number };
      usedToday: number;
      freeFeeRemain: number;
      products: ProductSummary[];
      payoutAccounts: PayoutAccount[];
    };

type SubmitOk = { ok: true; id: string; requestedAt: string };

const fmtKRW = (n: number) => "₩" + (n || 0).toLocaleString("ko-KR");
const fmtNum = (n: number) => (n || 0).toLocaleString("ko-KR");
const onlyDigits = (s: string) => s.replace(/[^\d]/g, "");
const clamp0 = (n: number) => (Number.isFinite(n) && n > 0 ? n : 0);

function isObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null;
}
function getFreeRemainFlag(s: SummaryResponse): 0 | 1 {
  if ("firstFree" in s) return s.firstFree ? 1 : 0;
  return s.freeFeeRemain > 0 ? 1 : 0;
}

/** 승인일 기준 일할 단리 폴백 */
function calcInterestFallback(
  principal: number,
  aprBps: number,
  approvalDateISO: string
) {
  const start = new Date(approvalDateISO);
  const today = new Date();
  const ms = Math.max(0, today.getTime() - start.getTime());
  const days = Math.floor(ms / 86_400_000);
  const apr = aprBps / 10_000;
  return clamp0(Math.floor(principal * apr * (days / 365)));
}

export default function WithdrawPage() {
  const router = useRouter();

  const [rule, setRule] = useState({ feeRate: 0.03, dailyLimit: 3 });
  const [usedToday, setUsedToday] = useState(0);
  const [freeFeeRemain, setFreeFeeRemain] = useState<0 | 1>(1);
  const [products, setProducts] = useState<ProductSummary[]>([]);

  const [selectedId, setSelectedId] = useState("");
  const [amount, setAmount] = useState("");
  const [bank, setBank] = useState("");
  const [account, setAccount] = useState("");
  const [holder, setHolder] = useState("");
  const [lockDefaultPayout, setLockDefaultPayout] = useState(true);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmMsg, setConfirmMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const ac = new AbortController();
    (async () => {
      try {
        const res = await fetch("/api/withdraw/summary", {
          cache: "no-store",
          signal: ac.signal,
        });
        if (!res.ok) throw new Error("bad response");
        const json: unknown = await res.json();
        if (!isObject(json) || json.ok !== true) throw new Error("bad payload");

        const s = json as SummaryResponse;
        setRule(s.rule);
        setUsedToday(s.usedToday);
        setFreeFeeRemain(getFreeRemainFlag(s));
        setProducts(s.products ?? []);

        const def = (s.payoutAccounts ?? []).find((a) => a.isDefault);
        setBank(def?.bank ?? "");
        setAccount(def?.account ?? "");
        setHolder(def?.holder ?? "");
      } catch {
        alert("데이터를 불러오지 못했습니다. 잠시 후 다시 시도하세요.");
      }
    })();
    return () => ac.abort();
  }, []);

  const computedRows = useMemo(() => {
    return products.map((p) => {
      const interest =
        typeof p.interest === "number"
          ? p.interest
          : calcInterestFallback(p.principal, p.aprBps, p.approvalDate);
      const total =
        typeof p.total === "number" ? p.total : p.principal + interest;
      const withdrawable =
        typeof p.withdrawable === "number" ? p.withdrawable : interest;
      return { ...p, interest, total, withdrawable };
    });
  }, [products]);

  const currentRow = useMemo(
    () => computedRows.find((r) => r.rowId === selectedId) ?? null,
    [computedRows, selectedId]
  );
  const parsedAmount = useMemo(() => {
    const n = Number(onlyDigits(amount));
    return Number.isFinite(n) && n > 0 ? n : 0;
  }, [amount]);

  const appliedFeeRate = freeFeeRemain > 0 ? 0 : rule.feeRate;
  const fee = useMemo(
    () =>
      !currentRow || parsedAmount <= 0
        ? 0
        : Math.floor(parsedAmount * appliedFeeRate),
    [parsedAmount, currentRow, appliedFeeRate]
  );

  const receive = parsedAmount;
  const totalDeduct = parsedAmount + fee;
  const remainingToday = Math.max(0, rule.dailyLimit - usedToday);
  const overLimit = currentRow ? totalDeduct > currentRow.withdrawable : false;

  const maxRequestable = useMemo(() => {
    if (!currentRow) return 0;
    return appliedFeeRate === 0
      ? currentRow.withdrawable
      : Math.floor(currentRow.withdrawable / (1 + appliedFeeRate));
  }, [currentRow, appliedFeeRate]);

  const handleAmountChange = (raw: string) => {
    const digits = onlyDigits(raw);
    if (!digits) return setAmount("");
    setAmount(Number(digits).toLocaleString("ko-KR"));
  };
  const setQuick = (add: number) =>
    setAmount((v) => {
      const n = Number((v || "0").replace(/[^\d]/g, ""));
      const next = Math.max(0, n + add);
      return next.toLocaleString("ko-KR");
    });
  const setMax = () => setAmount(maxRequestable.toLocaleString("ko-KR"));

  const validate = () => {
    if (!currentRow) return { ok: false as const, msg: "펀딩을 선택해주세요." };
    if (!currentRow.canWithdraw)
      return { ok: false as const, msg: "현재 출금 불가한 상품입니다." };
    if (parsedAmount <= 0)
      return { ok: false as const, msg: "출금 금액을 입력하세요." };
    if (totalDeduct > currentRow.withdrawable)
      return {
        ok: false as const,
        msg: `최대 요청 가능액은 ${fmtKRW(maxRequestable)} 입니다.`,
      };
    if (remainingToday <= 0)
      return { ok: false as const, msg: "오늘 출금 횟수를 모두 사용했습니다." };
    if (!bank.trim())
      return { ok: false as const, msg: "은행명을 입력하세요." };
    if (!account.trim())
      return { ok: false as const, msg: "계좌번호를 입력하세요." };
    if (!holder.trim())
      return { ok: false as const, msg: "예금주를 입력하세요." };
    return { ok: true as const, msg: "" };
  };

  const submit = () => {
    const v = validate();
    if (!v.ok) return alert(v.msg);
    const summary = [
      `펀딩: ${currentRow!.name}`,
      `출금 금액: ${fmtKRW(parsedAmount)}`,
      `수수료: ${fmtKRW(fee)}`,
      `실수령액: ${fmtKRW(receive)}`,
      `은행: ${bank} / 계좌: ${account} / 예금주: ${holder}`,
    ].join("\n");
    setConfirmMsg(summary);
    setConfirmOpen(true);
  };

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
      <section>
        <h2 className={sectionTitle}>출금 안내</h2>
        <div className="rounded-2xl border border-gray-200 bg-white mt-4 p-5">
          <div className="grid gap-3 sm:grid-cols-4">
            <GuideItem label="최소 출금 금액" value="제한 없음" />
            <GuideItem
              label="출금 수수료"
              value={`${(rule.feeRate * 100).toFixed(1)}%`}
            />
            <GuideItem label="일일 출금 제한" value={`${rule.dailyLimit}회`} />
            <GuideItem
              label="오늘 신청 가능"
              value={`${Math.max(0, rule.dailyLimit - usedToday)}회`}
              highlight={rule.dailyLimit - usedToday > 0}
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

      <section>
        <h2 className={sectionTitle}>수익 현황</h2>
        <div className="mt-4 divide-y divide-gray-200 border-t border-b">
          {computedRows.map((r) => (
            <div
              key={r.rowId}
              className="flex items-center justify-between py-4"
            >
              <div>
                <div className="font-semibold text-gray-900">{r.name}</div>
                <div className="text-xs text-gray-500">
                  {r.purchases}건 구매 · 가입일{" "}
                  {new Date(r.approvalDate).toLocaleDateString("ko-KR")}
                </div>
              </div>
              <div className="flex flex-col items-end gap-1 text-sm">
                <div className="flex items-center gap-3">
                  <span className="text-gray-500">원금</span>
                  <span className="font-semibold text-gray-900">
                    {r.unit === "KRW"
                      ? fmtKRW(r.principal)
                      : `${fmtNum(r.principal)} ${r.unit}`}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-gray-500">수익금</span>
                  <span className="font-semibold text-gray-900">
                    {r.unit === "KRW"
                      ? fmtKRW(r.interest)
                      : `${fmtNum(r.interest)} ${r.unit}`}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-gray-500">총액</span>
                  <span className="font-bold text-gray-900">
                    {r.unit === "KRW"
                      ? fmtKRW(r.total)
                      : `${fmtNum(r.total)} ${r.unit}`}
                  </span>
                </div>
                <div className="mt-1 flex items-center gap-2">
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs ${
                      r.canWithdraw
                        ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                        : "bg-gray-50 text-gray-500 ring-1 ring-gray-200"
                    }`}
                  >
                    {r.canWithdraw ? "출금 가능" : "출금 불가"}
                  </span>
                  <button
                    onClick={() => {
                      setSelectedId(r.rowId);
                      setAmount("");
                      inputRef.current?.focus();
                    }}
                    className="text-sm text-blue-600 hover:underline"
                  >
                    선택
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <hr className="my-8 border-gray-200" />
      </section>

      <section>
        <h2 className={sectionTitle}>수익 계좌</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div>
            <label className={fieldLabel}>은행명</label>
            <input
              value={bank}
              onChange={(e) => setBank(e.target.value)}
              disabled={lockDefaultPayout}
              placeholder="예: 국민은행"
              className={`${inputBase} mt-2`}
            />
          </div>
          <div>
            <label className={fieldLabel}>계좌번호</label>
            <input
              value={account}
              onChange={(e) => setAccount(e.target.value)}
              disabled={lockDefaultPayout}
              placeholder="예: 123456-78-901234"
              className={`${inputBase} mt-2`}
            />
          </div>
          <div>
            <label className={fieldLabel}>예금주</label>
            <input
              value={holder}
              onChange={(e) => setHolder(e.target.value)}
              disabled={lockDefaultPayout}
              placeholder="예: 홍길동"
              className={`${inputBase} mt-2`}
            />
          </div>
        </div>
        <div className="mt-3 flex items-center gap-2">
          <input
            id="lockPayout"
            type="checkbox"
            checked={lockDefaultPayout}
            onChange={(e) => setLockDefaultPayout(e.target.checked)}
            className="h-4 w-4"
          />
          <label htmlFor="lockPayout" className="text-sm text-gray-700">
            기본 수익계좌 사용
          </label>
        </div>
        <hr className="my-8 border-gray-200" />
      </section>

      <section>
        <h2 className={sectionTitle}>출금 요청</h2>

        <div className="mt-6">
          <label className={fieldLabel}>펀딩 선택</label>
          <select
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className={`${inputBase} mt-2`}
          >
            <option value="">펀딩을 선택하세요…</option>
            {computedRows.map((r) => (
              <option key={r.rowId} value={r.rowId}>
                {r.name} · 출금 가능(이자){" "}
                {r.unit === "KRW"
                  ? fmtKRW(r.withdrawable)
                  : `${fmtNum(r.withdrawable)} ${r.unit}`}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-5">
          <label className={fieldLabel}>
            출금 금액{" "}
            {currentRow
              ? `(${currentRow.unit === "KRW" ? "원" : currentRow.unit})`
              : ""}
          </label>
          <div className="mt-2 flex items-center gap-2">
            <input
              ref={inputRef}
              value={amount}
              onChange={(e) => handleAmountChange(e.target.value)}
              placeholder={
                currentRow?.unit === "KRW" ? "예: 1,000,000" : "예: 100,000"
              }
              className={inputBase}
              inputMode="numeric"
            />
            <span className="text-sm text-gray-500">
              {currentRow?.unit === "KRW" ? "원" : ""}
            </span>
          </div>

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
            <button className={chip} disabled={!currentRow} onClick={setMax}>
              최대
            </button>
          </div>

          {currentRow && (
            <div className="mt-2 text-sm">
              {overLimit && (
                <div className="rounded-md bg-red-50 px-3 py-2 text-red-700 ring-1 ring-red-100">
                  출금 가능 한도를 초과했습니다. 최대 요청 가능:
                  {currentRow.unit === "KRW"
                    ? ` ${fmtKRW(maxRequestable)}`
                    : ` ${fmtNum(maxRequestable)} ${currentRow.unit}`}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <GuideItem
            label="출금 금액"
            value={
              currentRow
                ? currentRow.unit === "KRW"
                  ? fmtKRW(parsedAmount)
                  : `${fmtNum(parsedAmount)} ${currentRow.unit}`
                : "—"
            }
          />
          <GuideItem
            label="수수료"
            value={
              currentRow
                ? currentRow.unit === "KRW"
                  ? fmtKRW(fee)
                  : `${fmtNum(fee)} ${currentRow.unit}`
                : "—"
            }
          />
          <GuideItem
            label="실수령액"
            value={
              currentRow
                ? currentRow.unit === "KRW"
                  ? fmtKRW(receive)
                  : `${fmtNum(receive)} ${currentRow.unit}`
                : "—"
            }
          />
        </div>

        <div className="mt-6 flex items-center justify-end gap-2">
          <button
            onClick={() => {
              setSelectedId("");
              setAmount("");
            }}
            className="h-11 rounded-[10px] border border-gray-300 bg-white px-5 text-sm text-gray-700 hover:bg-gray-50"
          >
            초기화
          </button>
          <button
            onClick={submit}
            className={primary}
            disabled={!currentRow || overLimit}
          >
            출금요청
          </button>
        </div>
      </section>

      <ConfirmDialog
        open={confirmOpen}
        title="출금 확인"
        message={confirmMsg}
        cancelText="취소"
        confirmText={isSubmitting ? "요청 중..." : "출금하기"}
        onCancel={() => (isSubmitting ? null : setConfirmOpen(false))}
        onConfirm={async () => {
          if (isSubmitting || !currentRow) return;
          setIsSubmitting(true);
          try {
            const res = await fetch("/api/withdraw/submit", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                positionId: currentRow.positionId,
                productId: currentRow.productId,
                amount: parsedAmount,
                bank,
                account,
                holder,
              }),
            });
            const json: unknown = await res.json().catch(() => ({}));
            if (!res.ok || !isObject(json) || json.ok !== true) {
              alert(
                "출금 요청 저장에 실패했습니다. 잠시 후 다시 시도해주세요."
              );
              return;
            }
            setUsedToday((x) => x + 1);
            if (freeFeeRemain > 0) setFreeFeeRemain(0);
            setAmount("");
            setConfirmOpen(false);
            router.push("/withdraw/success");
          } catch {
            alert("네트워크 오류로 출금 요청 저장에 실패했습니다.");
          } finally {
            setIsSubmitting(false);
          }
        }}
      />
    </main>
  );
}
