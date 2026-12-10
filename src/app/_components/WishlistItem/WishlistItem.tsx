
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaShoppingCart } from "react-icons/fa";
import { FiTrash2 } from "react-icons/fi";
import type { productType } from "@/api/types/product.type";
import { addToCart } from "@/actions/cart.actions";
import { removeFromWishlist } from "@/actions/wishlist.actions";
import { notifyCartUpdated } from "@/lib/cart-events";
import { notifyWishlistUpdated } from "@/lib/wishlist-events";

export default function WishlistItem({
  product,
}: {
  product: productType;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleRemove() {
    setLoading(true);
    setMessage("");

    try {
      const { error } = await removeFromWishlist(product._id);

      if (error === "UNAUTHORIZED") {
        router.push("/login");
        return;
      }

      if (error) {
        setMessage(error);
        return;
      }

      notifyWishlistUpdated();
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  async function handleAddToCart() {
    setLoading(true);
    setMessage("");

    try {
      const { error } = await addToCart(product._id);

      if (error === "UNAUTHORIZED") {
        router.push("/login");
        return;
      }

      if (error) {
        setMessage(error);
        return;
      }

      notifyCartUpdated();
      setMessage("Added to cart successfully");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className="grid grid-cols-[minmax(300px,2fr)_1fr_1fr_1.3fr] items-center gap-4 border-b border-gray-100 bg-white px-7 py-5 max-md:grid-cols-[minmax(260px,1fr)_100px_100px_150px]">
       
        <div className="flex items-center gap-5 min-w-0">
          <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl bg-gray-50 p-2">
            <img
              src={product.imageCover}
              alt={product.title}
              className="h-full w-full object-contain"
            />
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-lg font-medium text-gray-900">
              {product.title}
            </h3>
            <p className="mt-1 text-gray-400">
              {product.category.name}
            </p>
          </div>
        </div>

       
        <p className="text-center font-semibold text-gray-900">
          {product.price} EGP
        </p>

       
        <div className="flex justify-center">
          {product.quantity > 0 ? (
            <span className="rounded-full bg-green-50 px-3 py-1 text-sm text-green-700">
              <span className="mr-1 text-green-500">●</span>
              In Stock
            </span>
          ) : (
            <span className="rounded-full bg-red-50 px-3 py-1 text-sm text-red-600">
              Out of Stock
            </span>
          )}
        </div>

        
        <div className="flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={loading || product.quantity <= 0}
            className="flex items-center gap-2 whitespace-nowrap rounded-lg bg-green-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-green-700 disabled:opacity-50"
          >
            <FaShoppingCart />
            Add to Cart
          </button>

          <button
            type="button"
            onClick={handleRemove}
            disabled={loading}
            aria-label="Remove from wishlist"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-gray-200 text-gray-400 transition hover:border-red-200 hover:bg-red-50 hover:text-red-500 disabled:opacity-50"
          >
            <FiTrash2 size={18} />
          </button>
        </div>
      </div>

      {message && (
        <p className="bg-white px-7 pb-2 text-sm text-green-600">
          {message}
        </p>
      )}
    </>
  );
}
