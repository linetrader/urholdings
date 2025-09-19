// src/app/(site)/products/[id]/page.tsx
import { notFound, redirect } from "next/navigation";

// ⚠️ FundingView가 payment 폴더에 있다면 경로를 맞춰줘.
// 현재 트리 스샷 기준: src/app/(site)/products/[id]/payment/FundingView.tsx
import FundingView, { FundingProduct } from "./FundingView";
import { createDraft } from "@/lib/db";
import coverDoge from "@/images/cover-doge.jpg";
import coverDatacenter from "@/images/cover-datacenter.png";

export const dynamic = "force-dynamic";

// ── 목데이터 (DB 붙기 전) ──────────────────────────────────────────────
const MOCKS: Record<string, FundingProduct> = {
  f1: {
    id: "f1",
    title: "펀딩 I",
    cover: coverDoge,
    status: "모집중",
    description:
      "태양광 기반 데이터센터는 전기를 무상 공급 없이 안정적 수익을 제공합니다.",
    raised: 1_020_000_000,
    goal: 3_000_000_000,
    detailImage: coverDoge,
    detailDescription:
      "태양광 기반 데이터센터는 전기를 무상 공급 없이 안정적 수익을 제공합니다. 친환경적이고 장기적인 차익 가능성이 높습니다.",
    highlight:
      "데이터센터 운영자는 커다란 계산 처리 비용이 적어 초기 투자 이후 운영 비용이 줄어듭니다.",
    longDescription:
      "이 혁신적인 프로젝트는 지속 가능한 에너지 솔루션과 최첨단 데이터센터 기술을 결합하여 장기적이고 안정적인 수익을 제공합니다.",
    minInvestment: 1_000_000,
  },
  f2: {
    id: "f2",
    title: "펀딩 II",
    cover: coverDatacenter,
    status: "모집중",
    description:
      "태양광-배터리 하이브리드 전원으로 안정적인 가동률을 확보한 데이터센터 펀딩.",
    raised: 1_350_000_000,
    goal: 3_000_000_000,
    detailImage: coverDatacenter,
    detailDescription:
      "전력 단가 변동 리스크를 줄이기 위해 태양광과 ESS를 결합했습니다. 평균 가동률 상승으로 수익 변동성을 낮추는 구조입니다.",
    highlight: "PPA/REC 등 부가 수익원 확보 목표.",
    longDescription:
      "친환경 전력 인프라와 고효율 서버 인프라를 결합해 에너지 비용을 절감하고 장기 운용 수익을 추구합니다.",
    minInvestment: 1_000_000,
  },
};
// ──────────────────────────────────────────────────────────────────────

export default async function ProductPage({
  params,
}: {
  params: { id: string };
}) {
  const id = params.id;

  // DB 붙을 때:
  // const dbItem = await getProductById(id);
  // const product = dbItem ? mapDbToFundingProduct(dbItem) : null;

  const product = MOCKS[id] ?? null;

  if (!product) return notFound();

  // ✅ 서버액션: 금액을 HttpOnly 쿠키에 저장하고, 깔끔한 URL로 이동
  async function onStart(formData: FormData) {
    "use server";
    const amount = Number(formData.get("amount") || 0);
    if (!Number.isFinite(amount) || amount <= 0) {
      throw new Error("유효한 금액을 입력해 주세요");
    }

    const draft = await createDraft({ productId: params.id, amount });

    redirect(`/products/${params.id}/payment?aid=${draft.id}`);
  }

  // FundingView 내부 폼에서 action={onStart}로 사용하게 넘겨줌
  return <FundingView product={product} onStart={onStart} />;
}
