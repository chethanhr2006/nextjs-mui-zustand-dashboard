"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type AuthProfile = {
  id?: number;
  name?: string | null;
  email?: string | null;
  username?: string;
  image?: string | null;
};

type AuthState = {
  accessToken?: string;
  user?: AuthProfile;
  setAuth: (accessToken: string | undefined, user?: AuthProfile) => void;
  clearAuth: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: undefined,
      user: undefined,
      setAuth: (accessToken, user) => set({ accessToken, user }),
      clearAuth: () => set({ accessToken: undefined, user: undefined }),
    }),
    {
      name: "dummyjson-auth",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ accessToken: state.accessToken, user: state.user }),
    },
  ),
);
