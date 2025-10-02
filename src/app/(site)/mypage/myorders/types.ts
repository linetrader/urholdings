// 주문 도메인 타입과 상수

export type OrderStatusApi = "PENDING" | "APPROVED" | "REJECTED" | "CANCELED";
export type OrderStatusKo = "대기" | "승인" | "거절" | "취소";

export type MyOrder = {
  id: string;
  datetime: string;
  product: string;
  quantity: number;
  total: number;
  status: OrderStatusKo;
  paymentDue?: string;
  paidAt?: string | null;
  memo?: string;
};

export type ApiOrder = {
  id: string;
  createdAt: string;
  productName: string;
  quantity: number;
  totalCents: number;
  status: OrderStatusApi;
  paymentDueAt?: string | null;
  paidAt?: string | null;
  memo?: string | null;
};

export type ApiResponse = { items: ApiOrder[]; total?: number } | ApiOrder[];

export const STATUS_ALL: readonly OrderStatusKo[] = [
  "대기",
  "승인",
  "거절",
  "취소",
] as const;

// 폴백 MOCK
export const FALLBACK: MyOrder[] = [
  {
    id: "f11",
    datetime: "2025-09-26 10:05:00",
    product: "Pro 상품",
    quantity: 2,
    total: 39_800,
    status: "대기",
    paymentDue: "2025-09-28 10:05:00",
    memo: "입금 대기",
  },
  {
    id: "ord_2",
    datetime: "2025-09-25 09:12:31",
    product: "Basic 상품",
    quantity: 1,
    total: 9_900,
    status: "승인",
    paidAt: "2025-09-25 09:30:00",
  },
  {
    id: "ord_3",
    datetime: "2025-09-23 14:20:10",
    product: "Pro 상품",
    quantity: 1,
    total: 19_900,
    status: "취소",
    memo: "48시간 미입금 자동취소",
  },
];
