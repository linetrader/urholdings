"use client";

import { useRouter } from "next/navigation";

export default function ButtonRow({
  accountNumber,
}: {
  accountNumber: string;
}) {
  const router = useRouter();

  const copyAccountNumber = () => {
    navigator.clipboard.writeText(accountNumber);
    alert("계좌번호가 복사되었습니다.");
  };

  return (
    <div className="flex gap-4">
      <button
        onClick={() => router.push("/dashboard")}
        className="flex-1 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 text-lg transition"
      >
        대시보드로 이동
      </button>
      <button
        onClick={copyAccountNumber}
        className="flex-1 py-4 bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200 text-lg transition"
      >
        계좌번호 다시 복사
      </button>
    </div>
  );
}
