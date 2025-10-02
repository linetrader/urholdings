// src/app/(site)/products/[slug]/payment/PaymentClient.tsx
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
          zonecode: string;
        }) => void;
      }) => { open: () => void };
    };
  }
}

type PrefillResp = {
  ok: boolean;
  user?: {
    name?: string;
    email?: string;
    phone?: string;
    dob?: string | null;
    address?: string | null;
    addressDetail?: string | null;
    postcode?: string | null;
  };
};

export default function PaymentClient({
  amount,
  product, // 화면 표시용 이름
  productSlug, // 서버 식별용 slug ← 추가
  postUrl,
  aid,
}: {
  amount: number;
  product: string;
  productSlug: string; // ← 추가
  postUrl: string;
  aid?: string | null;
}) {
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [addressDetail, setAddressDetail] = useState("");
  const [postcode, setPostcode] = useState("");
  const [agree, setAgree] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // 프리필 로드
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const r = await fetch("/api/mypage/myprofile", {
          cache: "no-store",
          credentials: "include",
        });
        if (!alive || !r.ok) return;
        const j: PrefillResp = await r.json();
        if (j.ok && j.user) {
          setName(j.user.name || "");
          setDob((j.user.dob || "") as string);
          setEmail(j.user.email || "");
          setPhone(formatPhone(j.user.phone || ""));
          setAddress(j.user.address || "");
          setAddressDetail(j.user.addressDetail || "");
          setPostcode(j.user.postcode || "");
        }
      } catch {}
    })();
    return () => {
      alive = false;
    };
  }, []);

  // 다음 주소 스크립트
  useEffect(() => {
    const script = document.createElement("script");
    script.src =
      "//t1.daumcdn.net/mapjsapi/bundle/postcode/prod/postcode.v2.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  // 서명 패드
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
        return {
          x: (e as MouseEvent).clientX - rect.left,
          y: (e as MouseEvent).clientY - rect.top,
        };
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

  const today = new Date();
  const utc = today.getTime() + today.getTimezoneOffset() * 60000;
  const koreaTime = new Date(utc + 9 * 60 * 60000);
  const formattedDate = `${koreaTime.getFullYear()}년 ${String(
    koreaTime.getMonth() + 1
  ).padStart(2, "0")}월 ${String(koreaTime.getDate()).padStart(2, "0")}일`;

  const clearSignature = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  const formatName = (v: string) => v.replace(/[^a-zA-Z가-힣]/g, "");
  const formatDob = (v: string) => {
    const numbers = v.replace(/\D/g, "");
    if (numbers.length <= 4) return numbers;
    if (numbers.length <= 6) return numbers.replace(/(\d{4})(\d{2})/, "$1-$2");
    return numbers.replace(/(\d{4})(\d{2})(\d{2})/, "$1-$2-$3");
  };
  const isValidEmail = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
  const formatPhone = (v: string) => {
    const n = v.replace(/\D/g, "");
    if (n.length < 4) return n;
    if (n.length < 7) return n.replace(/(\d{3})(\d+)/, "$1-$2");
    return n.replace(/(\d{3})(\d{4})(\d{4})/, "$1-$2-$3");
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
          setPostcode(data.zonecode || "");
        },
      }).open();
    } else {
      alert("주소 검색 모듈이 로드되지 않았습니다.");
    }
  };

  const handleSubmit = () => {
    if (!name.trim()) return alert("성명을 입력해주세요.");
    if (!dob.trim()) return alert("생년월일을 선택해주세요.");
    if (!email.trim() || !isValidEmail(email))
      return alert("유효한 이메일을 입력해주세요.");
    if (!phone.trim() || phone.replace(/\D/g, "").length !== 11)
      return alert("유효한 전화번호를 입력해주세요.");
    if (!address.trim()) return alert("주소를 입력해주세요.");
    if (!agree) return alert("약관에 동의해야 합니다.");

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const empty = ctx
      .getImageData(0, 0, canvas.width, canvas.height)
      .data.every((v) => v === 0);
    if (empty) return alert("서명을 해주세요.");

    const signatureSvg = canvas.toDataURL("image/png");

    // 서버 API로 POST
    const form = document.createElement("form");
    form.method = "POST";
    form.action = postUrl;

    const fields: Record<string, string | number | undefined> = {
      amount,
      product, // 표시명
      productSlug, // ← slug 추가 전송
      name,
      birth: dob,
      email,
      phone,
      address,
      addressDetail,
      postcode,
      signatureSvg,
      ...(aid ? { aid } : {}),
    };
    Object.entries(fields).forEach(([k, v]) => {
      if (v === undefined || v === null || v === "") return;
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = k;
      input.value = String(v);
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
          <div className="flex justify-between">
            <span>투자 금액</span>
            <span className="text-blue-600 font-bold">
              {amount.toLocaleString()} 원
            </span>
          </div>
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
          <div>
            <div className="mb-1 text-sm font-semibold text-gray-700">성명</div>
            <input
              type="text"
              placeholder="성명을 입력하세요"
              value={name}
              onChange={(e) => setName(formatName(e.target.value))}
              className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div>
            <div className="mb-1 text-sm font-semibold text-gray-700">
              생년월일(YYYY-MM-DD)
            </div>
            <input
              type="text"
              placeholder="생년월일 (YYYY-MM-DD)"
              value={dob}
              onChange={(e) => setDob(formatDob(e.target.value))}
              maxLength={10}
              className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div>
            <div className="mb-1 text-sm font-semibold text-gray-700">
              이메일
            </div>
            <input
              type="email"
              placeholder="이메일을 입력하세요"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div>
            <div className="mb-1 text-sm font-semibold text-gray-700">
              전화번호
            </div>
            <input
              type="tel"
              placeholder="전화번호를 입력하세요"
              value={phone}
              onChange={(e) => setPhone(formatPhone(e.target.value))}
              className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* 우편번호 + 주소검색 */}
          <div>
            <div className="mb-1 text-sm font-semibold text-gray-700">
              우편번호
            </div>
            <div className="relative">
              <input
                type="text"
                placeholder="우편번호"
                value={postcode}
                onChange={(e) => setPostcode(e.target.value)}
                className="w-full border border-gray-300 rounded-xl p-3 pr-28 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <button
                type="button"
                onClick={searchAddress}
                className="absolute right-1 top-1 bottom-1 px-4 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
              >
                주소검색
              </button>
            </div>
          </div>

          <div>
            <div className="mb-1 text-sm font-semibold text-gray-700">주소</div>
            <input
              type="text"
              placeholder="주소"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div>
            <div className="mb-1 text-sm font-semibold text-gray-700">
              상세주소
            </div>
            <input
              type="text"
              placeholder="상세주소 (선택)"
              value={addressDetail}
              onChange={(e) => setAddressDetail(e.target.value)}
              className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
        </div>

        {/* 약관 동의 */}
        <div className="flex items-center gap-2">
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

        {/* 제출 */}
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
