import Link from "next/link";
import { FaArrowRight, FaBoxOpen } from "react-icons/fa6";

export default function EmptyCart() {
  return (
    <main className="flex flex-col items-center px-4 py-20 text-center">
      <div className="grid size-36 place-items-center rounded-full bg-gray-100 text-gray-300">
        <FaBoxOpen className="text-6xl" />
      </div>

      <h1 className="mt-10 text-3xl font-bold text-gray-900">Your cart is empty</h1>
      <p className="mt-4 max-w-md text-lg text-gray-500">
        Looks like you haven&apos;t added anything to your cart yet. Start exploring our products!
      </p>

      <Link
        href="/products"
        className="mt-8 inline-flex items-center gap-3 rounded-xl bg-green-600 px-9 py-4 font-semibold text-white shadow-lg shadow-green-200 transition hover:bg-green-700"
      >
        Start Shopping <FaArrowRight />
      </Link>
    </main>
  );
}