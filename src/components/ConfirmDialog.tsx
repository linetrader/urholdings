// src/components/ui/ConfirmDialog.tsx
"use client";

import { useEffect, useRef } from "react";

type Props = {
  open: boolean;
  title: string;
  message: React.ReactNode; // 문자열/JSX 모두 OK
  cancelText?: string;
  confirmText?: string;
  confirmLoading?: boolean; // 확인 중 상태 표시용
  onCancel: () => void;
  onConfirm: () => void;
  dismissOnBackdrop?: boolean; // 바깥 클릭 닫기 (기본 true)
};

export function ConfirmDialog({
  open,
  title,
  message,
  cancelText = "취소",
  confirmText = "확인",
  confirmLoading = false,
  onCancel,
  onConfirm,
  dismissOnBackdrop = true,
}: Props) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const cancelBtnRef = useRef<HTMLButtonElement | null>(null);
  const prevFocusedRef = useRef<HTMLElement | null>(null);

  // ESC, 스크롤 잠금, 포커스 트랩
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
      if (e.key === "Tab") {
        // focus trap
        const root = dialogRef.current;
        if (!root) return;
        const focusables = root.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          last.focus();
          e.preventDefault();
        } else if (!e.shiftKey && document.activeElement === last) {
          first.focus();
          e.preventDefault();
        }
      }
    };

    prevFocusedRef.current = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    // 초기 포커스
    setTimeout(() => cancelBtnRef.current?.focus(), 0);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      prevFocusedRef.current?.focus?.();
    };
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={dismissOnBackdrop ? onCancel : undefined}
      />
      {/* Dialog */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-dialog-title"
        className="relative w-[88vw] max-w-[360px] rounded-2xl bg-white p-5 shadow-2xl ring-1 ring-black/5"
        onClick={(e) => e.stopPropagation()}
      >
        <h3
          id="confirm-dialog-title"
          className="text-base font-semibold text-gray-900"
        >
          {title}
        </h3>

        {/* 메시지 */}
        <div className="mt-2 text-sm text-gray-600 leading-relaxed whitespace-pre-line">
          {message}
        </div>

        {/* 버튼들 */}
        <div className="mt-5 grid grid-cols-2 gap-3">
          <button
            ref={cancelBtnRef}
            onClick={onCancel}
            className="h-10 rounded-xl bg-gray-100 text-gray-900 font-medium hover:bg-gray-200"
            disabled={confirmLoading}
          >
            {cancelText}
          </button>
          <button
            onClick={onConfirm}
            disabled={confirmLoading}
            className="h-10 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:opacity-60"
          >
            {confirmLoading ? "요청 중..." : confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
