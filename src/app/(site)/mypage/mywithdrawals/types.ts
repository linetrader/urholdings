// types.ts

export type DealStatus = "완료" | "진행중" | "취소" | "반려" | "만료" | "중단";

export type DealType = "출금" | "원금반환";

export type ProductDeal = {
  id: string;
  datetime: string;
  type: DealType;
  product: string;
  memo?: string;
  amount: number;
  balance: number;
  status: DealStatus;
};

export type ApiResponse = {
  items: ProductDeal[];
  total: number;
};

export const isStatus = (v: string): v is DealStatus =>
  v === "완료" ||
  v === "진행중" ||
  v === "취소" ||
  v === "반려" ||
  v === "만료" ||
  v === "중단";
