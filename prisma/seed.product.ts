import { PrismaClient } from "../src/generated/prisma";

const prisma = new PrismaClient();

// 시드 입력 전용 타입(필요 필드만)
type ProductSeed = {
  slug: string;
  name: string;
  description: string;
  isActive: boolean;
  displayOrder: number;
};

const products: ReadonlyArray<ProductSeed> = [
  {
    slug: "f1",
    name: "Fund 1",
    description: "기본 상품 1",
    isActive: true,
    displayOrder: 1,
  },
  {
    slug: "f2",
    name: "Fund 2",
    description: "기본 상품 2",
    isActive: true,
    displayOrder: 2,
  },
  {
    slug: "f3",
    name: "Fund 3",
    description: "기본 상품 3",
    isActive: false,
    displayOrder: 3,
  },
];

// 금리 티어(bps)
const yieldTiersBySlug: Record<
  string,
  Array<{ minDays: number; aprBps: number }>
> = {
  f1: [{ minDays: 0, aprBps: 500 }],
  f2: [{ minDays: 0, aprBps: 400 }],
};

const now = new Date();
const day = (n: number) => new Date(now.getTime() + n * 86_400_000);

// ProductPublic 시드용 타입(관계 제외)
type PublicSeed = {
  shortDesc: string;
  longDesc: string;
  aprBps: number;
  minAmount: number;
  saleStartAt: Date;
  saleEndAt: Date;
  thumbnailUrl: string;
  targetAmount: number;
  raisedAmount: number;
  displayOrder: number;
};

const publicBySlug: Record<string, PublicSeed> = {
  f1: {
    shortDesc: "펀딩 I 요약",
    longDesc: "펀딩 I 상세 설명",
    aprBps: 500,
    minAmount: 500_000,
    saleStartAt: day(-1),
    saleEndAt: day(60),
    thumbnailUrl: "/images/cover-doge.jpg",
    targetAmount: 3_000_000_000,
    raisedAmount: 2_970_000_000,
    displayOrder: 1,
  },
  f2: {
    shortDesc: "펀딩 II 요약",
    longDesc: "펀딩 II 상세 설명",
    aprBps: 400,
    minAmount: 500_000,
    saleStartAt: day(-1),
    saleEndAt: day(60),
    thumbnailUrl: "/images/cover-datacenter.png",
    targetAmount: 3_000_000_000,
    raisedAmount: 1_020_000_000,
    displayOrder: 2,
  },
  f3: {
    shortDesc: "펀딩 III 요약",
    longDesc: "펀딩 III 상세 설명",
    aprBps: 0,
    minAmount: 0,
    saleStartAt: day(14), // COMING_SOON
    saleEndAt: day(120),
    thumbnailUrl: "/images/cover-ai.jpg",
    targetAmount: 8_000_000_000,
    raisedAmount: 0,
    displayOrder: 3,
  },
};

async function upsertProductWithTiersAndPublic(p: ProductSeed): Promise<void> {
  const prod = await prisma.product.upsert({
    where: { slug: p.slug },
    update: {
      name: p.name,
      description: p.description,
      isActive: p.isActive,
      displayOrder: p.displayOrder,
    },
    create: {
      slug: p.slug,
      name: p.name,
      description: p.description,
      isActive: p.isActive,
      displayOrder: p.displayOrder,
    },
    select: { id: true, slug: true },
  });

  // 금리 티어
  const tiers = yieldTiersBySlug[prod.slug] ?? [];
  for (const t of tiers) {
    await prisma.productYieldTier.upsert({
      where: { productId_minDays: { productId: prod.id, minDays: t.minDays } },
      update: { aprBps: t.aprBps },
      create: { productId: prod.id, minDays: t.minDays, aprBps: t.aprBps },
    });
  }

  // ProductPublic 1:1
  const pub = publicBySlug[prod.slug];
  if (pub) {
    await prisma.productPublic.upsert({
      where: { productId: prod.id },
      update: { ...pub }, // updatedAt는 @updatedAt로 자동 갱신
      create: {
        ...pub,
        product: { connect: { id: prod.id } }, // 관계는 connect로
      },
    });
  }
}

async function main(): Promise<void> {
  for (const p of products) {
    // 순차 실행(유니크 충돌 방지)
    // eslint-disable-next-line no-await-in-loop
    await upsertProductWithTiersAndPublic(p);
  }
  const [pc, tc, puc] = await Promise.all([
    prisma.product.count(),
    prisma.productYieldTier.count(),
    prisma.productPublic.count(),
  ]);
  // eslint-disable-next-line no-console
  console.log(`Seeded products=${pc}, yieldTiers=${tc}, productPublic=${puc}`);
}

main()
  .catch((err: unknown) => {
    // eslint-disable-next-line no-console
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
