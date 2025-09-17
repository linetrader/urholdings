// app/(legal)/marketing/page.tsx
export default function MarketingPage() {
  return (
    <article className="prose max-w-none p-4">
      <h1 className="text-lg font-semibold">마케팅 정보 수신 동의</h1>
      <p className="text-sm text-gray-500">시행일: 2025-01-01</p>

      <h2>수집 및 이용 목적</h2>
      <p>
        본인은 회사가 제공하는 이벤트, 혜택, 신규 서비스 안내 등을 위한
        마케팅/프로모션 정보 수신에 동의합니다.
      </p>

      <h2>보관 및 이용 기간</h2>
      <p>동의일로부터 회원 탈퇴 시까지 보관 및 이용됩니다.</p>

      <h2>거부 권리</h2>
      <p>
        귀하는 언제든지 동의를 거부하거나 철회할 수 있으며, 거부해도 기본 서비스
        이용에는 제한이 없습니다.
      </p>
    </article>
  );
}
