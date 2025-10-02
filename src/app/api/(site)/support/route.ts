// file: src/app/api/(site)/support/route.ts
export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { z } from "zod";
import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "crypto";
import { getAuthUser } from "@/lib/auth";
import type { Prisma } from "@/generated/prisma";

const MAX_FILES = 5;
const MAX_SIZE = 10 * 1024 * 1024; // 10MB

// 사진만 허용
const ALLOWED_MIME = new Set([
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
  // 흔한 변형
  "image/jpg",
  "image/pjpeg",
  "image/x-png",
]);
const ALLOWED_EXT = new Set([".jpg", ".jpeg", ".png", ".gif", ".webp"]);
const normMime = (t: string) => {
  const v = (t || "").toLowerCase();
  if (v === "image/jpg" || v === "image/pjpeg") return "image/jpeg";
  if (v === "image/x-png") return "image/png";
  return v;
};
const guessMime = (ext: string) =>
  ext === ".jpg" || ext === ".jpeg"
    ? "image/jpeg"
    : ext === ".png"
    ? "image/png"
    : ext === ".gif"
    ? "image/gif"
    : ext === ".webp"
    ? "image/webp"
    : "application/octet-stream";

// 폼에서 email 받지 않음. 서버에서 me.email로 강제 저장.
const FormSchema = z.object({
  type: z.enum(["상품 문의", "회원 문의", "출금 문의", "기타 문의"]),
  phone: z.string().regex(/^010-\d{4}-\d{4}$/),
  title: z.string().min(1),
  content: z.string().min(1).max(200),
});

// DB enum 타입 추론 후 라벨 매핑
type CreateArg = Parameters<typeof prisma.supportInquiry.create>[0];
type DataField = CreateArg extends { data: infer D } ? D : never;
type TypeField = DataField extends { type?: infer T } ? T : never;

type ClientLabel = "상품 문의" | "회원 문의" | "출금 문의" | "기타 문의";
const TO_ENUM = {
  "상품 문의": "PRODUCT",
  "회원 문의": "GENERAL",
  "출금 문의": "WITHDRAW",
  "기타 문의": "OTHER",
} as const satisfies Record<ClientLabel, TypeField>;

export async function POST(req: Request) {
  const me = await getAuthUser();
  if (!me) {
    return NextResponse.json(
      { ok: false, error: "UNAUTHORIZED" },
      { status: 401 }
    );
  }

  try {
    // 1) 폼 파싱 + 검증
    const form = await req.formData();
    const parsed = FormSchema.safeParse({
      type: form.get("type"),
      phone: form.get("phone"),
      title: form.get("title"),
      content: form.get("content"),
    });
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "INVALID_INPUT", details: parsed.error.flatten() },
        { status: 400 }
      );
    }
    const { type, phone, title, content } = parsed.data;

    // 2) 파일 검증
    const files = form
      .getAll("files")
      .filter((f): f is File => f instanceof File);
    if (files.length > MAX_FILES) {
      return NextResponse.json(
        { ok: false, error: "TOO_MANY_FILES" },
        { status: 400 }
      );
    }
    for (const f of files) {
      if (f.size > MAX_SIZE) {
        return NextResponse.json(
          { ok: false, error: "FILE_TOO_LARGE" },
          { status: 400 }
        );
      }
      const mime = normMime(f.type);
      const ext = path.extname(f.name).toLowerCase();
      const okMime = mime ? ALLOWED_MIME.has(mime) : false;
      const okExt = ALLOWED_EXT.has(ext);
      if (!okMime && !okExt) {
        return NextResponse.json(
          { ok: false, error: "UNSUPPORTED_TYPE" },
          { status: 400 }
        );
      }
    }

    // 3) 문의 저장: email/writer/userId는 서버에서 강제
    const inquiry = await prisma.supportInquiry.create({
      data: {
        userId: me.id,
        type: TO_ENUM[type],
        phone,
        email: me.email ?? "",
        writer: me.name ?? (me.email ? me.email.split("@")[0] : "사용자"),
        title,
        content,
      },
      select: { id: true },
    });

    // 4) 첨부 저장
    if (files.length) {
      const dir = path.join(
        process.cwd(),
        "public",
        "uploads",
        "support",
        inquiry.id
      );
      await fs.mkdir(dir, { recursive: true });

      const rows: Prisma.SupportFileCreateManyInput[] = [];
      for (const f of files) {
        const buf = Buffer.from(await f.arrayBuffer());
        const ext = path.extname(f.name).toLowerCase() || "";
        const safe = `${Date.now()}_${randomUUID()}${ext}`;
        await fs.writeFile(path.join(dir, safe), buf);

        rows.push({
          inquiryId: inquiry.id,
          path: `/uploads/support/${inquiry.id}/${safe}`,
          name: f.name,
          mime: normMime(f.type) || guessMime(ext),
          size: buf.length,
        });
      }
      await prisma.supportFile.createMany({ data: rows });
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "SERVER_ERROR";
    return NextResponse.json({ ok: false, error: msg }, { status: 500 });
  }
}
