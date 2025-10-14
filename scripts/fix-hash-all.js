/* eslint-disable @typescript-eslint/no-require-imports */
/* eslint-disable @typescript-eslint/no-var-requires */

require("dotenv").config();
const path = require("path");

(async () => {
  try {
    console.log("NODE:", process.version);
    console.log("PWD:", process.cwd());
    console.log("DATABASE_URL set:", !!process.env.DATABASE_URL);

    const genPath = path.resolve(__dirname, "..", "src", "generated", "prisma");
    const gen = require(genPath);
    console.log("loaded generated/prisma from:", genPath);

    const { PrismaClient } = gen;
    if (!PrismaClient) {
      console.error("PrismaClient not exported from generated/prisma");
      process.exit(1);
    }

    const prisma = new PrismaClient();

    const rows = await prisma.order.findMany({
      where: { signatureSvg: { not: null }, signatureHash: null },
      select: { id: true, signatureSvg: true },
    });

    console.log("to update:", rows.length);
    const crypto = require("crypto");
    for (const r of rows) {
      if (!r.signatureSvg) continue;
      const hash = crypto
        .createHash("sha256")
        .update(r.signatureSvg)
        .digest("hex");
      await prisma.order.update({
        where: { id: r.id },
        data: { signatureHash: hash },
      });
      console.log("updated", r.id);
    }
    console.log("done");
    await prisma.$disconnect();
    process.exit(0);
  } catch (err) {
    console.error("fatal error:", err && (err.stack || err.message || err));
    process.exit(1);
  }
})();
