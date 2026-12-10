import Link from "next/link";
import { FaBoxOpen } from "react-icons/fa6";

export default function NotProduct() {
  return (
    <div className="flex flex-col items-center px-4 py-24 text-center">
      <div className="grid size-24 place-items-center rounded-full bg-gray-100 text-gray-400">
        <FaBoxOpen className="text-4xl" />
      </div>
      <h2 className="mt-6 text-xl font-bold text-gray-900">No Products Found</h2>
      <p className="mt-3 text-lg text-gray-500">No products match your current filters.</p>
      <Link
        href="/shop"
        className="mt-8 rounded-xl bg-green-600 px-8 py-4 font-semibold text-white transition hover:bg-green-700"
      >
        View All Products
      </Link>
    </div>
  );
}