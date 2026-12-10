"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { getCartCount } from "@/actions/cart.actions";
import { CART_EVENT } from "./cart-events";


export function useCartCount() {
  const pathname = usePathname();
  const [count, setCount] = useState(0);

  const load = useCallback(async () => setCount(await getCartCount()), []);

  // لما الصفحة تتغير (مثلاً بعد تسجيل الدخول)
  useEffect(() => {
    load();
  }, [pathname, load]);

  // لما حد يضيف أو يمسح أو يعدل الكمية
  useEffect(() => {
    window.addEventListener(CART_EVENT, load);
    return () => window.removeEventListener(CART_EVENT, load);
  }, [load]);

  return count;
}