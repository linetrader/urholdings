// src/app/(site)/products/[id]/payment/AidCapture.tsx
"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function AidCapture({ id }: { id: string }) {
  const sp = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    const aid = sp.get("aid");
    if (!aid) return;
    document.cookie = `aid_${id}=${aid}; Max-Age=300; Path=/products/${id}/payment; SameSite=Lax`;
    router.replace(`/products/${id}/payment`);
  }, [sp, id, router]);

  return null;
}
