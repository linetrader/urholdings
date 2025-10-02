// src/lib/db.ts
export type Product = {
  id: string; // 내부용(선택)
  slug?: string; // 라우팅 키
  name: string;
  shortDesc?: string;
  detail?: string;
  status?: "ACTIVE" | "COMPLETED" | "COMING_SOON";
  coverUrl?: string;
  investAmount?: number;
  totalProfit?: number;
  dailyAvgProfit?: number;
  progressPct?: number;
  raised?: number;
  target?: number;
};

export type Draft = { id: string; productSlug: string; amount: number };

export type Order = {
  id: string;

  productSlug: string;
  amount: number;
  name: string;
  birth: string;
  email: string;
  phone: string;
  address: string;
};

// ===== HMR-safe in-memory store =====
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
      slug: "f1",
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
      slug: "f2",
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
      slug: "f3",
      name: "펀딩 III",
      shortDesc: "디지털 참여 혁신 플랫폼",
      detail: "단일 토큰 스테이킹",
      status: "COMING_SOON",
      coverUrl: "/images/cover-ai.jpg",
      progressPct: 0,
      raised: 0,
      target: 8_000_000_000,
    },
  ] as Product[],
  drafts: new Map<string, Draft>(),
  orders: new Map<string, Order>(),
};

if (process.env.NODE_ENV !== "production") {
  globalThis.__MEMDB__ = mem;
}

const rid = () => Math.random().toString(36).slice(2, 10);

// ===== Products =====
export async function listProducts(): Promise<Product[]> {
  return mem.products;
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  return mem.products.find((p) => p.slug === slug) ?? null;
}

// 하위호환(가능하면 사용 금지)
export async function getProductById(id: string): Promise<Product | null> {
  return mem.products.find((p) => p.id === id) ?? null;
}

// ===== Draft =====
export async function createDraft(input: {
  productSlug: string;
  amount: number;
}): Promise<Draft> {
  const d: Draft = { id: rid(), ...input };
  mem.drafts.set(d.id, d);
  return d;
}

export async function getDraft(id: string): Promise<Draft | null> {
  return mem.drafts.get(id) ?? null;
}

export async function deleteDraft(id: string) {
  return mem.drafts.delete(id);
}

// ===== Orders =====
export async function finalizeOrder(input: {
  productSlug: string;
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

export async function listOrders() {
  return Array.from(mem.orders.values());
}
