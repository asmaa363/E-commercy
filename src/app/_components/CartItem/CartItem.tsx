"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { FaMinus, FaPlus, FaTrash } from "react-icons/fa6";
import { removeCartItem, updateCartItem } from "@/actions/cart.actions";
import type { CartItemType } from "@/api/types/cart.type";
import { notifyCartUpdated } from "@/lib/cart-events";

const money = (value: number) => value.toLocaleString("en-US");

export default function CartItem({ item }: { item: CartItemType }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");
  const { product, count, price } = item;


  function run(action: () => Promise<{ error: string | null }>) {
  setError("");
  startTransition(async () => {
    const result = await action();

    if (result.error === "UNAUTHORIZED") return router.push("/login");
    if (result.error) return setError(result.error);

    notifyCartUpdated(); // ← ده
  });
}

  return (
    <article className={`flex gap-5 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100 ${pending ? "opacity-60" : ""}`}>
      <div className="grid size-28 shrink-0 place-items-center rounded-xl bg-gray-50 p-3">
        <img src={product.imageCover} alt={product.title} className="size-full object-contain" />
      </div>

      <div className="flex flex-1 flex-col">
        <h2 className="text-lg font-semibold text-gray-900">{product.title}</h2>
        <span className="mt-2 w-fit rounded-full bg-green-50 px-3 py-1 text-xs text-green-700">
          {product.category.name}
        </span>
        <p className="mt-3 text-lg font-bold text-green-600">{money(price)} EGP</p>

        <div className="mt-auto flex items-end justify-between pt-3">
          <div className="flex items-center gap-3 rounded-xl border border-gray-200 p-1">
            <button
              type="button"
              disabled={pending || count <= 1}
              onClick={() => run(() => updateCartItem(product.id, count - 1))}
              aria-label="Decrease quantity"
              className="grid size-8 place-items-center rounded-lg text-gray-500 hover:bg-gray-100 disabled:opacity-40"
            >
              <FaMinus />
            </button>
            <span className="w-6 text-center font-medium">{count}</span>
            <button
              type="button"
              disabled={pending}
              onClick={() => run(() => updateCartItem(product.id, count + 1))}
              aria-label="Increase quantity"
              className="grid size-8 place-items-center rounded-lg bg-green-600 text-white hover:bg-green-700 disabled:opacity-40"
            >
              <FaPlus />
            </button>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-xs text-gray-400">Total</p>
              <p className="text-xl font-bold text-gray-900">
                {money(price * count)} <span className="text-sm font-normal text-gray-400">EGP</span>
              </p>
            </div>
            <button
              type="button"
              disabled={pending}
              onClick={() => run(() => removeCartItem(product.id))}
              aria-label="Remove item"
              className="grid size-11 place-items-center rounded-xl bg-red-50 text-red-500 ring-1 ring-red-100 hover:bg-red-100 disabled:opacity-40"
            >
              <FaTrash />
            </button>
          </div>
        </div>

        {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      </div>
    </article>
  );
}

