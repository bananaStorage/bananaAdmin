"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";

const MOCK = process.env.NEXT_PUBLIC_AUTH_MOCK === "true";

export default function AdminGuard({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const [ok, setOk] = useState(false);

  useEffect(() => {
    if (MOCK) {
      setOk(true);
      return;
    }

    const verify = async () => {
      try {
        console.log("🔐 AdminGuard 인증 검증 시작");
        
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/api/admin/auth/verify`, {
          credentials: "include",
          cache: "no-store",
        });
        
        if (res.ok) {
          console.log("✅ AdminGuard 인증 검증 성공");
          setOk(true);
        } else {
          console.error("❌ AdminGuard 인증 검증 실패:", res.status);
          const redirect = pathname || "/admin/dashboard";
          console.log("🚫 검증 실패, 로그인으로 리다이렉트:", redirect);
          router.replace(`/public/login?redirect=${encodeURIComponent(redirect)}`);
        }
      } catch (error) {
        console.error("❌ AdminGuard 인증 검증 에러:", error);
        const redirect = pathname || "/admin/dashboard";
        console.log("🚫 검증 에러, 로그인으로 리다이렉트:", redirect);
        router.replace(`/public/login?redirect=${encodeURIComponent(redirect)}`);
      }
    };
    verify();
  }, [router, pathname]);

  if (!ok) return null; // or 로딩 스피너
  return children;
}
