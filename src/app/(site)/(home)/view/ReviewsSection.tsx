"use client";

import Image from "next/image";
import profile from "@/images/profile.png";
import type { ReviewItem } from "../types/home";

const REVIEWS: ReviewItem[] = [
  {
    name: "김OO",
    body: "처음 투자도 어렵지 않게 시작할 수 있었어요. 수익/위험 정보가 명확합니다.",
    amount: "가입금액: 100,000,000원",
    fixed: "고정 출자금: 500,000원",
    profit: "지금까지 수익: 120,000원",
  },
  {
    name: "이OO",
    body: "데이터 기반 알림과 분석이 좋아요. 포트폴리오 리밸런싱도 간단합니다.",
    amount: "가입금액: 200,000,000원",
    fixed: "고정 출자금: 1,000,000원",
    profit: "지금까지 수익: 350,000원",
  },
  {
    name: "박OO",
    body: "입출금이 빠르고, UI가 깔끔해서 매일 확인하게 됩니다.",
    amount: "가입금액: 500,000,000원",
    fixed: "고정 출자금: 200,000원",
    profit: "지금까지 수익: 60,000원",
  },
];

export function ReviewsSection() {
  return (
    <>
      <h3 className="mb-4 text-lg font-semibold">가입 후기</h3>
      <div className="grid gap-6 sm:grid-cols-3">
        {REVIEWS.map((r) => (
          <div
            key={r.name}
            className="rounded-2xl border bg-white p-5 shadow-sm flex flex-col"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="h-10 w-10 overflow-hidden rounded-full">
                <Image
                  src={profile}
                  alt={r.name}
                  className="object-contain object-center w-full h-full"
                  sizes="40px"
                  priority
                />
              </div>
              <span className="font-semibold text-gray-900">{r.name}</span>
            </div>
            <div className="flex text-yellow-400 mb-2">
              {"★★★★★".split("").map((ch, i) => (
                <span key={i}>{ch}</span>
              ))}
            </div>
            <p className="text-gray-600 flex-1">{r.body}</p>
            <hr className="my-4 border-gray-200" />
            <div className="space-y-1 text-sm text-gray-700">
              <p>{r.amount}</p>
              <p>{r.fixed}</p>
              <p>{r.profit}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
