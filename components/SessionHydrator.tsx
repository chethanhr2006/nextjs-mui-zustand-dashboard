"use client";

import { useEffect } from "react";
import { useSession } from "next-auth/react";
import { useAuthStore } from "@/store/auth-store";

export function SessionHydrator() {
  const { data: session, status } = useSession();
  const setAuth = useAuthStore((state) => state.setAuth);
  const clearAuth = useAuthStore((state) => state.clearAuth);

  useEffect(() => {
    if (status === "authenticated") {
      setAuth(session?.accessToken, {
        id: session?.user?.id,
        name: session?.user?.name,
        email: session?.user?.email,
        username: session?.user?.username,
        image: session?.user?.image,
      });
    }

    if (status === "unauthenticated") {
      clearAuth();
    }
  }, [clearAuth, session, setAuth, status]);

  return null;
}
