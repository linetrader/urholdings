// src/app/(site)/mypage/myorders/types.ts
// src/app/(site)/mypage/myorders/types.ts
export type OrderStatusKo = "대기" | "승인" | "거절" | "취소";
export const STATUS_ALL = ["대기", "승인", "거절", "취소"] as const;

export type MyOrder = {
  id: string;
  datetime: string; // ISO
  product: string;
  total: number; // 원 단위
  status: OrderStatusKo; // 화면 표기용
  paymentDue: string | null; // ISO
  approvedAt: string | null; // 승인=입금완료 시각
  // paidAt?: string | null; // (구버전 호환용: approvedAt와 동일) 필요시 주석 해제
  memo?: string | null;
  canCancel: boolean;
};
