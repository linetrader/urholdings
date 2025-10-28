//src/app/(site)/mypage/myproducts/types.ts

export interface ProductDeal {
  id: string;
  datetime: string; // 가입일시
  product: string; // 상품명
  amount: number; // 총액
  documentUrl: string; // 계약서 다운로드 링크
}
