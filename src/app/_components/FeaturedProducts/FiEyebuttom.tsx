"use client";
import { FiEye } from "react-icons/fi";

export default function FiEyebuttom() {
  return (
    <div>
       <button onClick={(e) => {
  e.preventDefault();
  e.stopPropagation();
}} className="w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center text-gray-700 hover:text-green-600 hover:scale-110 transition">
    <FiEye className="text-lg font-bold" />
     </button>
    </div>
  )
}
