//src/app/(site)/mypage/myproducts/types.ts

export type DealStatus = "완료" | "진행중" | "취소";
export type DealType = "입금" | "출금";

export type ProductDeal = {
  id: string;
  datetime: string; // "YYYY-MM-DD HH:mm:ss" 또는 ISO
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
