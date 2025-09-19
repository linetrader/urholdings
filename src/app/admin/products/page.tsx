// src/components/Products/ProductCreateForm.tsx
"use client";

import { useMemo, useRef, useState } from "react";

type Tier = "I" | "II" | "III" | "none";
type Status = "draft" | "active" | "hidden";

type ProductPayload = {
  name: string;
  sku?: string;
  tier: Tier; // 펀딩 I/II/III 연계 (없으면 none)
  priceKRW: number; // 판매가(원)
  allowUserPurchase: boolean; // 고객 직접 결제 허용
  allowAdminGrant: boolean; // 관리자 지급 가능
  maxPerUser?: number; // 1인 최대 수량
  stock?: number; // 재고(선택)
  saleStartAt?: string; // yyyy-MM-ddTHH:mm
  saleEndAt?: string;
  shortDesc?: string;
  description?: string;
  benefits: string[]; // 혜택 태그
  images: File[]; // 업로드 이미지(로컬 미리보기만)
  status: Status;
};

const tierLabel: Record<Tier, string> = {
  none: "없음",
  I: "펀딩 I",
  II: "펀딩 II",
  III: "펀딩 III",
};

export default function ProductCreateForm() {
  const [form, setForm] = useState<ProductPayload>({
    name: "",
    sku: "",
    tier: "none",
    priceKRW: 0,
    allowUserPurchase: true,
    allowAdminGrant: true,
    maxPerUser: 1,
    stock: undefined,
    saleStartAt: "",
    saleEndAt: "",
    shortDesc: "",
    description: "",
    benefits: [],
    images: [],
    status: "draft",
  });

  const [saving, setSaving] = useState(false);
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [benefitInput, setBenefitInput] = useState("");

  const canSave = useMemo(() => {
    if (!form.name.trim()) return false;
    if (form.priceKRW < 0) return false;
    if (!form.allowUserPurchase && !form.allowAdminGrant) return false;
    if (form.saleStartAt && form.saleEndAt && form.saleStartAt > form.saleEndAt)
      return false;
    return true;
  }, [form]);

  function addBenefitsFromInput() {
    const raw = benefitInput.trim();
    if (!raw) return;
    const bits = Array.from(
      new Set([
        ...form.benefits,
        ...raw
          .split(/[,\n]/)
          .map((s) => s.trim())
          .filter(Boolean),
      ])
    );
    setForm((f) => ({ ...f, benefits: bits }));
    setBenefitInput("");
  }

  function removeBenefit(b: string) {
    setForm((f) => ({ ...f, benefits: f.benefits.filter((x) => x !== b) }));
  }

  function onPickFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    setForm((f) => ({ ...f, images: [...f.images, ...Array.from(files)] }));
  }

  function removeImage(idx: number) {
    setForm((f) => ({ ...f, images: f.images.filter((_, i) => i !== idx) }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSave) return;
    setSaving(true);

    // 👉 여기서 서버 POST로 연결하면 됨.
    // const fd = new FormData();
    // Object.entries({ ...form, images: undefined }).forEach(([k, v]) => fd.append(k, String(v ?? "")));
    // form.images.forEach((file) => fd.append("images", file));
    // await fetch("/api/admin/products", { method: "POST", body: fd });

    // 화면용 더미 동작
    alert("더미 저장 완료 (서버 연결 전). 콘솔에서 페이로드 확인하세요.");
    // eslint-disable-next-line no-console
    console.log("Product payload (dummy):", form);

    setSaving(false);
  }

  function resetAll() {
    setForm({
      name: "",
      sku: "",
      tier: "none",
      priceKRW: 0,
      allowUserPurchase: true,
      allowAdminGrant: true,
      maxPerUser: 1,
      stock: undefined,
      saleStartAt: "",
      saleEndAt: "",
      shortDesc: "",
      description: "",
      benefits: [],
      images: [],
      status: "draft",
    });
    setBenefitInput("");
    fileRef.current?.value && (fileRef.current.value = "");
  }

  // 미리보기용 코드
  const preview = useMemo(
    () => ({
      name: form.name || "(미입력)",
      price: new Intl.NumberFormat().format(form.priceKRW),
      tier: tierLabel[form.tier],
      flags: [
        form.allowUserPurchase ? "고객결제 허용" : "",
        form.allowAdminGrant ? "관리자지급 허용" : "",
        form.status === "draft"
          ? "드래프트"
          : form.status === "hidden"
          ? "비공개"
          : "판매중",
      ]
        .filter(Boolean)
        .join(" · "),
    }),
    [form]
  );

  return (
    <form onSubmit={onSubmit} className="grid gap-6 lg:grid-cols-[1fr_360px]">
      {/* 왼쪽: 입력 */}
      <div className="space-y-6">
        {/* 기본 정보 */}
        <section className="rounded-2xl border bg-white p-5">
          <h2 className="mb-4 text-lg font-semibold">기본 정보</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <L label="상품명 *" span>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="예) 프리미엄 멤버십"
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2"
              />
            </L>
            <L label="SKU (선택)">
              <input
                value={form.sku}
                onChange={(e) => setForm({ ...form, sku: e.target.value })}
                placeholder="예) P-0001"
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2"
              />
            </L>
            <L label="펀딩 연계">
              <select
                value={form.tier}
                onChange={(e) =>
                  setForm({ ...form, tier: e.target.value as Tier })
                }
                className="w-full rounded-xl border px-3 py-2 text-sm"
              >
                <option value="none">없음</option>
                <option value="I">펀딩 I</option>
                <option value="II">펀딩 II</option>
                <option value="III">펀딩 III</option>
              </select>
            </L>
            <L label="판매 상태">
              <select
                value={form.status}
                onChange={(e) =>
                  setForm({ ...form, status: e.target.value as Status })
                }
                className="w-full rounded-xl border px-3 py-2 text-sm"
              >
                <option value="draft">드래프트</option>
                <option value="active">판매중</option>
                <option value="hidden">비공개</option>
              </select>
            </L>
            <L label="판매가(원)">
              <input
                type="number"
                min={0}
                value={form.priceKRW}
                onChange={(e) =>
                  setForm({ ...form, priceKRW: Number(e.target.value) || 0 })
                }
                className="w-full rounded-xl border px-3 py-2 text-sm text-right"
              />
            </L>
            <L label="1인 최대 수량 (선택)">
              <input
                type="number"
                min={1}
                value={form.maxPerUser ?? ""}
                onChange={(e) =>
                  setForm({
                    ...form,
                    maxPerUser: e.target.value
                      ? Number(e.target.value)
                      : undefined,
                  })
                }
                className="w-full rounded-xl border px-3 py-2 text-sm text-right"
              />
            </L>
            <L label="재고 (선택)">
              <input
                type="number"
                min={0}
                value={form.stock ?? ""}
                onChange={(e) =>
                  setForm({
                    ...form,
                    stock: e.target.value ? Number(e.target.value) : undefined,
                  })
                }
                className="w-full rounded-xl border px-3 py-2 text-sm text-right"
              />
            </L>
            <L label="판매 시작 (선택)">
              <input
                type="datetime-local"
                value={form.saleStartAt}
                onChange={(e) =>
                  setForm({ ...form, saleStartAt: e.target.value })
                }
                className="w-full rounded-xl border px-3 py-2 text-sm"
              />
            </L>
            <L label="판매 종료 (선택)">
              <input
                type="datetime-local"
                value={form.saleEndAt}
                onChange={(e) =>
                  setForm({ ...form, saleEndAt: e.target.value })
                }
                className="w-full rounded-xl border px-3 py-2 text-sm"
              />
            </L>
            <L label="고객 결제 허용">
              <SelectBool
                value={form.allowUserPurchase}
                onChange={(v) => setForm({ ...form, allowUserPurchase: v })}
              />
            </L>
            <L label="관리자 지급 허용">
              <SelectBool
                value={form.allowAdminGrant}
                onChange={(v) => setForm({ ...form, allowAdminGrant: v })}
              />
            </L>
            <L label="짧은 설명" span>
              <input
                value={form.shortDesc}
                onChange={(e) =>
                  setForm({ ...form, shortDesc: e.target.value })
                }
                placeholder="목록에서 보일 간단 설명"
                className="w-full rounded-xl border px-3 py-2 text-sm"
              />
            </L>
            <L label="상세 설명" span>
              <textarea
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                placeholder="상품 상세"
                className="h-32 w-full resize-y rounded-xl border px-3 py-2 text-sm"
              />
            </L>
          </div>
        </section>

        {/* 혜택 / 태그 */}
        <section className="rounded-2xl border bg-white p-5">
          <h2 className="mb-4 text-lg font-semibold">혜택(태그)</h2>
          <div className="flex gap-2">
            <input
              value={benefitInput}
              onChange={(e) => setBenefitInput(e.target.value)}
              onKeyDown={(e) =>
                e.key === "Enter" &&
                (e.preventDefault(), addBenefitsFromInput())
              }
              placeholder="쉼표(,)로 여러 개 입력"
              className="w-72 rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2"
            />
            <button
              type="button"
              onClick={addBenefitsFromInput}
              className="rounded-xl border px-3 py-2 text-sm"
            >
              추가
            </button>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {form.benefits.map((b) => (
              <span
                key={b}
                className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs"
              >
                {b}
                <button
                  type="button"
                  onClick={() => removeBenefit(b)}
                  className="opacity-60 hover:opacity-100"
                >
                  ✕
                </button>
              </span>
            ))}
            {form.benefits.length === 0 && (
              <span className="text-sm text-gray-500">
                등록된 혜택이 없습니다.
              </span>
            )}
          </div>
        </section>

        {/* 액션 */}
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={resetAll}
            className="rounded-xl border px-4 py-2 text-sm"
          >
            초기화
          </button>
          <button
            type="submit"
            disabled={!canSave || saving}
            className="rounded-xl bg-black px-4 py-2 text-sm font-medium text-white disabled:opacity-40"
          >
            {saving ? "저장 중..." : "저장(더미)"}
          </button>
        </div>
      </div>

      {/* 오른쪽: 이미지 & 미리보기 */}
      <aside className="space-y-6">
        <section className="rounded-2xl border bg-white p-5">
          <h2 className="mb-4 text-lg font-semibold">이미지</h2>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            multiple
            onChange={(e) => onPickFiles(e.target.files)}
            className="block w-full text-sm"
          />
          <div className="mt-3 grid grid-cols-3 gap-3">
            {form.images.map((file, idx) => {
              const url = URL.createObjectURL(file);
              return (
                <div
                  key={idx}
                  className="relative overflow-hidden rounded-xl border"
                >
                  <img src={url} alt="" className="h-24 w-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removeImage(idx)}
                    className="absolute right-1 top-1 rounded bg-black/60 px-1.5 py-0.5 text-[10px] text-white"
                  >
                    삭제
                  </button>
                </div>
              );
            })}
          </div>
          {form.images.length === 0 && (
            <p className="text-sm text-gray-500">
              이미지를 선택하세요. (여러 장 가능)
            </p>
          )}
        </section>

        <section className="rounded-2xl border bg-white p-5">
          <h2 className="mb-2 text-lg font-semibold">미리보기</h2>
          <div className="rounded-xl border p-4">
            <div className="text-sm text-gray-500">{preview.flags}</div>
            <div className="mt-1 text-lg font-semibold">{preview.name}</div>
            <div className="text-sm text-gray-600">
              {preview.tier !== "없음" && (
                <span className="mr-1">[{preview.tier}]</span>
              )}
              ₩{preview.price}
            </div>
            {form.shortDesc && (
              <div className="mt-2 text-sm">{form.shortDesc}</div>
            )}
            {form.benefits.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1">
                {form.benefits.map((b) => (
                  <span
                    key={b}
                    className="rounded-full border px-2 py-0.5 text-[11px]"
                  >
                    {b}
                  </span>
                ))}
              </div>
            )}
          </div>
        </section>
      </aside>
    </form>
  );
}

function L({
  label,
  children,
  span,
}: {
  label: string;
  children: React.ReactNode;
  span?: boolean;
}) {
  return (
    <div className={span ? "sm:col-span-2" : ""}>
      <div className="mb-1 text-sm text-gray-500">{label}</div>
      {children}
    </div>
  );
}

function SelectBool({
  value,
  onChange,
}: {
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <select
      value={String(value)}
      onChange={(e) => onChange(e.target.value === "true")}
      className="w-full rounded-xl border px-3 py-2 text-sm"
    >
      <option value="true">예</option>
      <option value="false">아니오</option>
    </select>
  );
}
