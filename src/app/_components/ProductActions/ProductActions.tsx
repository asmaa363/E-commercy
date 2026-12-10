"use client";


import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { FaShoppingCart, FaBolt } from "react-icons/fa";
import { FiMinus, FiPlus } from "react-icons/fi";
import { FaRegHeart, FaShareNodes } from "react-icons/fa6";
import { addToCart } from "@/actions/cart.actions";
import { notifyCartUpdated } from "@/lib/cart-events";
import { addToWishlist } from "@/actions/wishlist.actions";
import { notifyWishlistUpdated } from "@/lib/wishlist-events";

export default function ProductActions({ productId, price, stock }: { productId: string; price: number; stock: number }) {
  const [quantity, setQuantity] = useState(1);

  const decrease = () => setQuantity((q) => Math.max(1, q - 1));
  const increase = () => setQuantity((q) => Math.min(stock, q + 1));

  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState<{ text: string; ok: boolean } | null>(null);
  const [wishlisted, setWishlisted] = useState(false);
const [wishlistPending, setWishlistPending] = useState(false);

  const onAddToCart = () => {
    setMessage(null);
    startTransition(async () => {

      const { error } = await addToCart(productId);

if (error === "UNAUTHORIZED") return router.push("/login");
if (error) return setMessage({ text: error, ok: false });

setMessage({ text: "Added to cart", ok: true });
notifyCartUpdated(); 
router.refresh();
  
    });
  };

  const onAddToWishlist = async () => {
  if (wishlistPending || wishlisted) return;

  setWishlistPending(true);

  try {
    const { error } = await addToWishlist(productId);

    if (error === "UNAUTHORIZED") {
      router.push("/login");
      return;
    }

    if (error) {
      setMessage({ text: error, ok: false });
      return;
    }

    setWishlisted(true);
    notifyWishlistUpdated();
    setMessage({ text: "Added to Wishlist", ok: true });

   
  } catch {
    setMessage({ text: "Something went wrong", ok: false });
  } finally {
    setWishlistPending(false);
  }
};

  const buttons = [
    {
      name: "Add to Cart",
      icon: FaShoppingCart,
      className: "bg-green-600 hover:bg-green-700",
      onClick: onAddToCart,
    },
    {
      name: "Buy Now",
      icon: FaBolt,
      className: "bg-[#101828] hover:bg-gray-800",
      onClick: () => {
     
      },
    },
  ];

 

  return (
    <>
     
      <p className="mt-8 text-base font-medium text-gray-700">Quantity</p>
      <div className="mt-3 flex items-center gap-5">
        <div className="flex items-center rounded-lg border-2 border-gray-200">
          <button
            type="button"
            onClick={decrease}
            disabled={quantity <= 1}
            className="px-5 py-4 text-xl text-gray-500 transition-colors hover:text-green-600 disabled:opacity-40"
          >
            <FiMinus />
          </button>
          <span className="w-10 text-center text-lg font-medium text-gray-900">{quantity}</span>
          <button
            type="button"
            onClick={increase}
            disabled={quantity >= stock}
            className="px-5 py-4 text-xl text-gray-700 transition-colors hover:text-green-600 disabled:opacity-40"
          >
            <FiPlus />
          </button>
        </div>
        <span className="text-gray-500">{stock} available</span>
      </div>

    
      <div className="mt-8 flex items-center justify-between rounded-xl bg-gray-50 px-5 py-6">
        <span className="text-lg text-gray-700">Total Price:</span>
        <span className="text-3xl font-bold text-green-600">
          {(price * quantity).toFixed(2)} EGP
        </span>
      </div>

   
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 ">
        {buttons.map(({ name, icon: Icon, className, onClick }) => (
          <button
            key={name}
            type="button"
            onClick={onClick}
          
            disabled={stock === 0 || pending}
            className={`cursor-pointer flex items-center justify-center gap-3 rounded-xl py-4 text-lg font-semibold text-white shadow-md transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
          >
            <Icon />
            {name}
          </button>
        ))}
        {message && (
  <p role="status" className={`mt-4 text-sm ${message.ok ? "text-green-600" : "text-red-600"}`}>
    {message.text}
  </p>
)}
      </div>
     
<div className="mt-4 flex gap-4">


  <button
  type="button"
  onClick={onAddToWishlist}
  disabled={wishlistPending || wishlisted}
  className="cursor-pointer flex flex-1 items-center justify-center gap-3 rounded-xl border border-gray-200 bg-white py-4 text-lg font-medium text-gray-700 transition-colors hover:bg-gray-50 disabled:opacity-50"
>
  <FaRegHeart
    className={wishlisted ? "text-red-500" : ""}
  />

  {wishlistPending
    ? "Adding..."
    : wishlisted
      ? "Added to Wishlist"
      : "Add to Wishlist"}
</button>

  <button
    type="button"
    aria-label="Share"
    className="cursor-pointer grid w-16 place-items-center rounded-xl border border-gray-200 bg-white text-gray-700 transition-colors hover:bg-gray-50"
  >
    <FaShareNodes />
  </button>
</div>
    </>
  );
}