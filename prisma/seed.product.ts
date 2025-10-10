// file: prisma/seed.product.ts
import { PrismaClient, type Prisma } from "../src/generated/prisma";

const prisma = new PrismaClient();

const products: ReadonlyArray<
  Pick<
    Prisma.ProductUncheckedCreateInput,
    "slug" | "name" | "description" | "isActive" | "displayOrder"
  >
> = [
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

async function main() {
  for (const p of products) {
    await prisma.product.upsert({
      where: { slug: p.slug },
      update: {
        name: p.name,
        description: p.description,
        isActive: p.isActive,
        displayOrder: p.displayOrder,
      },
      create: p,
    });
  }
  const count = await prisma.product.count();
  console.log(`Seeded products. total=${count}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
