// src/app/(site)/products/[slug]/payment/AidCapture.tsx
"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function AidCapture({ slug }: { slug: string }) {
  const sp = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    const aid = sp.get("aid");
    if (!aid) return;

    // 쿠키 5분 유지. 전역 경로로 두면 서버에서 어디서든 읽기 쉬움.
    document.cookie = `aid_${slug}=${aid}; Max-Age=300; Path=/; SameSite=Lax`;

    // 쿼리 제거
    router.replace(`/products/${slug}/payment`);
  }, [sp, slug, router]);

  return null;
}
