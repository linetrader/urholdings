import crypto from "crypto";
import QRCode from "qrcode";
import { NextResponse } from "next/server";

function b64url(b: Buffer) {
  return b
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}
function sign(payload: string) {
  const h = crypto.createHmac("sha256", process.env.SECRET_KEY!);
  h.update(payload);
  return b64url(h.digest());
}

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  // 간단한 발급 보호키
  const key = req.headers.get("x-key");
  if (key !== process.env.MINT_KEY)
    return NextResponse.json({ error: "forbidden" }, { status: 403 });

  const { searchParams } = new URL(req.url);
  const sub = searchParams.get("sub") ?? "campaignA";
  const ttlSec = Number(searchParams.get("ttl") ?? 60 * 60 * 24 * 7); // 기본 7일
  const exp = Math.floor(Date.now() / 1000) + ttlSec;

  const payload = `sub=${sub}&exp=${exp}`;
  const token = `${b64url(Buffer.from(payload))}.${sign(payload)}`;
  const url = `${process.env.NEXT_PUBLIC_BASE_URL}/vip/${token}`;

  const qrPng = await QRCode.toDataURL(url, { width: 512 });
  return NextResponse.json({ url, token, qrDataUrl: qrPng, sub, exp });
}
