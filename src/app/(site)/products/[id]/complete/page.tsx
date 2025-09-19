// src/app/(site)/products/[id]/complete/page.tsx
import { cookies } from "next/headers";
import { getProductById } from "@/lib/db";
import ButtonRow from "../components/ButtonRow";
import CopyButton from "../components/CopyButton";

export const dynamic = "force-dynamic";

export default async function CompletePage({
  params,
}: {
  params: { id: string };
}) {
  const store = await cookies();
  const raw = store.get("completePayload")?.value;

  let amount = 0;
  let productKey = params.id; // 쿠키에 id가 오든 name이 오든 대응
  let contractNumber = "";
  let completedAt = "";

  if (raw) {
    try {
      const data = JSON.parse(decodeURIComponent(raw));
      amount = Number(data.amount) || 0;
      productKey = String(data.product || productKey);
      contractNumber = String(data.contractNumber || "");
      completedAt = String(data.completedAt || "");
    } catch {}
  }

  // ✅ id → 실제 상품명으로 매핑 (id가 아니면 그대로 사용)
  const dbProd = await getProductById(productKey);
  const productName = dbProd?.name ?? productKey;

  const bankName = "국민은행";
  const accountHolder = "김명한";
  const accountNumber = "123456-78-901234";

  return (
    <div className="min-h-screen p-6 flex justify-center">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl p-10 space-y-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 ring-1 ring-emerald-100">
          <svg
            viewBox="0 0 24 24"
            aria-hidden
            className="h-7 w-7 text-emerald-600"
          >
            <path
              fill="currentColor"
              d="M9 16.2l-3.5-3.5a1 1 0 10-1.4 1.4l4.2 4.2a1 1 0 001.4 0l10-10a1 1 0 10-1.4-1.4L9 16.2z"
            />
          </svg>
        </div>

        <div className="text-center space-y-3">
          <h1 className="text-3xl font-bold text-green-600 leading-snug">
            투자조합 계약이 완료되었습니다!
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            계약서가 이메일로 발송되었습니다.
          </p>
        </div>

        <div className="space-y-6">
          <h2 className="text-2xl font-semibold border-b pb-3 leading-snug">
            계약 정보
          </h2>
          <div className="space-y-2 text-gray-700 text-lg leading-relaxed">
            <p>
              <span className="font-medium">계약 번호:</span>{" "}
              {contractNumber || "-"}
            </p>
            <p>
              <span className="font-medium">투자 상품:</span>{" "}
              {productName || "-"}
            </p>
            <p>
              <span className="font-medium">투자 금액:</span> ₩
              {Number.isFinite(amount) ? amount.toLocaleString() : "0"}
            </p>
            <p>
              <span className="font-medium">계약 완료:</span>{" "}
              {completedAt || "-"}
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-2xl font-semibold border-b pb-3 leading-snug">
            투자금 입금 계좌 정보
          </h2>
          <div className="space-y-2 text-gray-700 text-lg leading-relaxed">
            <p>
              <span className="font-medium">은행명:</span> {bankName}
            </p>
            <p>
              <span className="font-medium">예금주:</span> {accountHolder}
            </p>
            <div className="flex items-center justify-between">
              <p>
                <span className="font-medium">계좌번호:</span> {accountNumber}
              </p>
              <CopyButton text={accountNumber} />
            </div>
            <p className="text-red-500 text-base mt-2 leading-relaxed">
              ⚠️ 위 계좌로 투자금을 입금해주세요. 입금 후 투자가 확정됩니다.
            </p>
          </div>
        </div>

        <ButtonRow accountNumber={accountNumber} />
      </div>
    </div>
  );
}
