import type { ProductsResponse, Product, UsersResponse, User } from "@/types/dummyjson";

export const API_BASE_URL = "https://dummyjson.com";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...init?.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: "Request failed" }));
    throw new Error(error.message ?? "Request failed");
  }

  return response.json() as Promise<T>;
}

export function loginWithDummyJson(username: string, password: string) {
  return request("/auth/login", {
    method: "POST",
    body: JSON.stringify({
      username,
      password,
      expiresInMins: 60,
    }),
  });
}

export function getUsers(limit: number, skip: number) {
  return request<UsersResponse>(`/users?limit=${limit}&skip=${skip}`);
}

export function searchUsers(query: string, limit: number, skip: number) {
  const encodedQuery = encodeURIComponent(query);
  return request<UsersResponse>(`/users/search?q=${encodedQuery}&limit=${limit}&skip=${skip}`);
}

export function getUser(id: string | number) {
  return request<User>(`/users/${id}`);
}

export function getProducts(limit: number, skip: number) {
  return request<ProductsResponse>(`/products?limit=${limit}&skip=${skip}`);
}

export function searchProducts(query: string, limit: number, skip: number) {
  const encodedQuery = encodeURIComponent(query);
  return request<ProductsResponse>(`/products/search?q=${encodedQuery}&limit=${limit}&skip=${skip}`);
}

export function getProductsByCategory(category: string, limit: number, skip: number) {
  const encodedCategory = encodeURIComponent(category);
  return request<ProductsResponse>(`/products/category/${encodedCategory}?limit=${limit}&skip=${skip}`);
}

export function getProduct(id: string | number) {
  return request<Product>(`/products/${id}`);
}

export async function getProductCategories() {
  const categories = await request<Array<string | { slug: string; name: string }>>("/products/category-list");

  return categories.map((category) =>
    typeof category === "string"
      ? { slug: category, name: category.replaceAll("-", " ") }
      : { slug: category.slug, name: category.name },
  );
}
