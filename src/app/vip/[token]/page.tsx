import crypto from "crypto";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import SecretForm from "./SecretForm";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { robots: { index: false, follow: false } };

function b64urldecode(s: string) {
  s = s.replace(/-/g, "+").replace(/_/g, "/");
  const pad = 4 - (s.length % 4 || 4);
  return Buffer.from(s + "=".repeat(pad), "base64").toString();
}
function b64url(b: Buffer) {
  return b
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}
function verify(token: string) {
  const [payloadB64, sig] = token.split(".");
  if (!payloadB64 || !sig) return null;
  const payload = b64urldecode(payloadB64);
  const h = crypto.createHmac("sha256", process.env.SECRET_KEY!);
  h.update(payload);
  if (b64url(h.digest()) !== sig) return null;
  const p = new URLSearchParams(payload);
  const exp = Number(p.get("exp") ?? "0");
  if (!exp || Date.now() / 1000 > exp) return null;
  return { sub: p.get("sub") ?? "" };
}

export default function Page({ params }: { params: { token: string } }) {
  const ok = verify(params.token);
  if (!ok) return notFound();
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">전용 페이지</h1>
      <p className="mt-2 text-sm text-gray-500">캠페인: {ok.sub}</p>
      <SecretForm campaign={ok.sub} />
    </main>
  );
}
