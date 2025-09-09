"use client";

import { useCallback, useState } from "react";

/** 실제로는 서버에서 받아올 초기값 */
const INITIAL = {
  name: "김미정",
  email: "test@gmail.com (카카오)",
  phone: "010-4263-0074",
  referral: "ABCD",
};

export default function ProfilePage() {
  const [form, setForm] = useState(INITIAL);

  const saveField = useCallback(
    async (key: keyof typeof INITIAL, value: string) => {
      // 실제 API 연동 예시
      // await fetch("/api/profile", {
      //   method: "PATCH",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ [key]: value }),
      // });
      setForm((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  return (
    <>
      <h1 className="text-2xl font-extrabold">회원 정보</h1>

      <div className="mt-6 overflow-hidden rounded-2xl border bg-white shadow-sm">
        <EditableRow
          label="이름"
          value={form.name}
          onSave={(v) => saveField("name", v)}
        />

        <Divider />

        <EditableRow
          label="이메일"
          value={form.email}
          onSave={(v) => saveField("email", v)}
          inputMode="email"
          placeholder="name@example.com"
        />

        <Divider />

        <EditableRow
          label="휴대폰 번호"
          value={form.phone}
          onSave={(v) => saveField("phone", v)}
          inputMode="tel"
          placeholder="010-0000-0000"
        />

        <Divider />

        {/* 추천인 코드는 읽기 전용 + 복사 버튼만 */}
        <ReadOnlyRow
          label="추천인 코드"
          value={form.referral}
          rightExtra={
            <SmallBtn
              onClick={() => navigator.clipboard.writeText(form.referral)}
            >
              복사
            </SmallBtn>
          }
        />
      </div>
    </>
  );
}

/* ---------------- 재사용 컴포넌트 ---------------- */

function EditableRow({
  label,
  value,
  onSave,
  inputMode = "text",
  placeholder,
}: {
  label: string;
  value: string;
  onSave: (value: string) => Promise<void> | void;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  placeholder?: string;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const [saving, setSaving] = useState(false);

  if (!editing && draft !== value) {
    setDraft(value);
  }

  const handleSave = async () => {
    try {
      setSaving(true);
      await onSave(draft.trim());
      setEditing(false);
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setDraft(value);
    setEditing(false);
  };

  return (
    <div className="flex items-center px-6 py-5">
      <div className="w-36 shrink-0 text-sm font-medium text-gray-600">
        {label}
      </div>
      <div className="mx-6 h-5 w-px shrink-0 bg-gray-200" />

      <div className="flex-1">
        {editing ? (
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={placeholder}
            inputMode={inputMode}
            className="w-full max-w-md rounded-lg border px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-black/10"
            autoFocus
          />
        ) : (
          <div className="text-gray-900">{value}</div>
        )}
      </div>

      <div className="ml-4 flex items-center gap-2">
        {editing ? (
          <>
            <SmallBtn onClick={handleSave} disabled={saving}>
              {saving ? "저장중..." : "저장"}
            </SmallBtn>
            <SmallBtn onClick={handleCancel} disabled={saving}>
              취소
            </SmallBtn>
          </>
        ) : (
          <SmallBtn onClick={() => setEditing(true)}>변경</SmallBtn>
        )}
      </div>
    </div>
  );
}

function ReadOnlyRow({
  label,
  value,
  rightExtra,
}: {
  label: string;
  value: string;
  rightExtra?: React.ReactNode;
}) {
  return (
    <div className="flex items-center px-6 py-5">
      <div className="w-36 shrink-0 text-sm font-medium text-gray-600">
        {label}
      </div>
      <div className="mx-6 h-5 w-px shrink-0 bg-gray-200" />

      <div className="flex-1 text-gray-900">{value}</div>

      <div className="ml-4">{rightExtra}</div>
    </div>
  );
}

function Divider() {
  return <div className="h-px w-full bg-gray-200" />;
}

function SmallBtn({
  children,
  onClick,
  disabled,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="rounded-lg border px-3 py-1.5 text-sm font-semibold hover:bg-gray-50 disabled:opacity-60 disabled:cursor-not-allowed"
      type="button"
    >
      {children}
    </button>
  );
}
