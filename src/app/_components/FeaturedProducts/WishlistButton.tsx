"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FiHeart } from "react-icons/fi";
import { addToWishlist } from "@/actions/wishlist.actions";
import { notifyWishlistUpdated } from "@/lib/wishlist-events";

export default function WishlistButton({
  productId,
}: {
  productId: string;
}) {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);

  async function handleWishlist(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    e.stopPropagation();

    if (loading) return;

    setLoading(true);

    try {
      const result = await addToWishlist(productId);

      if (result.error === "UNAUTHORIZED") {
        router.push("/login");
        return;
      }

      if (result.error) {
        console.error(result.error);
        return;
      }

      setIsWishlisted(true);
      notifyWishlistUpdated();
    } catch (error) {
      console.error("Wishlist error:", error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleWishlist}
      disabled={loading}
      className="w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center text-gray-700 hover:text-red-500 hover:scale-110 transition disabled:opacity-50"
    >
      <FiHeart
        className={`text-lg ${
          isWishlisted ? "text-red-500 fill-red-500" : ""
        }`}
      />
    </button>
  );
}

