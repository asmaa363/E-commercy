
"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import type { productType } from "@/api/types/product.type";

const API = "https://ecommerce.routemisr.com/api/v1";
const FALLBACK = "Something went wrong, please try again";

async function getToken() {
  return (await cookies()).get("UserToken")?.value;
}

async function wishlistRequest(
  path: string,
  method: "POST" | "DELETE",
  body?: object
) {
  const token = await getToken();

  if (!token) return { error: "UNAUTHORIZED" };

  try {
    const res = await fetch(`${API}${path}`, {
      method,
      headers: {
        "Content-Type": "application/json",
        token,
      },
      body: body ? JSON.stringify(body) : undefined,
      cache: "no-store",
    });

    if (res.status === 401) {
      return { error: "UNAUTHORIZED" };
    }

    if (!res.ok) {
      const data = await res.json().catch(() => null);
      return { error: String(data?.message ?? FALLBACK) };
    }

    revalidatePath("/wishlist");
    revalidatePath("/");

    return { error: null };
  } catch {
    return { error: FALLBACK };
  }
}

export async function addToWishlist(productId: string) {
  return wishlistRequest("/wishlist", "POST", { productId });
}

export async function removeFromWishlist(productId: string) {
  return wishlistRequest(`/wishlist/${productId}`, "DELETE");
}

export async function getWishlist(): Promise<{
  error: string | null;
  wishlist: productType[];
}> {
  const token = await getToken();

  if (!token) {
    return { error: "UNAUTHORIZED", wishlist: [] };
  }

  try {
    const res = await fetch(`${API}/wishlist`, {
      headers: { token },
      cache: "no-store",
    });

    if (res.status === 401) {
      return { error: "UNAUTHORIZED", wishlist: [] };
    }

    if (!res.ok) {
      return { error: FALLBACK, wishlist: [] };
    }

    const data = await res.json();

    return {
      error: null,
      wishlist: data.data ?? [],
    };
  } catch {
    return { error: FALLBACK, wishlist: [] };
  }
}
export async function getWishlistCount(): Promise<number> {
  const result = await getWishlist();

  if (result.error) return 0;

  return result.wishlist.length;
}