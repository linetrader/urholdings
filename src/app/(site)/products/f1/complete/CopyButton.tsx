"use client";

export default function CopyButton({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const copy = () => {
    navigator.clipboard.writeText(text);
    alert("계좌번호가 복사되었습니다.");
  };

  return (
    <button
      onClick={copy}
      className={
        "px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium " +
        className
      }
      aria-label="계좌번호 복사"
    >
      복사
    </button>
  );
}
