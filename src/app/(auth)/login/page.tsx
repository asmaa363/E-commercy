"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  FaClock,
  FaEnvelope,
  FaEye,
  FaEyeSlash,
  FaFacebook,
  FaGoogle,
  FaLock,
  FaShieldHalved,
  FaStar,
  FaTruck,
  FaUsers,
} from "react-icons/fa6";
import loginImage from "@/assets/images/loginImage.png";
import { LoginData, LogInSchema } from "@/schema/schema";
import { signin } from "@/actions/actions";


const perks = [
  { icon: FaTruck, label: "Free Delivery" },
  { icon: FaShieldHalved, label: "Secure Payment" },
  { icon: FaClock, label: "24/7 Support" },
];

const badges = [
  { icon: FaLock, label: "SSL Secured" },
  { icon: FaUsers, label: "50K+ Users" },
  { icon: FaStar, label: "4.9 Rating" },
];

const inputClass =
  "h-12 rounded-xl pl-11 focus-visible:border-green-600 focus-visible:ring-green-600/20";

export default function LoginPage() {
  const [visible, setVisible] = useState(false);
  const [serverError, setServerError] = useState("");
  const router = useRouter();
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginData>({
    resolver: zodResolver(LogInSchema),
    mode: "onTouched",
    defaultValues: { email: "", password: "", remember: false },
  });

  async function onSubmit(values: LoginData) {
  setServerError("");

  try {
    const { error } = await signin(values);
    if (error) return setServerError(error);

    router.push("/");
    router.refresh();
  } catch {
    setServerError("Something went wrong, please try again");
  }
}


  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-10 lg:grid-cols-2">
      <div className="hidden text-center lg:block">
        <img
          src={loginImage.src}
          alt="Shopping cart full of fresh vegetables"
          className="h-auto w-full rounded-2xl shadow-lg"
        />
        <h1 className="mt-6 text-3xl font-bold text-slate-800">
          FreshCart - Your One-Stop Shop for Fresh Products
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Join thousands of happy customers who trust FreshCart for their daily grocery needs
        </p>
        <ul className="mt-4 flex justify-center gap-8 text-sm text-gray-500">
          {perks.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2">
              <Icon className="text-green-600" /> {label}
            </li>
          ))}
        </ul>
      </div>

      <Card className="mx-auto block w-full max-w-xl rounded-2xl p-6 shadow-xl sm:p-11">
        <header className="mb-8 text-center">
          <p className="text-3xl font-bold text-slate-800">
            <span className="text-green-600">Fresh</span>Cart
          </p>
          <h2 className="mt-4 text-2xl font-bold text-slate-800">Welcome Back!</h2>
          <p className="mt-2 text-gray-600">Sign in to continue your fresh shopping experience</p>
        </header>

        <div className="space-y-3">
          <Button type="button" variant="outline" className="h-12 w-full rounded-xl">
            <FaGoogle className="text-red-500" /> Continue with Google
          </Button>
          <Button type="button" variant="outline" className="h-12 w-full rounded-xl">
            <FaFacebook className="text-blue-600" /> Continue with Facebook
          </Button>
        </div>

        <div className="my-6 flex items-center gap-4 text-sm text-gray-500">
          <span className="h-px flex-1 bg-gray-200" />
          OR CONTINUE WITH EMAIL
          <span className="h-px flex-1 bg-gray-200" />
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
          <div>
            <Label htmlFor="email" className="mb-2">Email Address</Label>
            <div className="relative">
              <FaEnvelope className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                autoComplete="email"
                aria-invalid={!!errors.email}
                className={inputClass}
                {...register("email")}
              />
            </div>
            {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <Label htmlFor="password">Password</Label>
              <Link href="/forgot-password" className="text-sm text-green-600 hover:underline">
                Forgot Password?
              </Link>
            </div>
            <div className="relative">
              <FaLock className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <Input
                id="password"
                type={visible ? "text" : "password"}
                placeholder="Enter your password"
                autoComplete="current-password"
                aria-invalid={!!errors.password}
                className={`${inputClass} pr-11`}
                {...register("password")}
              />
              <button
                type="button"
                onClick={() => setVisible((v) => !v)}
                aria-label={visible ? "Hide password" : "Show password"}
                className="absolute inset-y-0 right-0 px-4 text-gray-400 hover:text-green-600"
              >
                {visible ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>}
          </div>

          <div className="flex items-center gap-2">
            <Controller
              name="remember"
              control={control}
              render={({ field }) => (
                <Checkbox
                  id="remember"
                  ref={field.ref}
                  checked={field.value}
                  onCheckedChange={(checked) => field.onChange(checked === true)}
                  onBlur={field.onBlur}
                />
              )}
            />
            <Label htmlFor="remember" className="font-normal">Keep me signed in</Label>
          </div>

          {serverError && (
            <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {serverError}
            </p>
          )}

          <Button
            type="submit"
            disabled={isSubmitting}
            className="h-12 w-full rounded-xl bg-green-600 text-lg font-semibold text-white shadow-md hover:bg-green-700"
          >
            {isSubmitting ? "Signing in..." : "Sign In"}
          </Button>
        </form>

        <p className="mt-8 border-t border-gray-100 pt-6 text-center text-gray-700">
          New to FreshCart?{" "}
          <Link href="/register" className="font-semibold text-green-600 hover:underline">
            Create an account
          </Link>
        </p>

        <ul className="mt-5 flex justify-center gap-6 text-xs text-gray-500">
          {badges.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-1.5">
              <Icon /> {label}
            </li>
          ))}
        </ul>
      </Card>
    </section>
  );
}
