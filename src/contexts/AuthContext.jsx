"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { api } from "@/lib/api/client";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
	const [adminUser, setAdminUser] = useState(null);
	const [loading, setLoading] = useState(true);

  const fetchMe = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/api/admin/auth/me`, {
        credentials: "include",
        cache: "no-store",
      });
      
      if (res.ok) {
        const json = await res.json();
        setAdminUser(json?.user || null);
      } else {
        setAdminUser(null);
      }
    } catch {
      setAdminUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

	useEffect(() => {
		fetchMe();
	}, [fetchMe]);

  const login = useCallback(async (id, password) => {
    console.log("🔐 AuthContext 로그인 시도:", id);
    
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/api/admin/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: "include",
        body: JSON.stringify({ id, password }),
      });
      
      if (res.ok) {
        const json = await res.json();
        console.log("✅ AuthContext 로그인 응답:", json);
        console.log("🔄 AuthContext fetchMe 호출");
        await fetchMe();
      } else {
        console.error("❌ AuthContext 로그인 실패:", res.status);
        throw new Error("로그인에 실패했습니다.");
      }
    } catch (error) {
      console.error("❌ AuthContext 로그인 에러:", error);
      throw error;
    }
  }, [fetchMe]);

  const logout = useCallback(async () => {
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/api/admin/auth/logout`, {
        method: 'POST',
        credentials: "include",
      });
    } catch (error) {
      console.error("❌ AuthContext 로그아웃 에러:", error);
    } finally {
      setAdminUser(null);
    }
  }, []);

	const value = useMemo(() => ({ adminUser, loading, isAuthenticated: !!adminUser, login, logout, refresh: fetchMe }), [adminUser, loading, login, logout, fetchMe]);

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
	return useContext(AuthContext);
}
