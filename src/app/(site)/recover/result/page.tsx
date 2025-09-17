export const dynamic = "force-dynamic";

export default function RecoverIdResult({
  searchParams,
}: {
  searchParams: { name?: string; maskedId?: string };
}) {
  const name = searchParams.name || "";
  const maskedId = searchParams.maskedId || "-";

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow p-6 space-y-4 text-center">
        <h1 className="text-2xl font-bold">아이디 찾기 결과</h1>
        <p className="text-gray-700">
          {name ? <strong>{name}</strong> : "회원"}님의 아이디는{" "}
          <strong>{maskedId}</strong> 입니다.
        </p>
        <a
          href="/auth/login"
          className="mt-4 inline-block px-4 py-2 bg-blue-600 text-white rounded-lg"
        >
          로그인하러 가기
        </a>
      </div>
    </div>
  );
}
