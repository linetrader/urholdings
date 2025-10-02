// src/app/(site)/products/[slug]/payment/page.tsx
import { notFound } from "next/navigation";
import { cookies } from "next/headers";
import { getDraft, getProductBySlug } from "@/lib/db";
import PaymentClient from "./PaymentClient";
import AidCapture from "./AidCapture";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ aid?: string; amount?: string }>;
};

export default async function PaymentPage({ params, searchParams }: Props) {
  const { slug } = await params; // ← await
  const sp = (await searchParams) ?? {}; // ← await

  const product = await getProductBySlug(slug);
  if (!product) return notFound();

  const aidFromCookie = (await cookies()).get(`aid_${slug}`)?.value;
  const aid = sp.aid?.trim?.() || "" || aidFromCookie || "";
  const draft = aid ? await getDraft(aid) : null;

  const amountFromQuery =
    typeof sp.amount === "string" && sp.amount.trim() !== ""
      ? Number(sp.amount)
      : undefined;

  const amount = draft?.amount ?? amountFromQuery ?? 0;

  return (
    <>
      <AidCapture slug={slug} />
      <PaymentClient
        amount={amount}
        product={product.name}
        productSlug={slug}
        postUrl={`/api/products/${slug}/payment`}
        aid={draft?.id ?? undefined}
      />
    </>
  );
}
