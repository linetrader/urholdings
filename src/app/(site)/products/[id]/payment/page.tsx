// src/app/(site)/products/[id]/payment/page.tsx
import { notFound } from "next/navigation";
import { cookies } from "next/headers";
import { getDraft, getProductById } from "@/lib/db";
import PaymentClient from "./PaymentClient";
import AidCapture from "./AidCapture";

export const dynamic = "force-dynamic";

type Props = {
  params: { id: string };
  searchParams: { aid?: string; amount?: string };
};

export default async function PaymentPage({ params, searchParams }: Props) {
  const product = await getProductById(params.id);
  if (!product) return notFound();

  // 1) URL ?aid → 2) 쿠키 aid_[id] → 3) (백업) ?amount
  const aidFromCookie = (await cookies()).get(`aid_${params.id}`)?.value;
  const aid =
    (searchParams.aid && searchParams.aid.trim()) || aidFromCookie || "";
  const draft = aid ? await getDraft(aid) : null;

  const amountFromQuery =
    typeof searchParams.amount === "string" && searchParams.amount.trim() !== ""
      ? Number(searchParams.amount)
      : undefined;

  const amount = draft?.amount ?? amountFromQuery ?? 0;

  return (
    <>
      {/* 방문 시 ?aid를 짧은 쿠키로 저장하고 주소창을 /products/[id]/payment 로 정리 */}
      <AidCapture id={params.id} />
      <PaymentClient
        amount={amount}
        product={product.name}
        postUrl={`/api/products/${params.id}/payment`}
        aid={draft?.id ?? undefined}
      />
    </>
  );
}
