"use server";

import { cookies, headers } from "next/headers";
import { revalidatePath } from "next/cache";


const API = "https://ecommerce.routemisr.com/api";

export interface ShippingAddress {
  details: string;
  phone: string;
  city: string;
  postalCode?: string;
}

type CashResult = { ok: true } | { ok: false; message: string };
type OnlineResult = { ok: true; url: string } | { ok: false; message: string };

async function getCartId(token: string): Promise<string | null> {
  const res = await fetch(`${API}/v1/cart`, {
    headers: { token },
    cache: "no-store",
  });
  if (!res.ok) return null;
  const cart = await res.json();
  return cart?.cartId ?? cart?.data?._id ?? null;
}

export async function placeCashOrder(
  shippingAddress: ShippingAddress
): Promise<CashResult> {
  const token = (await cookies()).get("UserToken")?.value;
  if (!token) return { ok: false, message: "Please log in first" };

  try {
    const cartId = await getCartId(token);
    if (!cartId) return { ok: false, message: "Your cart is empty or unavailable" };

    const res = await fetch(`${API}/v2/orders/${cartId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", token },
      body: JSON.stringify({ shippingAddress }),
    });
    const data = await res.json();

    if (!res.ok) {
      return { ok: false, message: data?.message || "Failed to create order" };
    }

    revalidatePath("/cart");
    return { ok: true };
  } catch {
    return { ok: false, message: "Network error, please try again" };
  }
}

export async function placeOnlineOrder(
  shippingAddress: ShippingAddress
): Promise<OnlineResult> {
  const token = (await cookies()).get("UserToken")?.value;
  if (!token) return { ok: false, message: "Please log in first" };

  try {
    const cartId = await getCartId(token);
    if (!cartId) return { ok: false, message: "Your cart is empty or unavailable" };

    const origin =
      (await headers()).get("origin") ??
      process.env.NEXT_PUBLIC_SITE_URL ??
      "http://localhost:3000";

    const res = await fetch(
      `${API}/v1/orders/checkout-session/${cartId}?url=${encodeURIComponent(origin)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", token },
        body: JSON.stringify({ shippingAddress }),
      }
    );
    const data = await res.json();

    const url: string | undefined = data?.session?.url;
    if (!res.ok || !url) {
      return { ok: false, message: data?.message || "Failed to start payment" };
    }

    return { ok: true, url };
  } catch {
    return { ok: false, message: "Network error, please try again" };
  }
}