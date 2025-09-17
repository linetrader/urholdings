"use client";

import { useState, useRef, useEffect } from "react";

declare global {
  interface Window {
    daum?: {
      Postcode: new (options: {
        oncomplete: (data: {
          address: string;
          addressType: string;
          bname: string;
          buildingName: string;
        }) => void;
      }) => { open: () => void }; // ✅ 반환 객체에 open() 있음
    };
  }
}

export {};

export default function PaymentClient({
  amount,
  product,
}: {
  amount: number;
  product: string;
}) {
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [agree, setAgree] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // ✅ 카카오 주소 검색 스크립트 로드
  useEffect(() => {
    const script = document.createElement("script");
    script.src =
      "//t1.daumcdn.net/mapjsapi/bundle/postcode/prod/postcode.v2.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  // 한국 시간
  const today = new Date();
  const koreaOffset = 9 * 60;
  const utc = today.getTime() + today.getTimezoneOffset() * 60000;
  const koreaTime = new Date(utc + koreaOffset * 60000);
  const formattedDate = `${koreaTime.getFullYear()}년 ${(
    koreaTime.getMonth() + 1
  )
    .toString()
    .padStart(2, "0")}월 ${koreaTime.getDate().toString().padStart(2, "0")}일`;

  // 서명 캔버스 로직
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;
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
      ctx.beginPath();
      ctx.moveTo(pos.x, pos.y);
    };

    const draw = (e: MouseEvent | TouchEvent) => {
      if (!drawing) return;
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

  const formatName = (value: string) => {
    // 한글(가-힣) + 영문(a-zA-Z)만 허용
    return value.replace(/[^a-zA-Z가-힣]/g, "");
  };

  // 생년월일 포맷 (YYYY-MM-DD)
  const formatDob = (value: string) => {
    const numbers = value.replace(/\D/g, ""); // 숫자만 추출
    if (numbers.length <= 4) return numbers; // YYYY
    if (numbers.length <= 6) return numbers.replace(/(\d{4})(\d{2})/, "$1-$2"); // YYYY-MM
    return numbers.replace(/(\d{4})(\d{2})(\d{2})/, "$1-$2-$3"); // YYYY-MM-DD
  };

  // 이메일 검증
  const isValidEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  // 전화번호 포맷
  const formatPhone = (value: string) => {
    const numbers = value.replace(/\D/g, "");
    if (numbers.length < 4) return numbers;
    if (numbers.length < 7) return numbers.replace(/(\d{3})(\d+)/, "$1-$2");
    return numbers.replace(/(\d{3})(\d{4})(\d{4})/, "$1-$2-$3");
  };

  const searchAddress = () => {
    if (window.daum && window.daum.Postcode) {
      new window.daum.Postcode({
        oncomplete: (data) => {
          let fullAddr = data.address;
          if (data.addressType === "R") {
            if (data.bname) fullAddr += " " + data.bname;
            if (data.buildingName) fullAddr += " " + data.buildingName;
          }
          setAddress(fullAddr);
        },
      }).open();
    } else {
      alert("주소 검색 모듈이 로드되지 않았습니다.");
    }
  };

  const handleSubmit = () => {
    // 필수 입력값 체크
    if (!name.trim()) return alert("성명을 입력해주세요.");
    if (!dob.trim()) return alert("생년월일을 선택해주세요.");
    if (!email.trim() || !isValidEmail(email))
      return alert("유효한 이메일을 입력해주세요.");
    if (!phone.trim() || phone.replace(/\D/g, "").length !== 11)
      return alert("유효한 전화번호를 입력해주세요.");
    if (!address.trim()) return alert("주소를 입력해주세요.");
    if (!agree) return alert("약관에 동의해야 합니다.");

    // 서명 체크
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const empty = ctx
      .getImageData(0, 0, canvas.width, canvas.height)
      .data.every((v) => v === 0);
    if (empty) return alert("서명을 해주세요.");

    // POST form 생성
    const form = document.createElement("form");
    form.method = "POST";
    form.action = "/products/f1/complete/submit";

    const fields = { amount, product, name, dob, email, phone, address };
    Object.entries(fields).forEach(([key, val]) => {
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = key;
      input.value = val.toString();
      form.appendChild(input);
    });

    document.body.appendChild(form);
    form.submit();
  };
  return (
    <div className="min-h-screen p-6 flex justify-center">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-2xl p-6 flex flex-col space-y-6">
        <h1 className="text-2xl font-bold text-center">투자조합 계약서</h1>
        <h3 className="text-gray-500 text-center">
          투자 정보를 확인하고 아래 계약서 정보를 완료해주세요.
        </h3>

        {/* 상품 정보 */}
        <div className="bg-white border-b border-gray-300 p-4 space-y-2">
          <h2 className="font-semibold text-gray-800 text-xl">상품정보</h2>
          <div className="flex justify-between">
            <span>수익률(세전)</span>
            <span className="text-red-500 font-bold">약 4~5%</span>
          </div>
          <div className="flex justify-between">
            <span>가입 기간</span>
            <span className="text-red-500 font-bold">1년</span>
          </div>
          <div className="flex justify-between">
            <span>최소 가입 금액</span>
            <span className="text-red-500 font-bold">100만원</span>
          </div>
          <div className="flex justify-between">
            <span>최대 가입 금액</span>
            <span className="text-red-500 font-bold">한도 없음</span>
          </div>
        </div>

        {/* 투자 요약 */}
        <div className="bg-white border-b border-gray-300 p-4 space-y-2">
          <h2 className="font-semibold text-gray-800 text-xl">투자정보</h2>
          <div className="flex justify-between">
            <span>투자 상품</span>
            <span>{product}</span>
          </div>
          <div className="flex justify-between">
            <span>투자일</span>
            <span>{formattedDate}</span>
          </div>
        </div>

        {/* 투자 금액 */}
        <div className="bg-white border-b border-gray-300 p-4 space-y-2">
          <h2 className="font-semibold text-gray-800 text-xl">투자금액</h2>
          <p className="text-gray-500">최소 100만원 - 최대 한도 없음</p>
          <p className="text-xl font-bold text-blue-600">
            {amount > 0 ? amount.toLocaleString() : ""} 원
          </p>
        </div>

        {/* 계약서 전문 */}
        <div className="h-64 overflow-y-auto border border-gray-300 rounded-xl p-4 bg-gray-50 text-gray-700 whitespace-pre-line">
          {`
본 계약은 투자자(이하 "조합원")와 김명한(이하 "업무집행자")이 상호 신뢰와 협력을 바탕으로 「벤처투자 촉진에 관한 법률」 제19조 및 관련 법령에 의거하여 49인 이하의 사적 투자조합(이하 "조합")을 설립하고, 공동 출자에 따른 투자활동 및 권리·의무의 사항을 규정함을 목적으로 다음과 같이 체결한다.



제1조 (목적)
본 계약은 조합원과 업무집행자 간의 권리와 의무를 명확히 하고, 투자조합 활동을 규정함을 목적으로 한다.

제2조 (투자금)
조합원은 최소 100만원 이상을 투자하며, 최대 한도는 없다.

제3조 (수익배분)
수익은 연 약 4~5%를 기준으로 조합원에게 배분한다.

제4조 (계약의 유효성)
본 계약은 조합원과 업무집행자가 서명함으로써 효력을 발생한다.

제5조 (기타)
기타 필요한 사항은 상호 합의 하에 정하며, 법령에 따른 권리와 의무를 따른다.

위 계약 내용을 충분히 이해하고 동의하며 서명한다.

계약 체결일: ${formattedDate}
업무집행자(대표): 김명한
조합원: (성명)
  `}
        </div>

        {/* 입력폼 */}
        <div className="space-y-4">
          <input
            type="text"
            placeholder="성명을 입력하세요"
            value={name}
            onChange={(e) => setName(formatName(e.target.value))}
            className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="text"
            placeholder="생년월일 (YYYY-MM-DD)"
            value={dob}
            onChange={(e) => setDob(formatDob(e.target.value))}
            maxLength={10}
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
            onChange={(e) => setPhone(formatPhone(e.target.value))}
            className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <div className="flex">
            <input
              type="text"
              placeholder="주소를 입력하세요"
              value={address}
              readOnly
              className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button
              type="button"
              onClick={searchAddress}
              className="ml-2 px-3 py-1 bg-blue-600 text-white rounded-xl hover:bg-blue-700 whitespace-nowrap"
            >
              주소검색
            </button>
          </div>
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
        <div className="flex flex-col space-y-1">
          <div className="flex justify-between items-center mb-1">
            <label className="font-medium">전자서명</label>
            <button
              type="button"
              onClick={clearSignature}
              className="px-3 py-1 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
            >
              지우기
            </button>
          </div>
          <canvas
            ref={canvasRef}
            width={800}
            height={160}
            className="border border-gray-300 rounded-xl w-full h-40 bg-white"
          />
        </div>

        {/* 제출 버튼 */}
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
