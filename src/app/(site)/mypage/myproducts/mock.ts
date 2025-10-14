//src/app/(site)/mypage/myproducts/mock.ts
import type { ProductDeal } from "./types";

export const FALLBACK: ProductDeal[] = [
  {
    id: "1",
    datetime: "2025-08-02 02:53:37",
    type: "출금",
    product: "펀딩Ⅰ",
    memo: "이자 출금요청",
    amount: -1_510_000,
    balance: 36_190_000,
    status: "완료",
  },
  {
    id: "2",
    datetime: "2025-08-02 02:00:20",
    type: "출금",
    product: "펀딩Ⅱ",
    memo: "이자 출금요청",
    amount: -1_500_000,
    balance: 37_700_000,
    status: "완료",
  },
  {
    id: "3",
    datetime: "2025-08-02 02:00:04",
    type: "출금",
    product: "펀딩Ⅲ",
    memo: "이자 출금요청",
    amount: -1_520_000,
    balance: 49_870_000,
    status: "진행중",
  },
  {
    id: "4",
    datetime: "2025-08-01 11:15:57",
    type: "출금",
    product: "펀딩Ⅰ",
    memo: "이자 출금요청",
    amount: -1_510_000,
    balance: 66_590_000,
    status: "완료",
  },
];
