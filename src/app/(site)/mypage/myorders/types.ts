// src/app/(site)/mypage/myorders/types.ts
export type OrderStatusKo = "대기" | "승인" | "거절" | "취소";
export const STATUS_ALL = ["대기", "승인", "거절", "취소"] as const;

export type MyOrder = {
  id: string;
  datetime: string; // ISO
  product: string;
  total: number; // 원 단위(또는 cents 일관)
  status: OrderStatusKo; // 화면 표기용
  paymentDue: string | null; // ISO
  paidAt: string | null; // ISO
  memo?: string | null;
  canCancel?: boolean;
};
