import ForgotPasswordForm from "@/app/_components/ForgotPassword/ForgotPasswordForm";
import Illustration from "@/app/_components/ForgotPassword/Illustration";
import Link from "next/link";
import { FaArrowLeft } from "react-icons/fa";


export default function ForgotPasswordPage() {
  return (
    <main className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-12 lg:grid-cols-2">
      <Illustration />

      <section className="mx-auto w-full max-w-xl rounded-2xl bg-white p-6 shadow-xl sm:p-12">
        <ForgotPasswordForm />

        <Link
          href="/login"
          className="mt-6 flex items-center justify-center gap-2 text-sm font-medium text-green-600 hover:underline"
        >
          <FaArrowLeft /> Back to Sign In
        </Link>

        <p className="mt-8 border-t border-gray-100 pt-8 text-center text-gray-600">
          Remember your password?{" "}
          <Link href="/login" className="font-semibold text-green-600 hover:underline">
            Sign In
          </Link>
        </p>
      </section>
    </main>
  );
}
