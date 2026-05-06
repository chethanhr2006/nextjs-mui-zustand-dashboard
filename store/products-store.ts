"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { getProduct, getProductCategories, getProducts, getProductsByCategory, searchProducts } from "@/lib/api";
import type { Product, ProductsResponse } from "@/types/dummyjson";

export type ProductCategory = {
  slug: string;
  name: string;
};

type ProductsState = {
  products: Product[];
  selectedProduct?: Product;
  categories: ProductCategory[];
  total: number;
  limit: number;
  skip: number;
  search: string;
  category: string;
  loading: boolean;
  detailLoading: boolean;
  categoriesLoading: boolean;
  error?: string;
  cache: Record<string, ProductsResponse>;
  setSearch: (search: string) => void;
  setCategory: (category: string) => void;
  fetchProducts: (params?: {
    limit?: number;
    skip?: number;
    search?: string;
    category?: string;
    force?: boolean;
  }) => Promise<void>;
  fetchProductById: (id: string) => Promise<void>;
  fetchCategories: () => Promise<void>;
};

const cacheKey = (limit: number, skip: number, search: string, category: string) =>
  `${category || "all"}::${search.trim().toLowerCase()}::${limit}::${skip}`;

export const useProductsStore = create<ProductsState>()(
  persist(
    (set, get) => ({
      products: [],
      selectedProduct: undefined,
      categories: [],
      total: 0,
      limit: 10,
      skip: 0,
      search: "",
      category: "",
      loading: false,
      detailLoading: false,
      categoriesLoading: false,
      error: undefined,
      cache: {},
      setSearch: (search) => set({ search }),
      setCategory: (category) => set({ category }),
      async fetchProducts(params) {
        const limit = params?.limit ?? get().limit;
        const skip = params?.skip ?? get().skip;
        const search = params?.search ?? get().search;
        const category = params?.category ?? get().category;
        const key = cacheKey(limit, skip, search, category);
        const cached = get().cache[key];

        // Cache is keyed by category, search, limit, and skip so API-side pagination stays fast across repeated visits.
        if (cached && !params?.force) {
          set({ products: cached.products, total: cached.total, limit, skip, search, category, loading: false, error: undefined });
          return;
        }

        set({ loading: true, error: undefined, limit, skip, search, category });
        try {
          const data = category
            ? await getProductsByCategory(category, limit, skip)
            : search.trim()
              ? await searchProducts(search.trim(), limit, skip)
              : await getProducts(limit, skip);

          set((state) => ({
            products: data.products,
            total: data.total,
            limit: data.limit,
            skip: data.skip,
            search,
            category,
            loading: false,
            cache: { ...state.cache, [key]: data },
          }));
        } catch (error) {
          set({ loading: false, error: error instanceof Error ? error.message : "Unable to load products" });
        }
      },
      async fetchProductById(id) {
        set({ detailLoading: true, error: undefined });
        try {
          const selectedProduct = await getProduct(id);
          set({ selectedProduct, detailLoading: false });
        } catch (error) {
          set({ detailLoading: false, error: error instanceof Error ? error.message : "Unable to load product" });
        }
      },
      async fetchCategories() {
        if (get().categories.length > 0) {
          return;
        }

        set({ categoriesLoading: true });
        try {
          const categories = await getProductCategories();
          set({ categories, categoriesLoading: false });
        } catch {
          set({ categoriesLoading: false });
        }
      },
    }),
    {
      name: "dummyjson-products",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ cache: state.cache, categories: state.categories }),
    },
  ),
);
