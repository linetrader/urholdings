// page.tsx
import PaymentClient from "./payment-client";
import { cookies } from "next/headers";

export default async function PaymentPage() {
  // async로 바꿔야 함
  const cookieStore = await cookies(); // await 필수
  const amount = Number(cookieStore.get("amount")?.value ?? 0);
  const product = cookieStore.get("product")?.value ?? "";

  return <PaymentClient amount={amount} product={product} />;
}
