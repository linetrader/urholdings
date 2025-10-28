// src/components/ConfirmDialog.tsx
"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Props = {
  open: boolean;
  title: string;
  message: ReactNode; // 문자열/JSX 모두 OK
  cancelText?: string;
  confirmText?: string;
  confirmLoading?: boolean; // 확인 중 상태 표시용
  onCancel: () => void;
  onConfirm: () => void;
  dismissOnBackdrop?: boolean; // 바깥 클릭 닫기 (기본 true)
};

function ConfirmDialogComponent({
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

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
      if (e.key === "Tab") {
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
      <div
        className="absolute inset-0 bg-black/50"
        onClick={dismissOnBackdrop ? onCancel : undefined}
      />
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

        <div className="mt-2 whitespace-pre-line text-sm leading-relaxed text-gray-600">
          {message}
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <button
            ref={cancelBtnRef}
            onClick={onCancel}
            className="h-10 rounded-xl bg-gray-100 font-medium text-gray-900 hover:bg-gray-200"
            disabled={confirmLoading}
          >
            {cancelText}
          </button>
          <button
            onClick={onConfirm}
            disabled={confirmLoading}
            className="h-10 rounded-xl bg-blue-600 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
          >
            {confirmLoading ? "요청 중..." : confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}

// 기본 내보내기
export default ConfirmDialogComponent;

// 이름 내보내기도 유지(기존 코드 호환)
export { ConfirmDialogComponent as ConfirmDialog };
