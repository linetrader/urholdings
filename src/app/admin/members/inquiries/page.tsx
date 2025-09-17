// components/Users/InquiryList.tsx
"use client";
import { useMemo, useState } from "react";

type InquiryStatus = "new" | "in_progress" | "done";

type Inquiry = {
  id: string;
  name: string;
  phone?: string;
  email?: string;
  title: string;
  message: string;
  createdAt: string; // ISO
  status: InquiryStatus;
};

const STATUS_LABEL: Record<InquiryStatus, string> = {
  new: "신규",
  in_progress: "처리중",
  done: "완료",
};

// -------------------- 더미 데이터 --------------------
function makeDummy(): Inquiry[] {
  const now = Date.now();
  const rows: Inquiry[] = [];
  for (let i = 1; i <= 27; i++) {
    rows.push({
      id: String(i),
      name: ["김민수", "이서연", "박지후", "최아린", "정현우"][i % 5],
      phone: `010-12${(30 + i).toString().padStart(2, "0")}-${(4000 + i)
        .toString()
        .padStart(4, "0")}`,
      email: `user${i}@example.com`,
      title: ["제휴 문의", "결제 오류", "계정 관련", "환불 요청", "기타 문의"][
        i % 5
      ],
      message:
        "안녕하세요. 테스트 문의입니다. 실제 API 연동 전까지는 더미 데이터로 표시돼요.",
      createdAt: new Date(now - i * 86400000).toISOString(),
      status: (["new", "in_progress", "done"] as InquiryStatus[])[i % 3],
    });
  }
  return rows;
}
// ---------------------------------------------------

export default function InquiryList() {
  const [rows, setRows] = useState<Inquiry[]>(() => makeDummy());
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<"" | InquiryStatus>("");
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const [openId, setOpenId] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);

  const filtered = useMemo(() => {
    const n = q.trim().toLowerCase();
    return rows.filter((r) => {
      const matchQ =
        !n ||
        r.name.toLowerCase().includes(n) ||
        r.email?.toLowerCase().includes(n) ||
        r.title.toLowerCase().includes(n) ||
        r.message.toLowerCase().includes(n) ||
        r.phone?.toLowerCase().includes(n);
      const matchStatus = !status || r.status === status;
      return matchQ && matchStatus;
    });
  }, [rows, q, status]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const pageRows = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, page]);

  function resetPage() {
    setPage(1);
  }

  function addInquiry(newRow: Omit<Inquiry, "id" | "createdAt" | "status">) {
    setRows((prev) => [
      {
        id: String(prev.length ? Number(prev[0].id) + 1 : 1),
        createdAt: new Date().toISOString(),
        status: "new",
        ...newRow,
      },
      ...prev,
    ]);
    setCreating(false);
    resetPage();
  }

  function updateStatus(id: string, s: InquiryStatus) {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, status: s } : r)));
  }

  return (
    <section className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-2">
          <input
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              resetPage();
            }}
            placeholder="이름/이메일/전화/제목/내용 검색"
            className="w-72 rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2"
          />
          <select
            value={status}
            onChange={(e) => {
              setStatus((e.target.value || "") as InquiryStatus | "");
              resetPage();
            }}
            className="rounded-xl border px-3 py-2 text-sm"
          >
            <option value="">상태 전체</option>
            <option value="new">신규</option>
            <option value="in_progress">처리중</option>
            <option value="done">완료</option>
          </select>
        </div>

        <button
          onClick={() => setCreating(true)}
          className="rounded-xl bg-black px-4 py-2 text-sm font-medium text-white hover:opacity-90"
        >
          + 새 문의 등록(더미)
        </button>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border">
        <table className="min-w-full table-fixed">
          <thead className="bg-gray-50 text-left text-sm">
            <tr>
              <th className="w-16 px-4 py-3">ID</th>
              <th className="w-32 px-4 py-3">이름</th>
              <th className="w-40 px-4 py-3">연락처</th>
              <th className="w-56 px-4 py-3">이메일</th>
              <th className="px-4 py-3">제목</th>
              <th className="w-28 px-4 py-3">상태</th>
              <th className="w-40 px-4 py-3">문의일</th>
            </tr>
          </thead>
          <tbody className="divide-y text-sm">
            {pageRows.map((r) => (
              <tr
                key={r.id}
                className="hover:bg-gray-50 cursor-pointer"
                onClick={() => setOpenId(r.id)}
              >
                <td className="px-4 py-3">{r.id}</td>
                <td className="px-4 py-3">{r.name}</td>
                <td className="px-4 py-3">{r.phone ?? "-"}</td>
                <td className="px-4 py-3">{r.email ?? "-"}</td>
                <td className="px-4 py-3 truncate">{r.title}</td>
                <td className="px-4 py-3">
                  <span
                    className={[
                      "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
                      r.status === "new" && "bg-blue-50 text-blue-700",
                      r.status === "in_progress" &&
                        "bg-amber-50 text-amber-700",
                      r.status === "done" && "bg-emerald-50 text-emerald-700",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    {STATUS_LABEL[r.status]}
                  </span>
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
                  colSpan={7}
                >
                  표시할 문의가 없습니다.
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

      {/* Detail Modal */}
      {openId && (
        <DetailModal
          row={rows.find((r) => r.id === openId)!}
          onClose={() => setOpenId(null)}
          onUpdateStatus={updateStatus}
        />
      )}

      {/* Create Modal (dummy) */}
      {creating && (
        <CreateModal
          onClose={() => setCreating(false)}
          onCreate={(data) => addInquiry(data)}
        />
      )}
    </section>
  );
}

function ModalShell({
  title,
  children,
  onClose,
}: {
  title: string;
  children: React.ReactNode;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50">
      <div
        className="absolute inset-0 bg-black/30"
        onClick={onClose}
        aria-hidden
      />
      <div className="absolute left-1/2 top-1/2 w-[min(720px,92vw)] -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white p-5 shadow-xl">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold">{title}</h2>
          <button
            onClick={onClose}
            className="rounded-lg border px-2 py-1 text-sm"
          >
            닫기
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function DetailModal({
  row,
  onClose,
  onUpdateStatus,
}: {
  row: Inquiry;
  onClose: () => void;
  onUpdateStatus: (id: string, s: InquiryStatus) => void;
}) {
  return (
    <ModalShell title={`문의 상세 #${row.id}`} onClose={onClose}>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Field label="이름" value={row.name} />
        <Field label="연락처" value={row.phone ?? "-"} />
        <Field label="이메일" value={row.email ?? "-"} />
        <Field
          label="상태"
          value={
            <select
              className="w-full rounded-xl border px-3 py-2 text-sm"
              value={row.status}
              onChange={(e) =>
                onUpdateStatus(row.id, e.target.value as InquiryStatus)
              }
            >
              <option value="new">신규</option>
              <option value="in_progress">처리중</option>
              <option value="done">완료</option>
            </select>
          }
        />
        <Field
          label="문의일"
          value={new Date(row.createdAt).toLocaleString()}
        />
        <div className="sm:col-span-2">
          <div className="mb-1 text-sm text-gray-500">제목</div>
          <div className="rounded-xl border px-3 py-2 text-sm">{row.title}</div>
        </div>
        <div className="sm:col-span-2">
          <div className="mb-1 text-sm text-gray-500">내용</div>
          <div className="rounded-xl border px-3 py-2 text-sm whitespace-pre-wrap">
            {row.message}
          </div>
        </div>
      </div>
    </ModalShell>
  );
}

function CreateModal({
  onClose,
  onCreate,
}: {
  onClose: () => void;
  onCreate: (data: Omit<Inquiry, "id" | "createdAt" | "status">) => void;
}) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    title: "",
    message: "",
  });
  const canSave =
    form.name.trim() &&
    (form.phone.trim() || form.email.trim()) &&
    form.title.trim();

  return (
    <ModalShell title="새 문의 등록(더미)" onClose={onClose}>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Input
          label="이름"
          value={form.name}
          onChange={(v) => setForm({ ...form, name: v })}
        />
        <Input
          label="연락처"
          value={form.phone}
          onChange={(v) => setForm({ ...form, phone: v })}
        />
        <Input
          label="이메일"
          value={form.email}
          onChange={(v) => setForm({ ...form, email: v })}
        />
        <Input
          label="제목"
          value={form.title}
          onChange={(v) => setForm({ ...form, title: v })}
        />
        <div className="sm:col-span-2">
          <div className="mb-1 text-sm text-gray-500">내용</div>
          <textarea
            className="h-28 w-full resize-none rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />
        </div>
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
              name: form.name.trim(),
              phone: form.phone.trim() || undefined,
              email: form.email.trim() || undefined,
              title: form.title.trim(),
              message: form.message.trim(),
            })
          }
          className="rounded-xl bg-black px-4 py-2 text-sm font-medium text-white disabled:opacity-40"
        >
          저장
        </button>
      </div>
    </ModalShell>
  );
}

function Field({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <div className="mb-1 text-sm text-gray-500">{label}</div>
      {typeof value === "string" ? (
        <div className="rounded-xl border px-3 py-2 text-sm">{value}</div>
      ) : (
        value
      )}
    </div>
  );
}

function Input({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <div className="mb-1 text-sm text-gray-500">{label}</div>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2"
      />
    </div>
  );
}
