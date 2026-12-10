
import Link from "next/link";
import { FiHeart } from "react-icons/fi";
import { FaArrowRight } from "react-icons/fa";
import { getWishlist } from "@/actions/wishlist.actions";
import WishlistItem from "../_components/WishlistItem/WishlistItem";
import { FaHeart } from "react-icons/fa6";


export default async function WishlistPage() {
  const { error, wishlist } = await getWishlist();

  if (error === "UNAUTHORIZED") {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center">
        <FaHeart className="mb-4 text-5xl text-red-400" />
        <h2 className="text-2xl font-bold">Please Login First</h2>
        <Link href="/login" className="mt-4 text-green-600">
          Login Now
        </Link>
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-20 text-center text-red-500">
        {error}
      </div>
    );
  }

if (wishlist.length === 0) {
  return (
    <main className="min-h-screen bg-[#fafbfc] flex items-center justify-center px-5">
      <div className="flex flex-col items-center text-center">
        <div className="mb-8 flex h-24 w-24 items-center justify-center rounded-2xl bg-gray-100">
          <FiHeart className="text-4xl text-gray-400" />
        </div>

        <h2 className="text-2xl font-bold text-gray-900">
          Your wishlist is empty
        </h2>

        <p className="mt-3 text-lg text-gray-500">
          Browse products and save your favorites here.
        </p>

        <Link
          href="/"
          className="mt-8 flex w-full max-w-[480px] items-center justify-center gap-3 rounded-xl bg-green-600 px-8 py-5 text-lg font-semibold text-white transition hover:bg-green-700"
        >
          Browse Products
          <FaArrowRight />
        </Link>
      </div>
    </main>
  );
}


  return (
    <main className="min-h-screen bg-white">
      {/* Header */}
      <section className="border-b border-gray-100">
        <div className="mx-auto max-w-6xl px-5 py-9">
          <div className="mb-7 flex items-center gap-2 text-sm text-gray-500">
            <Link href="/" className="hover:text-green-600">
              Home
            </Link>
            <span>/</span>
            <span className="text-gray-900">Wishlist</span>
          </div>

          <div className="flex items-center gap-5">
            <div className="grid h-14 w-14 place-items-center rounded-xl bg-red-50">
              <FaHeart className="text-2xl text-red-500" />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                My Wishlist
              </h1>
              <p className="text-gray-500">
                {wishlist.length} items saved
              </p>
            </div>
          </div>
        </div>
      </section>

     
      <section className="mx-auto max-w-6xl px-5 py-10">
        {wishlist.length === 0 ? (
          <div className="py-20 text-center">
            <FaHeart className="mx-auto mb-5 text-6xl text-gray-200" />
            <h2 className="text-2xl font-semibold text-gray-800">
              Your Wishlist is Empty
            </h2>
            <p className="mt-2 text-gray-500">
              Start adding products you love!
            </p>
            <Link
              href="/"
              className="mt-6 inline-block rounded-lg bg-green-600 px-6 py-3 text-white hover:bg-green-700"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <div className="min-w-[850px]">
                
                <div className="grid grid-cols-[minmax(300px,2fr)_1fr_1fr_1.3fr] items-center gap-4 bg-gray-50 px-7 py-5 text-sm text-gray-500">
                  <span>Product</span>
                  <span className="text-center">Price</span>
                  <span className="text-center">Status</span>
                  <span className="text-center">Actions</span>
                </div>

              
                <div className="overflow-hidden rounded-b-xl border border-gray-100">
                  {wishlist.map((product) => (
                    <WishlistItem
                      key={product._id}
                      product={product}
                    />
                  ))}
                </div>
              </div>
            </div>

            <Link
              href="/"
              className="mt-9 inline-block text-gray-500 transition hover:text-green-600"
            >
              ← Continue Shopping
            </Link>
          </>
        )}
      </section>
    </main>
  );
}
