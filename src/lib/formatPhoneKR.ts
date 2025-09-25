// KR 휴대폰/지역번호 하이픈 포맷 (DB 값은 건드리지 않음)
export function formatPhoneKR(v: string): string {
  const d = (v || "").replace(/\D/g, "").slice(0, 11); // 숫자만, 최다 11자리
  if (!d) return "";

  // 02(서울) 처리
  if (d.startsWith("02")) {
    if (d.length <= 2) return d;
    if (d.length <= 5) return `${d.slice(0, 2)}-${d.slice(2)}`;
    if (d.length <= 9) return `${d.slice(0, 2)}-${d.slice(2, 5)}-${d.slice(5)}`;
    return `${d.slice(0, 2)}-${d.slice(2, 6)}-${d.slice(6)}`; // 10자리
  }

  // 휴대폰/기타(010/011/016/017/018/019 등)
  if (d.length <= 3) return d;
  if (d.length <= 7) return `${d.slice(0, 3)}-${d.slice(3)}`;
  // 10자리면 3-3-4, 11자리면 3-4-4
  const mid = d.length === 10 ? 6 : 7;
  return `${d.slice(0, 3)}-${d.slice(3, mid)}-${d.slice(mid)}`;
}
