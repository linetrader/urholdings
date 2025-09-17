// src/app/api/admin/media/route.ts
import { NextResponse } from "next/server";
import { mkdir, writeFile } from "fs/promises";
import path from "path";

export const runtime = "nodejs"; // 파일시스템 사용

function extFromType(mime: string) {
  if (mime === "video/mp4") return ".mp4";
  if (mime === "video/webm") return ".webm";
  if (mime === "video/quicktime") return ".mov";
  const guess = mime.split("/")[1];
  return guess ? "." + guess : "";
}

export async function POST(req: Request) {
  const form = await req.formData();
  const file = form.get("file") as File | null;

  if (!file)
    return NextResponse.json({ error: "file required" }, { status: 400 });
  if (!file.type.startsWith("video/")) {
    return NextResponse.json(
      { error: "only video/* allowed" },
      { status: 400 }
    );
  }

  // 200MB 제한 (원하면 조정)
  const MAX = 200 * 1024 * 1024;
  if (file.size > MAX) {
    return NextResponse.json(
      { error: "file too large (200MB limit)" },
      { status: 413 }
    );
  }

  const uploadsDir = path.join(process.cwd(), "public", "uploads");
  await mkdir(uploadsDir, { recursive: true });

  const origName = (file as unknown as { name?: string }).name ?? "";
  const ext = path.extname(origName) || extFromType(file.type);
  const name = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}${ext}`;
  const filepath = path.join(uploadsDir, name);

  const buf = Buffer.from(await file.arrayBuffer());
  await writeFile(filepath, buf);

  // 정적 경로
  return NextResponse.json({ url: `/uploads/${name}` });
}
