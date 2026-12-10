"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FaArrowLeft,
  FaCheck,
  FaCity,
  FaCreditCard,
  FaHome,
  FaInfo,
  FaMapMarkerAlt,
  FaMoneyBillWave,
  FaPhone,
  FaReceipt,
  FaShieldAlt,
  FaShoppingBag,
  FaTruck,
  FaUndo,
  FaWallet,
} from "react-icons/fa";
import { placeCashOrder, placeOnlineOrder } from "@/actions/orders";
import { CartItem, FormErrors, PaymentMethod } from "@/api/types/checkout.type";





const PHONE_REGEX = /^01[0125][0-9]{8}$/;
const fmt = (n: number) => n.toLocaleString("en-US");

export default function CheckoutForm({
  items,
  total,
}: {
  items: CartItem[];
  total: number;
}) {
  const router = useRouter();

  const [form, setForm] = useState({ city: "", details: "", phone: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [method, setMethod] = useState<PaymentMethod>("cash");
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  const itemsCount = items.reduce((sum, i) => sum + i.count, 0);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
  };

  const validate = () => {
    const errs: FormErrors = {};
    if (!form.city.trim()) errs.city = "City is required";
    if (form.details.trim().length < 10)
      errs.details = "Please enter a detailed address";
    if (!PHONE_REGEX.test(form.phone))
      errs.phone = "Enter a valid Egyptian phone number";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setApiError("");
  if (!validate()) return;

  setLoading(true);

  if (method === "cash") {
    const result = await placeCashOrder(form);
    if (result.ok) {
      router.refresh();
      router.push("/allorders");
      return;
    }
    setApiError(result.message);
  } else {
    const result = await placeOnlineOrder(form);
    if (result.ok) {
      window.location.href = result.url;
      return;
    }
    setApiError(result.message);
  }

  setLoading(false);
};

  const inputWrap =
    "flex items-center gap-3 rounded-xl border-2 bg-white px-3 transition focus-within:border-green-500";

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-8">
        {/* Breadcrumb */}
        <nav className="mb-6 text-sm text-gray-500">
          <Link href="/" className="hover:text-green-600">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/cart" className="hover:text-green-600">Cart</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">Checkout</span>
        </nav>

        {/* Header */}
        <div className="mb-8 flex items-start justify-between">
          <div>
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-600 text-xl text-white">
                <FaReceipt />
              </div>
              <h1 className="text-3xl font-bold text-gray-900">
                Complete Your Order
              </h1>
            </div>
            <p className="mt-2 text-gray-500">
              Review your items and complete your purchase
            </p>
          </div>
          <Link
            href="/cart"
            className="mt-4 flex items-center gap-2 font-medium text-green-600 hover:text-green-700"
          >
            <FaArrowLeft /> Back to Cart
          </Link>
        </div>

        <form
          id="checkout-form"
          onSubmit={handleSubmit}
          noValidate
          className="grid gap-6 lg:grid-cols-3"
        >
          {/* LEFT */}
          <div className="space-y-6 lg:col-span-2">
            {/* Shipping Address */}
            <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
              <div className="bg-gradient-to-r from-green-600 to-green-700 px-6 py-5 text-white">
                <h2 className="flex items-center gap-2 text-lg font-bold">
                  <FaHome /> Shipping Address
                </h2>
                <p className="text-sm text-green-50">
                  Where should we deliver your order?
                </p>
              </div>

              <div className="space-y-5 p-6">
                <div className="flex items-center gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-xs text-blue-600">
                    <FaInfo />
                  </div>
                  <div>
                    <p className="font-medium text-blue-700">
                      Delivery Information
                    </p>
                    <p className="text-xs text-blue-600">
                      Please ensure your address is accurate for smooth delivery
                    </p>
                  </div>
                </div>

                {/* City */}
                <div>
                  <label htmlFor="city" className="mb-2 block text-sm font-semibold text-gray-800">
                    City <span className="text-red-500">*</span>
                  </label>
                  <div className={`${inputWrap} ${errors.city ? "border-red-400" : "border-gray-200"}`}>
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100 text-gray-500">
                      <FaCity />
                    </span>
                    <input
                      id="city"
                      name="city"
                      value={form.city}
                      onChange={handleChange}
                      placeholder="e.g. Cairo, Alexandria, Giza"
                      className="w-full bg-transparent py-3.5 outline-none placeholder:text-gray-400"
                    />
                  </div>
                  {errors.city && <p className="mt-1 text-sm text-red-500">{errors.city}</p>}
                </div>

                {/* Street Address */}
                <div>
                  <label htmlFor="details" className="mb-2 block text-sm font-semibold text-gray-800">
                    Street Address <span className="text-red-500">*</span>
                  </label>
                  <div className={`${inputWrap} items-start pt-3 ${errors.details ? "border-red-400" : "border-gray-200"}`}>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-500">
                      <FaMapMarkerAlt />
                    </span>
                    <textarea
                      id="details"
                      name="details"
                      rows={3}
                      value={form.details}
                      onChange={handleChange}
                      placeholder="Street name, building number, floor, apartment..."
                      className="w-full resize-none bg-transparent pb-3 outline-none placeholder:text-gray-400"
                    />
                  </div>
                  {errors.details && <p className="mt-1 text-sm text-red-500">{errors.details}</p>}
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-gray-800">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <div className={`${inputWrap} ${errors.phone ? "border-red-400" : "border-gray-200"}`}>
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100 text-gray-500">
                      <FaPhone />
                    </span>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      maxLength={11}
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="01xxxxxxxxx"
                      className="w-full bg-transparent py-3.5 outline-none placeholder:text-gray-400"
                    />
                    <span className="hidden whitespace-nowrap text-xs text-gray-400 sm:block">
                      Egyptian numbers only
                    </span>
                  </div>
                  {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone}</p>}
                </div>
              </div>
            </section>

            {/* Payment Method */}
            <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
              <div className="bg-gradient-to-r from-green-600 to-green-700 px-6 py-5 text-white">
                <h2 className="flex items-center gap-2 text-lg font-bold">
                  <FaWallet /> Payment Method
                </h2>
                <p className="text-sm text-green-50">
                  Choose how you&apos;d like to pay
                </p>
              </div>

              <div className="space-y-4 p-6">
                {/* Cash */}
                <button
                  type="button"
                  onClick={() => setMethod("cash")}
                  className={`flex w-full items-center gap-4 rounded-xl border-2 p-4 text-left transition ${
                    method === "cash"
                      ? "border-green-500 bg-green-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-xl text-xl ${
                      method === "cash" ? "bg-green-600 text-white" : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    <FaMoneyBillWave />
                  </span>
                  <span className="flex-1">
                    <span className="block font-semibold text-gray-900">Cash on Delivery</span>
                    <span className="text-sm text-gray-500">Pay when your order arrives at your doorstep</span>
                  </span>
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full text-xs ${
                      method === "cash" ? "bg-green-600 text-white" : "border-2 border-gray-300"
                    }`}
                  >
                    {method === "cash" && <FaCheck />}
                  </span>
                </button>

                {/* Online */}
                <button
                  type="button"
                  onClick={() => setMethod("online")}
                  className={`flex w-full items-center gap-4 rounded-xl border-2 p-4 text-left transition ${
                    method === "online"
                      ? "border-green-500 bg-green-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-xl text-xl ${
                      method === "online" ? "bg-green-600 text-white" : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    <FaCreditCard />
                  </span>
                  <span className="flex-1">
                    <span className="block font-semibold text-gray-900">Pay Online</span>
                    <span className="text-sm text-gray-500">Secure payment with Credit/Debit Card via Stripe</span>
                  </span>
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full text-xs ${
                      method === "online" ? "bg-green-600 text-white" : "border-2 border-gray-300"
                    }`}
                  >
                    {method === "online" && <FaCheck />}
                  </span>
                </button>

                <div className="flex items-center gap-3 rounded-xl border border-green-100 bg-green-50 p-4">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-green-100 text-green-600">
                    <FaShieldAlt />
                  </span>
                  <div>
                    <p className="font-medium text-gray-800">Secure &amp; Encrypted</p>
                    <p className="text-xs text-green-700">
                      Your payment info is protected with 256-bit SSL encryption
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* RIGHT: Order Summary */}
          <aside className="h-fit overflow-hidden rounded-2xl bg-white shadow-sm lg:sticky lg:top-6">
            <div className="bg-gradient-to-r from-green-600 to-green-700 px-6 py-5 text-white">
              <h2 className="flex items-center gap-2 text-lg font-bold">
                <FaShoppingBag /> Order Summary
              </h2>
              <p className="text-sm text-green-50">{itemsCount} items</p>
            </div>

            <div className="p-5">
              <div className="max-h-72 space-y-3 overflow-y-auto pr-1">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 rounded-xl bg-gray-50 p-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-12 w-12 rounded-lg border bg-white object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-gray-900">{item.title}</p>
                      <p className="text-xs text-gray-500">
                        {item.count} × {fmt(item.price)} EGP
                      </p>
                    </div>
                    <p className="text-sm font-bold text-gray-900">
                      {fmt(item.price * item.count)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 space-y-3 border-t pt-4">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>{fmt(total)} EGP</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span className="flex items-center gap-2">
                    <FaTruck className="text-gray-400" /> Shipping
                  </span>
                  <span className="font-semibold text-green-600">FREE</span>
                </div>
                <div className="flex items-end justify-between border-t pt-3">
                  <span className="text-lg font-bold text-gray-900">Total</span>
                  <span className="text-3xl font-bold text-green-600">
                    {fmt(total)} <span className="text-sm font-normal text-gray-500">EGP</span>
                  </span>
                </div>
              </div>

              {apiError && (
                <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                  {apiError}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-green-600 to-green-700 py-4 font-semibold text-white shadow-md transition hover:from-green-700 hover:to-green-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <FaReceipt />
                {loading ? "Placing order..." : "Place Order"}
              </button>

              <div className="mt-4 flex justify-around border-t pt-4 text-xs text-gray-500">
                <span className="flex items-center gap-1"><FaShieldAlt className="text-green-600" /> Secure</span>
                <span className="flex items-center gap-1"><FaTruck className="text-blue-600" /> Fast Delivery</span>
                <span className="flex items-center gap-1"><FaUndo className="text-orange-500" /> Easy Returns</span>
              </div>
            </div>
          </aside>
        </form>
      </div>
    </div>
  );
}