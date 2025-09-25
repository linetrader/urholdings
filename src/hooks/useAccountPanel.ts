"use client";
/**
 * 홈 우측 패널(로그인 상태, 내 상품 요약)을 위한 공용 훅
 * - /api/auth/me 로 로그인 상태 조회
 * - /api/products/my-brief 로 가입 상품 요약 조회(없으면 빈 배열)
 * - logout() 호출 시 전체 새로고침
 */

import { useCallback, useEffect, useState } from "react";

type Me = { id: string; name?: string; email?: string } | null;
type Sub = { id: string; name: string; principal?: number; profit?: number };

export function useAccountPanel() {
  // 로딩 여부
  const [loading, setLoading] = useState(true);
  // 사용자 정보(null=비로그인)
  const [me, setMe] = useState<Me>(null);
  // 내 가입 상품 요약
  const [subs, setSubs] = useState<Sub[]>([]);

  /**
   * 서버에서 현재 로그인 상태 및 가입 상품 조회
   */
  const load = useCallback(async () => {
    setLoading(true);
    try {
      // 1) 로그인 상태 확인
      const r = await fetch("/api/auth/me", {
        cache: "no-store",
        credentials: "include",
      });
      const d = await r.json();

      if (r.ok && d?.ok && d?.user) {
        // 이름 없으면 이메일 아이디로 대체
        const name =
          d.user.name ||
          (typeof d.user.email === "string"
            ? d.user.email.split("@")[0]
            : undefined);

        setMe({
          id: String(d.user.id ?? d.user.userId ?? ""),
          name,
          email: d.user.email,
        });

        // 2) 내 가입 상품 요약
        const rp = await fetch("/api/products/my-brief", {
          cache: "no-store",
          credentials: "include",
        }).catch(() => null);

        if (rp && rp.ok) {
          const dp = await rp.json();
          setSubs(Array.isArray(dp?.items) ? dp.items : []);
        } else {
          setSubs([]);
        }
      } else {
        // 비로그인 처리
        setMe(null);
        setSubs([]);
      }
    } catch {
      setMe(null);
      setSubs([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // 마운트 시 1회 조회
  useEffect(() => {
    load();
  }, [load]);

  /**
   * 로그아웃 후 전체 새로고침(헤더/본문 동기화)
   */
  const logout = useCallback(async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {}
    window.location.href = "/";
  }, []);

  return {
    loading, // true면 스켈레톤 렌더
    me, // null이면 비로그인
    subs, // 가입 상품 요약 배열
    isLoggedIn: !!me,
    hasSubs: subs.length > 0,
    reload: load, // 필요 시 강제 갱신
    logout, // 로그아웃 핸들러
  };
}
