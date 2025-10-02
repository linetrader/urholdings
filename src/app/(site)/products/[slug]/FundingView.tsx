// app/products/[slug]/FundingView.tsx
"use client";

import { useMemo, useState } from "react";
import Image, { type StaticImageData } from "next/image";

export type FundingProduct = {
  slug: string; // ← 추가
  id?: string; // ← 하위호환
  title: string;
  cover: string | StaticImageData;
  status: string;
  description: string;
  raised: number;
  goal: number;
  detailImage?: string | StaticImageData;
  detailDescription?: string;
  highlight?: string;
  longDescription?: string;
  minInvestment?: number;
};

type Props = {
  product: FundingProduct;
  // 부모(서버 컴포넌트: [id]/page.tsx)에서 내려주는 서버액션
  onStart?: (formData: FormData) => Promise<void>;
};

export default function FundingView({ product: f, onStart }: Props) {
  const [investAmount, setInvestAmount] = useState<number | "">("");

  const min = f.minInvestment ?? 1_000_000;
  const progressPercent = useMemo(() => {
    if (!f.goal) return "0.0";
    return ((f.raised / f.goal) * 100).toFixed(1);
  }, [f.raised, f.goal]);

  const investInvalid = typeof investAmount !== "number" || investAmount < min;

  const handleSubmit: React.FormEventHandler<HTMLFormElement> = (e) => {
    if (investInvalid || !onStart) {
      e.preventDefault();
      if (!onStart) {
        alert("잠시만요. 서버 연결을 확인해 주세요.");
      } else {
        alert(`투자금액은 최소 ${min.toLocaleString()}원 이상이어야 합니다.`);
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1 p-8 max-w-7xl mx-auto w-full">
        <div className="bg-white rounded-2xl shadow p-6 flex flex-col md:flex-row gap-6 mb-8">
          {/* 커버 이미지 */}
          <div className="relative md:flex-[5] w-full aspect-[16/9] rounded-xl overflow-hidden mx-auto">
            <Image
              src={f.cover}
              alt={f.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 800px"
              priority
            />
          </div>

          {/* 정보 영역 */}
          <div className="flex-[3] flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-2">
                <h2 className="text-xl font-bold">{f.title}</h2>
                <span className="bg-green-500 text-white text-sm px-3 py-1 rounded-full">
                  {f.status}
                </span>
              </div>

              <p className="text-gray-700 mb-4">{f.description}</p>

              {/* 진행률 */}
              <div className="mb-4">
                <p className="text-sm text-gray-500 mb-1">Funding Progress</p>
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-blue-600 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <div className="flex justify-between text-sm text-gray-500 mt-1">
                  <span>₩{f.raised.toLocaleString()} raised</span>
                  <span>₩{f.goal.toLocaleString()} goal</span>
                </div>
              </div>

              {/* 투자 입력 + 서버액션 POST (주소에 금액 안 남음) */}
              <form
                action={onStart} // 함수 액션이면 method/encType 넣지 않음
                onSubmit={handleSubmit}
                className="mb-4 flex flex-col"
              >
                <input
                  name="amount" // ← 서버액션에서 formData.get("amount")로 읽음
                  type="number"
                  inputMode="numeric"
                  min={min}
                  required
                  placeholder={`투자할 금액을 입력하세요 (최소 ${min.toLocaleString()}원)`}
                  value={investAmount === "" ? "" : investAmount}
                  onChange={(e) => {
                    const v = e.target.value;
                    setInvestAmount(v === "" ? "" : Number(v));
                  }}
                  className="w-full border border-gray-300 rounded-xl p-3 mb-2"
                />

                <p className="text-sm text-gray-600 mb-2">
                  총 투자금액:{" "}
                  {investAmount === "" ? 0 : investAmount.toLocaleString()} 원
                </p>

                {/* product hidden은 불필요 – 서버에서 params.id로 식별 가능 */}
                <button
                  type="submit"
                  disabled={investInvalid || !onStart}
                  className={`w-full py-3 rounded-xl font-bold transition ${
                    investInvalid || !onStart
                      ? "bg-gray-400 cursor-not-allowed text-white"
                      : "bg-blue-600 hover:bg-blue-700 text-white"
                  }`}
                >
                  투자하기
                </button>

                <p className="text-xs text-gray-500 mt-2">
                  최소 투자금액: {min.toLocaleString()}원
                </p>
              </form>
            </div>
          </div>
        </div>

        {/* 상세내용 */}
        <div className="bg-gray-50 rounded-2xl shadow-md p-6">
          <h3 className="text-xl font-bold mb-2">About This Project</h3>
          {f.detailDescription && (
            <p className="mb-2 text-gray-700">{f.detailDescription}</p>
          )}
          {f.highlight && <p className="text-blue-600 mb-2">{f.highlight}</p>}
          {f.longDescription && (
            <p className="text-gray-700">{f.longDescription}</p>
          )}
        </div>
      </main>
    </div>
  );
}
