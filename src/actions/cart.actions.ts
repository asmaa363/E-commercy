"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import type { CartType } from "@/api/types/cart.type";

const API = "https://ecommerce.routemisr.com/api/v1";
const FALLBACK = "Something went wrong, please try again";

async function getToken() {
  return (await cookies()).get("UserToken")?.value;
}

async function cartRequest(path: string, method: "POST" | "PUT" | "DELETE", body?: object) {
  const token = await getToken();
  if (!token) return { error: "UNAUTHORIZED" };

  try {
    const res = await fetch(`${API}${path}`, {
      method,
      headers: { "Content-Type": "application/json", token },
      body: body ? JSON.stringify(body) : undefined,
      cache: "no-store",
    });

    if (res.status === 401) return { error: "UNAUTHORIZED" };
    if (!res.ok) {
      const data = await res.json().catch(() => null);
      return { error: String(data?.message ?? FALLBACK) };
    }

    revalidatePath("/shoppingcart");
    return { error: null };
  } catch {
    return { error: FALLBACK };
  }
}

export async function addToCart(productId: string): Promise<{ error: string | null }> {
  console.log("addToCart called", productId);
  return cartRequest("/cart", "POST", { productId });
}

export async function updateCartItem(productId: string, count: number) {
  return cartRequest(`/cart/${productId}`, "PUT", { count });
}

export async function removeCartItem(productId: string) {
  return cartRequest(`/cart/${productId}`, "DELETE");
}

export async function getCart(): Promise<{ error: string | null; cart: CartType | null }> {
  const token = await getToken();
  if (!token) return { error: "UNAUTHORIZED", cart: null };

  try {
    const res = await fetch(`${API}/cart`, { headers: { token }, cache: "no-store" });

    if (res.status === 401) return { error: "UNAUTHORIZED", cart: null };
    // الـ API بيرجع 404 لما الـ cart فاضية
    if (res.status === 404) return { error: null, cart: null };
    if (!res.ok) return { error: FALLBACK, cart: null };

    return { error: null, cart: await res.json() };
  } catch {
    return { error: FALLBACK, cart: null };
  }
}


export async function getCartCount(): Promise<number> {
  const token = await getToken();
  if (!token) return 0;

  try {
    const res = await fetch(`${API}/cart`, { headers: { token }, cache: "no-store" });
    if (!res.ok) return 0; // 404 = الـ cart فاضية
    const data = await res.json();
    const products: { count: number }[] = data.data?.products ?? [];
    return products.reduce((sum, item) => sum + item.count, 0);
  } catch {
    return 0;
  }
}