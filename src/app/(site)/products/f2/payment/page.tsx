"use client";

import { useState, useRef, useEffect } from "react";

export default function InvestmentContractPage() {
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [agree, setAgree] = useState(false);

  // 상단에 추가
  const today = new Date();
  const koreaOffset = 9 * 60; // 한국 UTC+9
  const utc = today.getTime() + today.getTimezoneOffset() * 60000;
  const koreaTime = new Date(utc + koreaOffset * 60000);
  const formattedDate = `${koreaTime.getFullYear()}년 ${(
    koreaTime.getMonth() + 1
  )
    .toString()
    .padStart(2, "0")}월 ${koreaTime.getDate().toString().padStart(2, "0")}일`;

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d") as CanvasRenderingContext2D | null;
    let drawing = false;

    const getPos = (e: MouseEvent | TouchEvent) => {
      const rect = canvas.getBoundingClientRect();
      if ("touches" in e && e.touches.length > 0) {
        return {
          x: e.touches[0].clientX - rect.left,
          y: e.touches[0].clientY - rect.top,
        };
      } else if ("clientX" in e) {
        return { x: e.clientX - rect.left, y: e.clientY - rect.top };
      }
      return { x: 0, y: 0 };
    };

    const start = (e: MouseEvent | TouchEvent) => {
      drawing = true;
      const pos = getPos(e);
      ctx?.beginPath();
      ctx?.moveTo(pos.x, pos.y);
    };

    const draw = (e: MouseEvent | TouchEvent) => {
      if (!drawing || !ctx) return;
      const pos = getPos(e);
      ctx.lineTo(pos.x, pos.y);
      ctx.strokeStyle = "#000";
      ctx.lineWidth = 2;
      ctx.stroke();
    };

    const end = () => {
      drawing = false;
    };

    canvas.addEventListener("mousedown", start);
    canvas.addEventListener("mousemove", draw);
    canvas.addEventListener("mouseup", end);
    canvas.addEventListener("mouseout", end);
    canvas.addEventListener("touchstart", start);
    canvas.addEventListener("touchmove", draw);
    canvas.addEventListener("touchend", end);

    return () => {
      canvas.removeEventListener("mousedown", start);
      canvas.removeEventListener("mousemove", draw);
      canvas.removeEventListener("mouseup", end);
      canvas.removeEventListener("mouseout", end);
      canvas.removeEventListener("touchstart", start);
      canvas.removeEventListener("touchmove", draw);
      canvas.removeEventListener("touchend", end);
    };
  }, []);

  const clearSignature = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  const handleSubmit = () => {
    if (!agree) return alert("약관에 동의해야 합니다.");
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const empty = ctx
      .getImageData(0, 0, canvas.width, canvas.height)
      .data.every((v) => v === 0);
    if (empty) return alert("서명을 해주세요.");
    alert("투자조합 계약 체결 완료!");
  };

  return (
    <div className="min-h-screen p-6 flex justify-center">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-lg p-6 flex flex-col space-y-6">
        {/* 메인 타이틀 */}
        <h1 className="text-2xl font-bold text-blue-600 text-center">
          투자조합 계약서
        </h1>
        <p className="text-center text-gray-700">
          투자 정보를 확인하고 아래 계약서 정보를 완료해주세요.
        </p>

        {/* 투자 요약 */}
        <div className="bg-gray-50 border border-gray-300 rounded-xl p-4 space-y-2">
          <h2 className="font-semibold text-gray-800">투자 요약</h2>
          <p>투자 상품: 펀딩 II</p>
          <p>수량: 1 단위</p>
          <p>총 투자금액: ₩203,233,132,123</p>
          <p>투자일: 계약 체결일: {formattedDate}</p>
        </div>

        {/* 계약서 전문 */}
        <div className="h-64 overflow-y-auto border border-gray-300 rounded-xl p-4 bg-gray-50 text-gray-700 whitespace-pre-line">
          {`본 계약은 투자자(이하 "조합원")와 김명한(이하 "업무집행자")이 상호 신뢰와 협력을 바탕으로 「벤처투자 촉진에 관한 법률」 제19조 및 관련 법령에 의거하여 49인 이하의 사적 투자조합(이하 "조합")을 설립하고, 공동 출자에 따른 투자활동 및 권리·의무의 사항을 규정함을 목적으로 다음과 같이 체결한다.

제1조 (조합의 명칭 및 목적)
① 본 조합은 "MH그룹인 투자조합"(이하 "조합")이라 칭한다.
② 조합은 조합원이 공동으로 출자한 자금을 바탕으로 벤처기업, 실물자산 등 성장 잠재력이 있는 사업에 투자하여 그 성과에 따른 이익을 조합원에게 배분함을 목적으로 한다.

제2조 (조합원의 자격 및 출자)
① 조합원은 49인을 초과하지 아니한다.
② 조합원은 본 계약에 명시된 출자금액을 업무집행자가 지정하는 계좌에 납입하며, 출자금액과 지분율은 별도의 서면 합의서에 따른다.
③ 출자금의 납입은 완전하고 무조건적이며, 출자금 미납 시 조합원 자격을 상실할 수 있다.

제3조 (업무집행자 및 대표)
① 업무집행자는 김명한으로 한다.
② 업무집행자는 조합의 업무를 선량한 관리자 의무의 범위 내에서 성실히 수행하며, 조합의 자산 운용, 투자, 회계관리 및 조합원에 대한 보고 업무를 담당한다.
③ 업무집행자는 고의 또는 중대한 과실이 없는 한 조합의 투자 결과로 인한 손실에 대해 법적 책임을 지지 아니한다.

제6조 (조합의 존속기간 및 해산)
① 조합의 존속기간은 본 계약 체결일로부터 2년으로 한다.

계약 체결일: ${formattedDate}
업무집행자(대표): 김명한
조합원: (성명)`}
        </div>

        {/* 입력폼 */}
        <div className="space-y-4">
          <input
            type="text"
            placeholder="성명을 입력하세요"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="text"
            placeholder="생년월일 예: 19900101"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="email"
            placeholder="이메일을 입력하세요"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="tel"
            placeholder="전화번호를 입력하세요"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="text"
            placeholder="주소를 입력하세요"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* 약관 동의 */}
        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
            className="w-5 h-5 text-blue-600"
          />
          <label className="text-gray-700">
            투자조합 계약 약관에 동의합니다
          </label>
        </div>

        {/* 서명 */}
        <div>
          <label className="block mb-1 font-medium">전자서명</label>
          <canvas
            ref={canvasRef}
            className="border border-gray-300 rounded-xl w-full h-40 bg-white"
          />
          <button
            type="button"
            onClick={clearSignature}
            className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
          >
            지우기
          </button>
        </div>

        <button
          onClick={handleSubmit}
          className="w-full py-3 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition"
        >
          투자조합 계약 체결
        </button>
      </div>
    </div>
  );
}
