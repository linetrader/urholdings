// src/lib/auth.ts
export async function getSessionRole(): Promise<"admin" | "user" | null> {
  // TODO: 나중에 NextAuth나 자체 로직으로 교체
  // 지금은 테스트용으로 관리자라고 가정
  return "admin";
}
