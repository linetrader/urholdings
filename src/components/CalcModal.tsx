// src/components/CalcModal.tsx
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";

export default function CalcModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [mounted, setMounted] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMounted(true);
    let el = document.getElementById("modal-root") as HTMLDivElement | null;
    if (!el) {
      el = document.createElement("div");
      el.id = "modal-root";
      document.body.appendChild(el);
    }
    rootRef.current = el;

    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [onClose]);

  if (!open || !mounted || !rootRef.current) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/40 p-3"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="h-[min(90vh,600px)] w-[min(95vw,520px)] rounded-2xl bg-white shadow-2xl p-6">
        <Calculator onClose={onClose} />
      </div>
    </div>,
    rootRef.current
  );
}

type Product = "펀딩 I" | "펀딩 II" | "펀딩 III(오픈예정)";

const PRODUCT_RATE: Record<Product, number> = {
  "펀딩 I": 5,
  "펀딩 II": 4,
  "펀딩 III(오픈예정)": 3,
};

function Calculator({ onClose }: { onClose: () => void }) {
  const [product, setProduct] = useState<Product>("펀딩 I");
  const [principal, setPrincipal] = useState("");
  const [months, setMonths] = useState("");

  const ratePct = PRODUCT_RATE[product];

  // 개월 → 연으로 변환하여 복리 계산
  const { total, profit } = useMemo(() => {
    const p = parseFloat(principal);
    const m = parseFloat(months);
    const r = ratePct / 100;
    if (!isFinite(p) || p <= 0 || !isFinite(m) || m <= 0) {
      return { total: null as number | null, profit: null as number | null };
    }
    const years = m / 12;
    const totalAmt = p * Math.pow(1 + r, years);
    const profitAmt = totalAmt - p;
    return { total: totalAmt, profit: profitAmt };
  }, [principal, months, ratePct]);

  const nf = (n: number) => n.toLocaleString();

  return (
    <div className="flex flex-col gap-4">
      <header className="flex items-center justify-between border-b pb-2">
        <h2 className="text-lg font-semibold">수익률 계산기</h2>
        <button onClick={onClose} aria-label="닫기" className="text-xl">
          ✕
        </button>
      </header>

      <div className="grid gap-3">
        {/* 상품 선택 */}
        <label className="flex items-center gap-3 text-sm">
          <span className="w-28 shrink-0 text-gray-700">상품</span>
          <select
            value={product}
            onChange={(e) => setProduct(e.target.value as Product)}
            className="h-10 w-full rounded border border-gray-300 px-3"
          >
            <option value="펀딩 I">펀딩 I</option>
            <option value="펀딩 II">펀딩 II</option>
            <option value="펀딩 III(오픈예정)">펀딩 III(오픈예정)</option>
          </select>
        </label>

        {/* 안내/이율 */}
        <div className="flex items-center gap-2 text-xs">
          {product === "펀딩 III(오픈예정)" && (
            <span className="rounded-md bg-amber-100 px-2 py-0.5 text-amber-700">
              오픈 예정 상품입니다. 사전 계산만 가능합니다.
            </span>
          )}
          <span className="text-gray-500">
            선택한 상품의 연 이자율:{" "}
            <span className="font-medium">{ratePct}%</span>
          </span>
        </div>

        {/* 투자금액 */}
        <label className="flex items-center gap-3 text-sm">
          <span className="w-28 shrink-0 text-gray-700">투자금액(원)</span>
          <input
            type="number"
            inputMode="numeric"
            value={principal}
            onChange={(e) => setPrincipal(e.target.value)}
            placeholder="예) 10000000"
            className="h-10 w-full rounded border border-gray-300 px-3"
          />
        </label>

        {/* 투자기간(개월) */}
        <label className="flex items-center gap-3 text-sm">
          <span className="w-28 shrink-0 text-gray-700">투자기간(개월)</span>
          <input
            type="number"
            inputMode="numeric"
            step="1"
            value={months}
            onChange={(e) => setMonths(e.target.value)}
            placeholder="예) 12"
            className="h-10 w-full rounded border border-gray-300 px-3"
          />
        </label>
      </div>

      {/* 결과 즉시 표시 */}
      <div className="mt-2 rounded-lg border border-gray-200 bg-gray-50 px-4 py-3">
        {profit !== null ? (
          <>
            <div className="text-sm">
              귀하의 <span className="font-medium">수익률 금액</span>은{" "}
              <span className="font-semibold text-[#2B5FFF]">
                {nf(Math.max(0, Math.floor(profit)))} 원
              </span>{" "}
              입니다.
            </div>
            <div className="mt-1 text-xs text-gray-500">
              예상 원리금 총액: {total !== null ? nf(Math.floor(total)) : "-"}{" "}
              원
            </div>
          </>
        ) : (
          <div className="text-sm text-gray-500">
            투자금액과 투자기간(개월)을 입력하면 즉시 계산됩니다.
          </div>
        )}
      </div>
    </div>
  );
}
