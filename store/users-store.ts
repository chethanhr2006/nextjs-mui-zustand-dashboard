"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { getUser, getUsers, searchUsers } from "@/lib/api";
import type { User, UsersResponse } from "@/types/dummyjson";

type UsersState = {
  users: User[];
  selectedUser?: User;
  total: number;
  limit: number;
  skip: number;
  search: string;
  loading: boolean;
  detailLoading: boolean;
  error?: string;
  cache: Record<string, UsersResponse>;
  setSearch: (search: string) => void;
  fetchUsers: (params?: { limit?: number; skip?: number; search?: string; force?: boolean }) => Promise<void>;
  fetchUserById: (id: string) => Promise<void>;
};

const cacheKey = (limit: number, skip: number, search: string) => `${search.trim().toLowerCase()}::${limit}::${skip}`;

export const useUsersStore = create<UsersState>()(
  persist(
    (set, get) => ({
      users: [],
      total: 0,
      limit: 10,
      skip: 0,
      search: "",
      loading: false,
      detailLoading: false,
      error: undefined,
      cache: {},
      setSearch: (search) => set({ search }),
      async fetchUsers(params) {
        const limit = params?.limit ?? get().limit;
        const skip = params?.skip ?? get().skip;
        const search = params?.search ?? get().search;
        const key = cacheKey(limit, skip, search);
        const cached = get().cache[key];

        // Caching avoids repeating identical paginated/search requests while users navigate between detail and list pages.
        if (cached && !params?.force) {
          set({ users: cached.users, total: cached.total, limit, skip, search, loading: false, error: undefined });
          return;
        }

        set({ loading: true, error: undefined, limit, skip, search });
        try {
          const data = search.trim() ? await searchUsers(search.trim(), limit, skip) : await getUsers(limit, skip);
          set((state) => ({
            users: data.users,
            total: data.total,
            limit: data.limit,
            skip: data.skip,
            search,
            loading: false,
            cache: { ...state.cache, [key]: data },
          }));
        } catch (error) {
          set({ loading: false, error: error instanceof Error ? error.message : "Unable to load users" });
        }
      },
      async fetchUserById(id) {
        set({ detailLoading: true, error: undefined });
        try {
          const selectedUser = await getUser(id);
          set({ selectedUser, detailLoading: false });
        } catch (error) {
          set({ detailLoading: false, error: error instanceof Error ? error.message : "Unable to load user" });
        }
      },
    }),
    {
      name: "dummyjson-users",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ cache: state.cache }),
    },
  ),
);
