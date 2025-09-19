// src/lib/db.ts
export type Product = {
  id: string;
  name: string;
  shortDesc?: string;
  detail?: string;
  status?: "ACTIVE" | "COMPLETED" | "COMING_SOON";
  // 커버 이미지는 /public/images 에 두고 경로만 저장해도 됩니다.
  coverUrl?: string; // 예: "/images/cover-doge.jpg"
  investAmount?: number;
  totalProfit?: number;
  dailyAvgProfit?: number;
  progressPct?: number;
  raised?: number;
  target?: number;
};

// src/lib/db.ts 에 선택적으로 있으면 편한 유틸
export async function deleteDraft(id: string) {
  return mem.drafts.delete(id);
}
export async function listOrders() {
  return Array.from(mem.orders.values());
}

export type Draft = { id: string; productId: string; amount: number };

export type Order = {
  id: string;
  productId: string;
  amount: number;
  name: string;
  birth: string;
  email: string;
  phone: string;
  address: string;
};

// 개발 중 HMR에서도 살아있게 전역 메모리 사용
declare global {
  // eslint-disable-next-line no-var
  var __MEMDB__:
    | {
        products: Product[];
        drafts: Map<string, Draft>;
        orders: Map<string, Order>;
      }
    | undefined;
}

const mem = globalThis.__MEMDB__ ?? {
  products: [
    {
      id: "f1",
      name: "펀딩 I",
      shortDesc: "도지코인 채굴 기반 수익",
      detail: "친환경 에너지와 글로벌 파트너십으로 안정적 수익",
      status: "ACTIVE",
      coverUrl: "/images/cover-doge.jpg",
      investAmount: 1_000_000_000,
      totalProfit: 5_000_000,
      dailyAvgProfit: 1_000_000,
      progressPct: 99,
      raised: 2_970_000_000,
      target: 3_000_000_000,
    },
    {
      id: "f2",
      name: "펀딩 II",
      shortDesc: "태양광 데이터센터",
      detail: "전력 변동 영향 최소화",
      status: "ACTIVE",
      coverUrl: "/images/cover-datacenter.png",
      investAmount: 1_000_000_000,
      totalProfit: 8_000_000,
      dailyAvgProfit: 500_000,
      progressPct: 34,
      raised: 1_020_000_000,
      target: 3_000_000_000,
    },
    {
      id: "f3",
      name: "펀딩 III",
      shortDesc: "디지털 참여 혁신 플랫폼",
      detail: "단일 토큰 스테이킹",
      status: "COMING_SOON",
      coverUrl: "/images/cover-ai.jpg",
      progressPct: 0,
      raised: 0,
      target: 8_000_000_000,
    },
  ],
  drafts: new Map<string, Draft>(),
  orders: new Map<string, Order>(),
};

if (process.env.NODE_ENV !== "production") {
  globalThis.__MEMDB__ = mem;
}

const rid = () => Math.random().toString(36).slice(2, 10);

// ====== Products ======
export async function listProducts(): Promise<Product[]> {
  return mem.products;
}

export async function getProductById(id: string): Promise<Product | null> {
  return mem.products.find((p) => p.id === id) ?? null;
}

// ====== Draft (상세에서 금액 입력 후 결제 페이지로 전달할 임시 신청) ======
export async function createDraft(input: {
  productId: string;
  amount: number;
}): Promise<Draft> {
  const d: Draft = { id: rid(), ...input };
  mem.drafts.set(d.id, d);
  return d;
}

export async function getDraft(id: string): Promise<Draft | null> {
  return mem.drafts.get(id) ?? null;
}

// ====== Order (결제/개인정보 입력 후 확정) ======
export async function finalizeOrder(input: {
  productId: string;
  amount: number;
  name: string;
  birth: string;
  email: string;
  phone: string;
  address: string;
}): Promise<Order> {
  const o: Order = { id: rid(), ...input };
  mem.orders.set(o.id, o);
  return o;
}

export async function getOrder(id: string): Promise<Order | null> {
  return mem.orders.get(id) ?? null;
}
