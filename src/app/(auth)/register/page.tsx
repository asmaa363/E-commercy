"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ComponentProps, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  FaCircleUser,
  FaEye,
  FaEyeSlash,
  FaFacebook,
  FaGoogle,
  FaShieldHalved,
  FaStar,
  FaTruckFast,
  FaUserPlus,
} from "react-icons/fa6";
import { RegisterData, RegisterSchema } from "@/schema/schema";
import { signup } from "@/actions/actions";


const strengthLevels = [
  { label: "Weak", bar: "w-1/3 bg-red-500", color: "text-red-600" },
  { label: "Medium", bar: "w-2/3 bg-yellow-500", color: "text-yellow-600" },
  { label: "Strong", bar: "w-full bg-green-600", color: "text-green-600" },
];

function getStrength(password: string) {
  const score = [password.length >= 8, /\d/.test(password), /[^A-Za-z0-9]/.test(password)].filter(Boolean).length;
  return strengthLevels[Math.max(score - 1, 0)];
}

type FieldProps = ComponentProps<typeof Input> & { label: string; name: string; error?: string };

function Field({ label, name, error, type = "text", ...props }: FieldProps) {
  const [visible, setVisible] = useState(false);
  const isPassword = type === "password";

  return (
    <div>
      <Label htmlFor={name} className="mb-1.5 text-gray-700">
        {label} <span className="text-red-500">*</span>
      </Label>
      <div className="relative">
        <Input
          id={name}
          name={name}
          type={isPassword && visible ? "text" : type}
          aria-invalid={!!error}
          className={`h-12 focus-visible:border-green-600 focus-visible:ring-green-600/20 ${isPassword ? "pr-11" : ""}`}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? "Hide password" : "Show password"}
            className="absolute inset-y-0 right-0 px-4 text-gray-400 hover:text-green-600"
          >
            {visible ? <FaEyeSlash /> : <FaEye />}
          </button>
        )}
      </div>
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}

function RegisterForm() {
  const [serverError, setServerError] = useState("");
  const router = useRouter();
  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterData>({
    resolver: zodResolver(RegisterSchema),
    mode: "onTouched",
    defaultValues: { name: "", email: "", password: "", rePassword: "", phone: "", terms: false },
  });
  const password = watch("password");
  const strength = getStrength(password);

  async function onSubmit(values: RegisterData) {
    setServerError("");

    try {
      const result = await signup(values);

      if (result.error) {
        setServerError(result.error);
        return;
      }

      router.push("/login");
    } catch {
      setServerError("Something went wrong, please try again");
    }
  }

  return (
    <Card className="order-1 block rounded-2xl p-6 shadow-lg sm:p-8 lg:order-2">
      <header className="mb-6 text-center">
        <h2 className="text-3xl font-semibold text-gray-700">Create Your Account</h2>
        <p className="mt-2 text-gray-600">Start your fresh journey with us today</p>
      </header>

      <div className="grid grid-cols-2 gap-3">
        <Button type="button" variant="outline" className="h-12">
          <FaGoogle className="text-red-600" /> Google
        </Button>
        <Button type="button" variant="outline" className="h-12">
          <FaFacebook className="text-blue-600" /> Facebook
        </Button>
      </div>

      <div className="my-5 flex items-center gap-4 text-sm text-gray-500">
        <span className="h-px flex-1 bg-gray-200" />
        or
        <span className="h-px flex-1 bg-gray-200" />
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <Field label="Name" {...register("name")} error={errors.name?.message} placeholder="Ali" autoComplete="name" />
        <Field label="Email" {...register("email")} error={errors.email?.message} type="email" placeholder="ali@example.com" autoComplete="email" />

        <div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Password"
              type="password"
              placeholder="Strong password"
              autoComplete="new-password"
              {...register("password", { deps: ["rePassword"] })}
              error={errors.password?.message}
            />
            <Field
              label="Confirm Password"
              type="password"
              placeholder="Repeat password"
              autoComplete="new-password"
              {...register("rePassword")}
              error={errors.rePassword?.message}
            />
          </div>

          {password && (
            <div className="mt-2 flex items-center gap-3">
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-gray-200">
                <div className={`h-full transition-all ${strength.bar}`} />
              </div>
              <span className={`text-sm ${strength.color}`}>{strength.label}</span>
            </div>
          )}
          <p className="mt-1 text-xs text-gray-500">Must be at least 8 characters with numbers and symbols</p>
        </div>

        <Field
          label="Phone Number"
          type="tel"
          placeholder="01012345678"
          autoComplete="tel"
          {...register("phone")}
          error={errors.phone?.message}
        />

        <div className="flex items-start gap-3">
          <Controller
            name="terms"
            control={control}
            render={({ field }) => (
              <Checkbox
                id="terms"
                ref={field.ref}
                checked={field.value}
                onCheckedChange={(checked) => field.onChange(checked === true)}
                onBlur={field.onBlur}
              />
            )}
          />
          <Label htmlFor="terms" className="block font-normal leading-5 text-gray-700">
            I agree to the{" "}
            <Link href="/terms" className="text-green-600 hover:underline">Terms of Service</Link> and{" "}
            <Link href="/privacy" className="text-green-600 hover:underline">Privacy Policy</Link>
          </Label>
        </div>
        {errors.terms && <p className="text-sm text-red-600">{errors.terms.message}</p>}

        {serverError && (
          <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {serverError}
          </p>
        )}

        <Button type="submit" disabled={isSubmitting} className="h-12 w-full bg-green-600 text-base text-white hover:bg-green-700">
          <FaUserPlus /> {isSubmitting ? "Creating account..." : "Create My Account"}
        </Button>
      </form>

      <p className="mt-6 border-t border-gray-100 pt-6 text-center text-gray-700">
        Already have an account?{" "}
        <Link href="/login" className="text-green-600 hover:underline">Sign In</Link>
      </p>
    </Card>
  );
}

const features = [
  { icon: FaStar, title: "Premium Quality", text: "Premium quality products sourced from trusted suppliers." },
  { icon: FaTruckFast, title: "Fast Delivery", text: "Same-day delivery available in most areas" },
  { icon: FaShieldHalved, title: "Secure Shopping", text: "Your data and payments are completely secure" },
];

const review = { name: "Customer name", text: "Customer review goes here." };

export default function RegisterPage() {
  return (
    <section className="mx-auto grid max-w-7xl items-start gap-12 px-4 py-10 lg:grid-cols-2">
      <aside className="order-2 space-y-8 lg:sticky lg:top-8 lg:order-1">
        <div>
          <h1 className="text-3xl font-bold text-gray-700 sm:text-4xl">
            Welcome to <span className="text-green-600">FreshCart</span>
          </h1>
          <p className="mt-3 text-lg text-gray-600">
            Join thousands of happy customers who enjoy fresh groceries delivered right to their doorstep.
          </p>
        </div>

        <ul className="space-y-5">
          {features.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex items-center gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-green-100 text-xl text-green-600">
                <Icon />
              </span>
              <div>
                <h2 className="font-semibold text-gray-700">{title}</h2>
                <p className="text-gray-600">{text}</p>
              </div>
            </li>
          ))}
        </ul>

        <figure className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <figcaption className="flex items-center gap-3">
            <FaCircleUser className="text-5xl text-green-500" />
            <div>
              <p className="text-gray-700">{review.name}</p>
              <div className="flex text-yellow-400">
                {Array.from({ length: 5 }, (_, i) => (
                  <FaStar key={i} />
                ))}
              </div>
            </div>
          </figcaption>
          <blockquote className="mt-4 italic text-gray-600">{review.text}</blockquote>
        </figure>
      </aside>

      <RegisterForm />
    </section>
  );
}
