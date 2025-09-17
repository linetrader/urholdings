"use client";
import { useMemo, useState } from "react";

type Tier = "I" | "II" | "III";
type Source = "user" | "admin"; // user=고객 결제, admin=관리자 지급
type Status = "active" | "revoked"; // 단순 상태 (화면용)

type Holding = {
  id: string;
  memberCode: string; // 예: M-1001
  memberName: string; // 예: 김민수
  tier: Tier; // 펀딩 I/II/III
  units: number; // 보유 수량(슬롯/구좌 등)
  source: Source; // 고객결제/관리자지급
  paidKRW?: number; // 고객결제 금액(원) - source=user일 때 주로 표시
  orderId?: string; // 주문/결제번호
  note?: string;
  status: Status;
  createdAt: string; // ISO
};

const TIER_L: Record<Tier, string> = {
  I: "펀딩 I",
  II: "펀딩 II",
  III: "펀딩 III",
};
const SRC_L: Record<Source, string> = { user: "고객결제", admin: "관리자지급" };

function n(n: number) {
  return n.toLocaleString();
}

// ---- 더미 데이터 ------------------------------------------------------------
function seed(): Holding[] {
  const now = Date.now();
  const rows: Holding[] = [
    {
      id: "1",
      memberCode: "M-1001",
      memberName: "김민수",
      tier: "I",
      units: 2,
      source: "user",
      paidKRW: 200_000,
      orderId: "ORD-001",
      status: "active",
      createdAt: new Date(now - 3600e3).toISOString(),
    },
    {
      id: "2",
      memberCode: "M-1001",
      memberName: "김민수",
      tier: "III",
      units: 1,
      source: "admin",
      status: "active",
      createdAt: new Date(now - 7200e3).toISOString(),
    },
    {
      id: "3",
      memberCode: "M-1002",
      memberName: "이서연",
      tier: "II",
      units: 3,
      source: "user",
      paidKRW: 450_000,
      orderId: "ORD-002",
      status: "active",
      createdAt: new Date(now - 5400e3).toISOString(),
    },
    {
      id: "4",
      memberCode: "M-1003",
      memberName: "박지후",
      tier: "I",
      units: 1,
      source: "admin",
      status: "active",
      createdAt: new Date(now - 9600e3).toISOString(),
    },
    {
      id: "5",
      memberCode: "M-1002",
      memberName: "이서연",
      tier: "III",
      units: 1,
      source: "user",
      paidKRW: 120_000,
      orderId: "ORD-003",
      status: "active",
      createdAt: new Date(now - 12600e3).toISOString(),
    },
  ];
  return rows;
}
// ---------------------------------------------------------------------------

export default function MemberFundingHoldings() {
  const [rows, setRows] = useState<Holding[]>(() => seed());

  // filters
  const [q, setQ] = useState("");
  const [tier, setTier] = useState<"" | Tier>("");
  const [source, setSource] = useState<"" | Source>("");

  // paging
  const [page, setPage] = useState(1);
  const pageSize = 10;

  // modal
  const [creating, setCreating] = useState(false);

  const filtered = useMemo(() => {
    const key = q.trim().toLowerCase();
    return rows.filter((r) => {
      const mQ =
        !key ||
        r.memberName.toLowerCase().includes(key) ||
        r.memberCode.toLowerCase().includes(key) ||
        r.orderId?.toLowerCase().includes(key) ||
        r.note?.toLowerCase().includes(key) ||
        r.tier.toLowerCase().includes(key);
      const mT = !tier || r.tier === tier;
      const mS = !source || r.source === source;
      return mQ && mT && mS;
    });
  }, [rows, q, tier, source]);

  // aggregates (필터 결과 기준)
  const totals = useMemo(() => {
    const byTier: Record<Tier, number> = { I: 0, II: 0, III: 0 };
    let userUnits = 0,
      adminUnits = 0,
      paidSum = 0;
    for (const r of filtered) {
      byTier[r.tier] += r.units;
      if (r.source === "user") {
        userUnits += r.units;
        if (r.paidKRW) paidSum += r.paidKRW;
      } else {
        adminUnits += r.units;
      }
    }
    return { byTier, userUnits, adminUnits, paidSum };
  }, [filtered]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const pageRows = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, page]);

  function resetPage() {
    setPage(1);
  }

  // inline 업데이트 (화면용 setState)
  function updateRow(id: string, patch: Partial<Holding>) {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  }

  function addRow(newRow: Omit<Holding, "id" | "createdAt" | "status">) {
    setRows((prev) => [
      {
        id: String((prev[0] && Number(prev[0].id) + 1) || 1),
        createdAt: new Date().toISOString(),
        status: "active",
        ...newRow,
      },
      ...prev,
    ]);
    setCreating(false);
    resetPage();
  }

  return (
    <section className="space-y-4">
      {/* Summary cards */}
      <div className="grid gap-3 sm:grid-cols-4">
        <SummaryCard
          title="총 보유(구좌)"
          value={n(totals.byTier.I + totals.byTier.II + totals.byTier.III)}
          sub={`I:${n(totals.byTier.I)} · II:${n(totals.byTier.II)} · III:${n(
            totals.byTier.III
          )}`}
        />
        <SummaryCard
          title="고객 결제 보유"
          value={n(totals.userUnits)}
          sub={`결제합계 ₩${n(totals.paidSum)}`}
        />
        <SummaryCard
          title="관리자 지급 보유"
          value={n(totals.adminUnits)}
          sub="서비스/보상 등"
        />
        <SummaryCard
          title="행 개수"
          value={n(filtered.length)}
          sub="필터 결과"
        />
      </div>

      {/* Filters / Actions */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <input
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              resetPage();
            }}
            placeholder="회원명/코드/주문번호/메모/펀딩 검색"
            className="w-72 rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2"
          />
          <select
            value={tier}
            onChange={(e) => {
              setTier((e.target.value || "") as Tier | "");
              resetPage();
            }}
            className="rounded-xl border px-3 py-2 text-sm"
          >
            <option value="">펀딩 전체</option>
            <option value="I">펀딩 I</option>
            <option value="II">펀딩 II</option>
            <option value="III">펀딩 III</option>
          </select>
          <select
            value={source}
            onChange={(e) => {
              setSource((e.target.value || "") as Source | "");
              resetPage();
            }}
            className="rounded-xl border px-3 py-2 text-sm"
          >
            <option value="">등록 주체 전체</option>
            <option value="user">고객 결제</option>
            <option value="admin">관리자 지급</option>
          </select>
        </div>

        <button
          onClick={() => setCreating(true)}
          className="rounded-xl bg-black px-4 py-2 text-sm font-medium text-white hover:opacity-90"
        >
          + 보유 추가(더미)
        </button>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border">
        <table className="min-w-full table-fixed">
          <thead className="bg-gray-50 text-left text-sm">
            <tr>
              <th className="w-24 px-4 py-3">회원코드</th>
              <th className="w-28 px-4 py-3">회원명</th>
              <th className="w-24 px-4 py-3">펀딩</th>
              <th className="w-28 px-4 py-3">보유 수량</th>
              <th className="w-36 px-4 py-3">등록 주체</th>
              <th className="w-32 px-4 py-3">결제금액</th>
              <th className="w-40 px-4 py-3">주문/메모</th>
              <th className="w-40 px-4 py-3">등록일</th>
            </tr>
          </thead>
          <tbody className="divide-y text-sm">
            {pageRows.map((r) => (
              <tr key={r.id} className="hover:bg-gray-50">
                <td className="px-4 py-3">{r.memberCode}</td>
                <td className="px-4 py-3">{r.memberName}</td>
                <td className="px-4 py-3">
                  <select
                    className="rounded-lg border px-2 py-1 text-xs"
                    value={r.tier}
                    onChange={(e) =>
                      updateRow(r.id, { tier: e.target.value as Tier })
                    }
                  >
                    <option value="I">펀딩 I</option>
                    <option value="II">펀딩 II</option>
                    <option value="III">펀딩 III</option>
                  </select>
                </td>
                <td className="px-4 py-3">
                  <input
                    type="number"
                    min={0}
                    value={r.units}
                    onChange={(e) =>
                      updateRow(r.id, { units: Number(e.target.value) || 0 })
                    }
                    className="w-24 rounded-lg border px-2 py-1 text-right text-xs"
                  />
                </td>
                <td className="px-4 py-3">
                  <span
                    className={[
                      "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
                      r.source === "user"
                        ? "bg-blue-50 text-blue-700"
                        : "bg-rose-50 text-rose-700",
                    ].join(" ")}
                  >
                    {SRC_L[r.source]}
                  </span>
                  <select
                    className="ml-2 rounded-lg border px-2 py-1 text-xs"
                    value={r.source}
                    onChange={(e) =>
                      updateRow(r.id, { source: e.target.value as Source })
                    }
                  >
                    <option value="user">고객 결제</option>
                    <option value="admin">관리자 지급</option>
                  </select>
                </td>
                <td className="px-4 py-3">
                  <input
                    type="number"
                    min={0}
                    placeholder="₩"
                    value={r.paidKRW ?? ""}
                    onChange={(e) =>
                      updateRow(r.id, {
                        paidKRW:
                          e.target.value === ""
                            ? undefined
                            : Number(e.target.value),
                      })
                    }
                    className="w-28 rounded-lg border px-2 py-1 text-right text-xs"
                  />
                </td>
                <td className="px-4 py-3">
                  <input
                    value={r.orderId ?? r.note ?? ""}
                    onChange={(e) =>
                      updateRow(r.id, {
                        orderId: e.target.value,
                        note: e.target.value,
                      })
                    }
                    placeholder="주문번호/메모"
                    className="w-36 rounded-lg border px-2 py-1 text-xs"
                  />
                </td>
                <td className="px-4 py-3">
                  {new Date(r.createdAt).toLocaleString()}
                </td>
              </tr>
            ))}

            {pageRows.length === 0 && (
              <tr>
                <td
                  className="px-4 py-12 text-center text-gray-500"
                  colSpan={8}
                >
                  표시할 보유내역이 없습니다.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600">
          총 {filtered.length}건 · {page}/{totalPages}페이지
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="rounded-xl border px-3 py-1.5 text-sm disabled:opacity-40"
          >
            이전
          </button>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="rounded-xl border px-3 py-1.5 text-sm disabled:opacity-40"
          >
            다음
          </button>
        </div>
      </div>

      {/* Create Modal (더미) */}
      {creating && (
        <CreateModal onClose={() => setCreating(false)} onCreate={addRow} />
      )}
    </section>
  );
}

function SummaryCard({
  title,
  value,
  sub,
}: {
  title: string;
  value: string;
  sub?: string;
}) {
  return (
    <div className="rounded-2xl border bg-white p-4">
      <div className="text-sm text-gray-500">{title}</div>
      <div className="mt-1 text-2xl font-semibold">{value}</div>
      {sub && <div className="mt-1 text-xs text-gray-500">{sub}</div>}
    </div>
  );
}

function CreateModal({
  onClose,
  onCreate,
}: {
  onClose: () => void;
  onCreate: (row: Omit<Holding, "id" | "createdAt" | "status">) => void;
}) {
  const [form, setForm] = useState({
    memberCode: "",
    memberName: "",
    tier: "I" as Tier,
    units: 1,
    source: "admin" as Source,
    paidKRW: "" as number | "", // "" 허용 (입력안함)
    orderId: "",
    note: "",
  });

  const canSave =
    form.memberCode.trim() && form.memberName.trim() && form.units > 0;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="absolute left-1/2 top-1/2 w-[min(720px,92vw)] -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white p-5 shadow-xl">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold">보유 추가</h2>
          <button
            onClick={onClose}
            className="rounded-lg border px-2 py-1 text-sm"
          >
            닫기
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <L label="회원코드">
            <input
              className="w-full rounded-xl border px-3 py-2 text-sm"
              value={form.memberCode}
              onChange={(e) => setForm({ ...form, memberCode: e.target.value })}
            />
          </L>
          <L label="회원명">
            <input
              className="w-full rounded-xl border px-3 py-2 text-sm"
              value={form.memberName}
              onChange={(e) => setForm({ ...form, memberName: e.target.value })}
            />
          </L>
          <L label="펀딩">
            <select
              className="w-full rounded-xl border px-3 py-2 text-sm"
              value={form.tier}
              onChange={(e) =>
                setForm({ ...form, tier: e.target.value as Tier })
              }
            >
              <option value="I">펀딩 I</option>
              <option value="II">펀딩 II</option>
              <option value="III">펀딩 III</option>
            </select>
          </L>
          <L label="보유 수량">
            <input
              type="number"
              min={1}
              className="w-full rounded-xl border px-3 py-2 text-sm"
              value={form.units}
              onChange={(e) =>
                setForm({ ...form, units: Number(e.target.value) || 0 })
              }
            />
          </L>
          <L label="등록 주체">
            <select
              className="w-full rounded-xl border px-3 py-2 text-sm"
              value={form.source}
              onChange={(e) =>
                setForm({ ...form, source: e.target.value as Source })
              }
            >
              <option value="user">고객 결제</option>
              <option value="admin">관리자 지급</option>
            </select>
          </L>
          <L label="결제금액(원)">
            <input
              type="number"
              min={0}
              placeholder="고객 결제 시 입력"
              className="w-full rounded-xl border px-3 py-2 text-sm"
              value={form.paidKRW}
              onChange={(e) =>
                setForm({
                  ...form,
                  paidKRW: e.target.value === "" ? "" : Number(e.target.value),
                })
              }
            />
          </L>
          <L label="주문번호/메모" span>
            <input
              className="w-full rounded-xl border px-3 py-2 text-sm"
              value={form.orderId}
              onChange={(e) =>
                setForm({
                  ...form,
                  orderId: e.target.value,
                  note: e.target.value,
                })
              }
            />
          </L>
        </div>

        <div className="mt-4 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="rounded-xl border px-3 py-2 text-sm"
          >
            취소
          </button>
          <button
            disabled={!canSave}
            onClick={() =>
              onCreate({
                memberCode: form.memberCode.trim(),
                memberName: form.memberName.trim(),
                tier: form.tier,
                units: form.units,
                source: form.source,
                paidKRW: form.paidKRW === "" ? undefined : Number(form.paidKRW),
                orderId: form.orderId || undefined,
                note: form.orderId || undefined,
              })
            }
            className="rounded-xl bg-black px-4 py-2 text-sm font-medium text-white disabled:opacity-40"
          >
            저장
          </button>
        </div>
      </div>
    </div>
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
