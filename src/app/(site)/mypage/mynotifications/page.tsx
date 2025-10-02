"use client";

import { useEffect, useMemo, useState } from "react";

/* ===== 타입 ===== */
type Channel = "email" | "sms" | "push";
type Frequency = "즉시" | "매시간" | "매일" | "매주";
type QuietHours = { enabled: boolean; start: string; end: string };

type NotificationSettings = {
  channels: Record<Channel, boolean>;
  frequency: Frequency;
  marketing: boolean;
  productUpdates: boolean;
  security: boolean;
  quiet: QuietHours;
};

/* ===== Mock API (나중에 실제 API로 교체) ===== */
async function fetchSettings(): Promise<NotificationSettings> {
  // 백엔드에서 불러온다고 가정
  await sleep(200);
  return {
    channels: { email: true, sms: false, push: true },
    frequency: "즉시",
    marketing: false,
    productUpdates: true,
    security: true,
    quiet: { enabled: false, start: "22:00", end: "07:00" },
  };
}
async function saveSettings(payload: NotificationSettings) {
  await sleep(300);
  // 실제로는 POST/PUT 호출
  console.log("저장할 데이터:", payload);
  return { ok: true };
}
function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

/* ===== 페이지 ===== */
export default function MyNotificationsPage() {
  const [data, setData] = useState<NotificationSettings | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    (async () => setData(await fetchSettings()))();
  }, []);

  const dirtyText = useMemo(() => {
    if (!data) return "";
    return "변경 사항을 저장하세요.";
  }, [data]);

  if (!data) {
    return (
      <div className="py-16 text-center text-gray-500">
        알림 설정을 불러오는 중…
      </div>
    );
  }

  /* ----- 스타일 토큰 (이전 카드/보더 스타일과 통일) ----- */
  const card = "mt-6 overflow-hidden rounded-2xl border bg-white shadow-sm";
  const row =
    "grid grid-cols-[220px_1fr] items-center border-t first:border-t-0";
  const th = "px-6 py-5 text-sm font-medium text-gray-700";
  const td = "px-6 py-5";
  // const hint = "mt-1 text-xs text-gray-500";

  return (
    <>
      <h1 className="text-2xl font-extrabold">알림 설정</h1>

      <div className={card}>
        {/* 채널 선택 */}
        <div className={`${row}`}>
          <div className={th}>알림 채널</div>
          <div className={td}>
            <div className="flex flex-wrap gap-3">
              <Toggle
                label="이메일"
                checked={data.channels.email}
                onChange={(v) =>
                  setData({
                    ...data,
                    channels: { ...data.channels, email: v },
                  })
                }
              />
              <Toggle
                label="문자(SMS)"
                checked={data.channels.sms}
                onChange={(v) =>
                  setData({
                    ...data,
                    channels: { ...data.channels, sms: v },
                  })
                }
              />
            </div>
          </div>
        </div>

        {/* 저장 바 */}
        <div className="flex items-center justify-between gap-3 border-t px-6 py-4">
          <p className="text-sm text-gray-600">{dirtyText}</p>
          <button
            onClick={async () => {
              setSaving(true);
              try {
                const res = await saveSettings(data);
                if (!("ok" in res) || !res.ok) throw new Error("저장 실패");
                alert("저장되었습니다.");
              } catch {
                alert("저장 중 오류가 발생했습니다.");
              } finally {
                setSaving(false);
              }
            }}
            disabled={saving}
            className="inline-flex h-10 items-center justify-center rounded-lg bg-[#2B5FFF] px-4 text-sm font-semibold text-white hover:bg-[#1F4FFF] disabled:opacity-60"
          >
            {saving ? "저장 중…" : "저장"}
          </button>
        </div>
      </div>
    </>
  );
}

/* ===== 작은 UI 컴포넌트 ===== */
function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="inline-flex select-none items-center gap-2">
      <button
        type="button"
        aria-pressed={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 rounded-full transition ${
          checked ? "bg-[#2B5FFF]" : "bg-gray-300"
        }`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition ${
            checked ? "left-6" : "left-0.5"
          }`}
        />
      </button>
      <span className="text-sm text-gray-800">{label}</span>
    </label>
  );
}
