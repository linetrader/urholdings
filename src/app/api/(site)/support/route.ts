// file: src/app/api/(site)/support/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { z } from "zod";
import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "crypto";

export const runtime = "nodejs";

// 업로드 제한
const MAX_FILES = 5;
const MAX_SIZE = 10 * 1024 * 1024; // 10MB
const ALLOWED = new Set(["image/png", "image/jpeg", "application/pdf"]);

// 폼 검증 (파일 제외)
const FormSchema = z.object({
  type: z.enum(["상품 문의", "회원 문의", "출금 문의", "기타 문의"]),
  phone: z.string().regex(/^010-\d{4}-\d{4}$/),
  email: z.string().email(),
  writer: z.string().min(1),
  title: z.string().min(1),
  content: z.string().min(1).max(200),
});

// 한글 라벨 → DB enum 문자열 매핑
type ClientLabel = "상품 문의" | "회원 문의" | "출금 문의" | "기타 문의";
const TO_ENUM: Record<
  ClientLabel,
  "PRODUCT" | "MEMBER" | "WITHDRAW" | "OTHER"
> = {
  "상품 문의": "PRODUCT",
  "회원 문의": "MEMBER",
  "출금 문의": "WITHDRAW",
  "기타 문의": "OTHER",
};

// 미들웨어 헤더에서 유저ID
function getUserId(req: Request): string | null {
  const v = req.headers.get("x-user-id");
  return v && v.length ? v : null;
}

export async function POST(req: Request) {
  // 1) 로그인 필수
  const userId = getUserId(req);
  if (!userId) {
    return NextResponse.json(
      { ok: false, error: "UNAUTHORIZED" },
      { status: 401 }
    );
  }

  // 2) 사용자 정보는 DB에서만
  const me = await prisma.user.findUnique({
    where: { id: userId },
    select: { name: true, email: true, phone: true },
  });
  if (!me) {
    return NextResponse.json(
      { ok: false, error: "UNAUTHORIZED" },
      { status: 401 }
    );
  }

  const writerFromDB =
    me.name ?? (me.email ? me.email.split("@")[0] : "사용자");
  const emailFromDB = me.email ?? "";
  const phoneFromDB =
    typeof me.phone === "string" && me.phone ? me.phone : "010-0000-0000";

  try {
    // 3) multipart/form-data
    const form = await req.formData();

    const parsed = FormSchema.safeParse({
      type: form.get("type"),
      phone: form.get("phone"),
      email: form.get("email"),
      writer: form.get("writer"),
      title: form.get("title"),
      content: form.get("content"),
    });
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "INVALID_INPUT", details: parsed.error.flatten() },
        { status: 400 }
      );
    }
    const { type, title, content } = parsed.data;

    // 파일 검증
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
      if (f.type && !ALLOWED.has(f.type)) {
        return NextResponse.json(
          { ok: false, error: "UNSUPPORTED_TYPE" },
          { status: 400 }
        );
      }
    }

    // 🔑 생성 인자 타입에서 'type'의 정확한 타입을 추론 (any 안 씀)
    type CreateArg = Parameters<typeof prisma.supportInquiry.create>[0];
    type TypeField = CreateArg extends { data: infer D }
      ? D extends { type?: infer T }
        ? T
        : never
      : never;

    // 4) 저장
    const inquiry = await prisma.supportInquiry.create({
      data: {
        userId,
        type: TO_ENUM[type] as TypeField, // ← 여기서 정확 타입으로 캐스팅
        phone: phoneFromDB,
        email: emailFromDB,
        writer: writerFromDB,
        title,
        content,
      },
      select: { id: true },
    });

    // 5) 파일 저장
    if (files.length) {
      const dir = path.join(
        process.cwd(),
        "public",
        "uploads",
        "support",
        inquiry.id
      );
      await fs.mkdir(dir, { recursive: true });

      const rows: Array<{
        inquiryId: string;
        path: string;
        name: string;
        mime: string;
        size: number;
      }> = [];

      for (const f of files) {
        const buf = Buffer.from(await f.arrayBuffer());
        const ext = path.extname(f.name) || "";
        const safe = `${Date.now()}_${randomUUID()}${ext}`;
        await fs.writeFile(path.join(dir, safe), buf);
        rows.push({
          inquiryId: inquiry.id,
          path: `/uploads/support/${inquiry.id}/${safe}`,
          name: f.name,
          mime: f.type || "application/octet-stream",
          size: buf.length,
        });
      }

      await prisma.supportFile.createMany({ data: rows });
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { ok: false, error: "SERVER_ERROR" },
      { status: 500 }
    );
  }
}
