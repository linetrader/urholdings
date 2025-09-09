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
  const hint = "mt-1 text-xs text-gray-500";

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
              <Toggle
                label="푸시 알림"
                checked={data.channels.push}
                onChange={(v) =>
                  setData({
                    ...data,
                    channels: { ...data.channels, push: v },
                  })
                }
              />
            </div>
            <p className={hint}>
              앱 설치 시 푸시 수신이 가능해요. 브라우저 권한을 허용해야 할 수도
              있어요.
            </p>
          </div>
        </div>

        {/* 빈도 */}
        <div className={`${row}`}>
          <div className={th}>알림 빈도</div>
          <div className={td}>
            <select
              value={data.frequency}
              onChange={(e) =>
                setData({ ...data, frequency: e.target.value as Frequency })
              }
              className="h-10 rounded border px-3 text-sm"
            >
              {(["즉시", "매시간", "매일", "매주"] as const).map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
            <p className={hint}>보안 알림은 항상 즉시 발송됩니다.</p>
          </div>
        </div>

        {/* 카테고리별 */}
        <div className={`${row}`}>
          <div className={th}>보안 알림</div>
          <div className={td}>
            <Toggle
              label="로그인/비밀번호 변경 등 보안 관련 알림 받기"
              checked={data.security}
              onChange={(v) => setData({ ...data, security: v })}
            />
            <p className={hint}>권장: 켜두기</p>
          </div>
        </div>

        <div className={`${row}`}>
          <div className={th}>상품/서비스 업데이트</div>
          <div className={td}>
            <Toggle
              label="신규 기능, 점검, 약관 변경 등 서비스 공지 받기"
              checked={data.productUpdates}
              onChange={(v) => setData({ ...data, productUpdates: v })}
            />
          </div>
        </div>

        <div className={`${row}`}>
          <div className={th}>마케팅 정보 수신</div>
          <div className={td}>
            <Toggle
              label="프로모션/이벤트 알림 받기"
              checked={data.marketing}
              onChange={(v) => setData({ ...data, marketing: v })}
            />
            <p className={hint}>
              언제든지 변경할 수 있으며, 수신 거부 시에도 서비스 필수 안내는
              발송될 수 있어요.
            </p>
          </div>
        </div>

        {/* 조용한 시간 */}
        <div className={`${row}`}>
          <div className={th}>조용한 시간(야간 미알림)</div>
          <div className={td}>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Toggle
                label="설정 사용"
                checked={data.quiet.enabled}
                onChange={(v) =>
                  setData({ ...data, quiet: { ...data.quiet, enabled: v } })
                }
              />
              <div className="flex items-center gap-2">
                <input
                  type="time"
                  disabled={!data.quiet.enabled}
                  value={data.quiet.start}
                  onChange={(e) =>
                    setData({
                      ...data,
                      quiet: { ...data.quiet, start: e.target.value },
                    })
                  }
                  className="h-10 rounded border px-3 text-sm disabled:bg-gray-50"
                />
                <span className="text-sm text-gray-500">~</span>
                <input
                  type="time"
                  disabled={!data.quiet.enabled}
                  value={data.quiet.end}
                  onChange={(e) =>
                    setData({
                      ...data,
                      quiet: { ...data.quiet, end: e.target.value },
                    })
                  }
                  className="h-10 rounded border px-3 text-sm disabled:bg-gray-50"
                />
              </div>
            </div>
            <p className={hint}>
              보안 알림은 조용한 시간과 상관없이 발송됩니다.
            </p>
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
              } catch (e) {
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
