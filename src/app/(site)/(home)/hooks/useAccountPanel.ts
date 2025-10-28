"use client";

import { useCallback, useEffect, useState } from "react";
import type { AccountPanelState, Me, Subscription } from "../types/home";

export function useAccountPanel(): AccountPanelState {
  const [loading, setLoading] = useState<boolean>(true);
  const [me, setMe] = useState<Me>(null);
  const [subs, setSubs] = useState<Subscription[]>([]);

  const load = useCallback(async (): Promise<void> => {
    setLoading(true);
    try {
      const r = await fetch("/api/auth/me", {
        cache: "no-store",
        credentials: "include",
      });
      const d = await r.json();

      if (r.ok && d?.ok && d?.user) {
        const name: string | undefined =
          d.user.name ||
          (typeof d.user.email === "string"
            ? d.user.email.split("@")[0]
            : undefined);

        setMe({
          id: String(d.user.id ?? d.user.userId ?? ""),
          name,
          email: d.user.email,
        });

        // 필요 시 상품 요약 fetch 로직 주입
        setSubs([]); // 현재는 비움
      } else {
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

  useEffect(() => {
    void load();
  }, [load]);

  const logout = useCallback(async (): Promise<void> => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {}
    window.location.href = "/";
  }, []);

  return {
    loading,
    me,
    subs,
    isLoggedIn: !!me,
    hasSubs: subs.length > 0,
    reload: load,
    logout,
  };
}
