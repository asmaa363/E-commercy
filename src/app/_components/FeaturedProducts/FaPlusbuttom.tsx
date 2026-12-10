"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaPlus, FaSpinner } from "react-icons/fa";
import { addToCart } from "@/actions/cart.actions";
import { notifyCartUpdated } from "@/lib/cart-events";

export default function FaPlusbuttom({ productId }: { productId: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleAdd(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    setLoading(true);

    try {
      const result = await addToCart(productId);

      if (result.error === "UNAUTHORIZED") {
        router.push("/login");
      } else if (!result.error) {
        notifyCartUpdated();
        router.refresh();
      }
    } catch (error) {
      console.error("Error adding product to cart:", error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleAdd}
      disabled={loading}
      aria-label="Add to cart"
      className="flex h-10 w-10 items-center justify-center rounded-full bg-green-600 text-white transition hover:scale-110 hover:bg-green-700 disabled:opacity-60"
    >
      {loading ? <FaSpinner className="animate-spin" /> : <FaPlus />}
    </button>
  );
}

