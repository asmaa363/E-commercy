"use client";

import { useRouter } from "next/navigation";
import { FaArrowLeft } from "react-icons/fa6";

export default function GoBackButton() {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => router.back()}
      className="inline-flex items-center gap-3 rounded-xl bg-white px-8 py-4 font-semibold text-gray-800 shadow-md ring-1 ring-gray-100 transition hover:bg-gray-50"
    >
      <FaArrowLeft /> Go Back
    </button>
  );
}