
"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { getWishlistCount } from "@/actions/wishlist.actions";
import { WISHLIST_EVENT } from "./wishlist-events";

export function useWishlistCount() {
  const pathname = usePathname();
  const [count, setCount] = useState(0);

  const load = useCallback(async () => {
    setCount(await getWishlistCount());
  }, []);

  useEffect(() => {
    load();
  }, [pathname, load]);

  useEffect(() => {
    window.addEventListener(WISHLIST_EVENT, load);

    return () => {
      window.removeEventListener(WISHLIST_EVENT, load);
    };
  }, [load]);

  return count;
}
