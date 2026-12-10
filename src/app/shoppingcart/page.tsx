import { requireUser } from "@/lib/auth";
import Link from "next/link";
import { redirect } from "next/navigation";
import { FaCartShopping, FaUser } from "react-icons/fa6";
import { getCart } from "@/actions/cart.actions";
import CartItem from "../_components/CartItem/CartItem";
import EmptyCart from "../_components/EmptyCart/EmptyCart";


const money = (value: number) => value.toLocaleString("en-US");

export default async function ShoppingCartPage() {
  const { error, cart } = await getCart();
  if (error === "UNAUTHORIZED") redirect("/login");

  const items = cart?.data.products ?? [];
  if (items.length === 0) return <EmptyCart />;

  const total = cart?.data.totalCartPrice ?? 0;
  const count = items.reduce((sum, item) => sum + item.count, 0);


  return (
    <main className="mx-auto w-[85%] py-8">
      <nav className="mb-4 flex gap-2 text-sm text-gray-500">
        <Link href="/" className="hover:text-green-600">Home</Link>
        <span>/</span>
        <span className="text-gray-900">Shopping Cart</span>
      </nav>

      <div className="flex items-center gap-4">
        <span className="grid size-14 place-items-center rounded-xl bg-green-600 text-2xl text-white">
          <FaCartShopping />
        </span>
        <h1 className="text-4xl font-bold text-gray-900">Shopping Cart</h1>
      </div>
      <p className="mt-3 text-gray-600">
        You have <span className="font-semibold text-green-600">{count} items</span> in your cart
      </p>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[2fr_1fr]">
        <section className="space-y-5">
          {items.map((item) => (
            <CartItem key={item.product.id} item={item} />
          ))}
        </section>

        <aside className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100 lg:sticky lg:top-24">
          <h2 className="bg-[#101828] px-6 py-5 text-xl font-bold text-white">Order Summary</h2>
          <div className="space-y-4 p-6">
            <div className="flex justify-between text-gray-700">
              <span>Subtotal ({count} items)</span>
              <span>{money(total)} EGP</span>
            </div>
            <div className="flex justify-between text-gray-700">
              <span>Shipping</span>
              <span className="text-green-600">Calculated at checkout</span>
            </div>
            <div className="flex justify-between border-t border-gray-100 pt-4 text-lg font-bold">
              <span>Estimated Total</span>
              <span className="text-green-600">{money(total)} EGP</span>
            </div>

            <Link
              href="/checkout"
              className="mt-4 flex items-center justify-center gap-3 rounded-xl bg-green-600 py-4 font-semibold text-white hover:bg-green-700"
            >
              <FaUser /> Proceed to Checkout
            </Link>

            <ul className="space-y-2 border-t border-gray-100 pt-4 text-xs text-gray-500">
              <li>✓ Your cart items will be saved</li>
              <li>✓ Track your orders easily</li>
              <li>✓ Access exclusive member deals</li>
            </ul>
          </div>
        </aside>
      </div>
    </main>
  );
}