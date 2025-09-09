"use client";

import { useState } from "react";
import Image from "next/image";
import coverDoge from "@/images/cover-doge.jpg";

const fundingData = {
  title: "펀딩 I",
  cover: coverDoge,
  status: "모집중",
  description:
    "태양광 기반 데이터센터는 전기를 무상 공급 없이 안정적 수익을 제공합니다.",
  raised: 1020000000,
  goal: 3000000000,
  detailImage: coverDoge,
  detailDescription:
    "태양광 기반 데이터센터는 전기를 무상 공급 없이 안정적 수익을 제공합니다. 친환경적이고 장기적인 차익 가능성이 높습니다.",
  highlight:
    "데이터센터 운영자는 커다란 계산 처리 비용이 적어 초기 투자 이후 운영 비용이 줄어듭니다.",
  longDescription:
    "이 혁신적인 프로젝트는 지속 가능한 에너지 솔루션과 최첨단 데이터센터 기술을 결합하여 장기적이고 안정적인 수익을 제공합니다.",
};

export default function F1Page() {
  const [investAmount, setInvestAmount] = useState(0);
  const f = fundingData;
  const progressPercent = ((f.raised / f.goal) * 100).toFixed(1);

  const handleInvest = () => {
    if (investAmount < 1000000) {
      alert("투자금액은 최소 1,000,000원 이상이어야 합니다.");
      return;
    }

    const form = document.createElement("form");
    form.method = "POST";
    form.action = "/products/f1/payment/submit";

    const amountInput = document.createElement("input");
    amountInput.type = "hidden";
    amountInput.name = "amount";
    amountInput.value = investAmount.toString();
    form.appendChild(amountInput);

    const productInput = document.createElement("input");
    productInput.type = "hidden";
    productInput.name = "product";
    productInput.value = f.title;
    form.appendChild(productInput);

    document.body.appendChild(form);
    form.submit();
  };

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1 p-8 max-w-7xl mx-auto w-full">
        <div className="bg-white rounded-2xl shadow p-6 flex flex-col md:flex-row gap-6 mb-8">
          {/* 이미지 */}
          <div className="relative md:flex-[5] w-full aspect-[16/9] rounded-xl overflow-hidden mx-auto">
            <Image
              src={f.cover}
              alt={f.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 800px"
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

              {/* 투자 입력 */}
              <div className="mb-4 flex flex-col">
                <input
                  type="number"
                  placeholder="투자할 금액을 입력하세요 (예: 1000000)"
                  value={investAmount === 0 ? "" : investAmount}
                  onChange={(e) => setInvestAmount(Number(e.target.value))}
                  className="w-full border border-gray-300 rounded-xl p-3 mb-2"
                />
                <p>총 투자금액: {investAmount.toLocaleString()} 원</p>

                <button
                  onClick={handleInvest}
                  disabled={investAmount < 1000000}
                  className={`w-full py-3 rounded-xl font-bold transition ${
                    investAmount < 1000000
                      ? "bg-gray-400 cursor-not-allowed text-white"
                      : "bg-blue-600 hover:bg-blue-700 text-white"
                  }`}
                >
                  투자하기
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 상세내용 */}
        <div className="bg-gray-50 rounded-2xl shadow-md p-6">
          <h3 className="text-xl font-bold mb-2">About This Project</h3>
          <p className="mb-2 text-gray-700">{f.detailDescription}</p>
          <p className="text-blue-600 mb-2">{f.highlight}</p>
          <p className="text-gray-700">{f.longDescription}</p>
        </div>
      </main>
    </div>
  );
}
