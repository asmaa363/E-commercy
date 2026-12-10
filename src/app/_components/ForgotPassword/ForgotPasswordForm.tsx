"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { IconType } from "react-icons";
import { FaEnvelope, FaKey, FaLock, FaSpinner } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { codeSchema, CodeValues, emailSchema, EmailValues, passwordSchema, PasswordValues } from "@/schema/schema";
import { forgotPassword, resetPassword, verifyResetCode } from "@/actions/actions";



const steps = [
  { id: "email", icon: FaEnvelope, title: "Forgot Password?", subtitle: "No worries, we'll send you a reset code" },
  { id: "code", icon: FaKey, title: "Check Your Email", subtitle: "Enter the reset code we sent you" },
  { id: "password", icon: FaLock, title: "New Password", subtitle: "Choose a new password for your account" },
] as const;

export default function ForgotPasswordForm() {
  const [stepIndex, setStepIndex] = useState(0);
  const [email, setEmail] = useState("");
  const step = steps[stepIndex];

  return (
    <>
      <header className="text-center">
        <p className="text-3xl font-bold text-gray-800">
          <span className="text-green-600">Fresh</span>Cart
        </p>
        <h1 className="mt-5 text-2xl font-bold text-gray-800">{step.title}</h1>
        <p className="mt-2 text-gray-600">{step.subtitle}</p>
      </header>

      <Stepper current={stepIndex} />

      {step.id === "email" && (
        <EmailStep
          onDone={(value) => {
            setEmail(value);
            setStepIndex(1);
          }}
        />
      )}
      {step.id === "code" && <CodeStep onDone={() => setStepIndex(2)} />}
      {step.id === "password" && <PasswordStep email={email} />}
    </>
  );
}

function Stepper({ current }: { current: number }) {
  return (
    <ol className="my-10 flex items-center justify-center gap-2">
      {steps.map(({ id, icon: Icon, title }, index) => (
        <li key={id} className="flex items-center gap-2" aria-current={index === current ? "step" : undefined}>
          <span
            className={`flex size-12 items-center justify-center rounded-full ${
              index <= current ? "bg-green-600 text-white" : "bg-gray-100 text-gray-400"
            } ${index === current ? "ring-4 ring-green-100" : ""}`}
          >
            <Icon aria-hidden="true" />
            <span className="sr-only">{title}</span>
          </span>
          {index < steps.length - 1 && (
            <span className={`h-0.5 w-12 sm:w-20 ${index < current ? "bg-green-600" : "bg-gray-200"}`} />
          )}
        </li>
      ))}
    </ol>
  );
}

function EmailStep({ onDone }: { onDone: (email: string) => void }) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<EmailValues>({ resolver: zodResolver(emailSchema), defaultValues: { email: "" } });

  const onSubmit = async ({ email }: EmailValues) => {
    const { error } = await forgotPassword(email);
    if (error) return setError("root", { message: error });
    onDone(email);
  };

  return (
    <form key="email" onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      <Field id="email" label="Email Address" icon={FaEnvelope} error={errors.email?.message}>
        <Input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="Enter your email address"
          className="h-14 rounded-xl pl-14"
          {...register("email")}
        />
      </Field>
      <Submit loading={isSubmitting} error={errors.root?.message}>Send Reset Code</Submit>
    </form>
  );
}

function CodeStep({ onDone }: { onDone: () => void }) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<CodeValues>({ resolver: zodResolver(codeSchema), defaultValues: { resetCode: "" } });

  const onSubmit = async ({ resetCode }: CodeValues) => {
    const { error } = await verifyResetCode(resetCode);
    if (error) return setError("root", { message: error });
    onDone();
  };

  return (
    <form key="code" onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      <Field id="resetCode" label="Reset Code" icon={FaKey} error={errors.resetCode?.message}>
        <Input
          id="resetCode"
          inputMode="numeric"
          autoComplete="one-time-code"
          placeholder="Enter the reset code"
          className="h-14 rounded-xl pl-14"
          {...register("resetCode")}
        />
      </Field>
      <Submit loading={isSubmitting} error={errors.root?.message}>Verify Code</Submit>
    </form>
  );
}

function PasswordStep({ email }: { email: string }) {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<PasswordValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: { newPassword: "", confirmPassword: "" },
  });

  const onSubmit = async ({ newPassword }: PasswordValues) => {
    const { error } = await resetPassword(email, newPassword);
    if (error) return setError("root", { message: error });
    router.push("/login");
  };

  return (
    <form key="password" onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      <Field id="newPassword" label="New Password" icon={FaLock} error={errors.newPassword?.message}>
        <Input
          id="newPassword"
          type="password"
          autoComplete="new-password"
          placeholder="Enter your new password"
          className="h-14 rounded-xl pl-14"
          {...register("newPassword")}
        />
      </Field>
      <Field id="confirmPassword" label="Confirm Password" icon={FaLock} error={errors.confirmPassword?.message}>
        <Input
          id="confirmPassword"
          type="password"
          autoComplete="new-password"
          placeholder="Confirm your new password"
          className="h-14 rounded-xl pl-14"
          {...register("confirmPassword")}
        />
      </Field>
      <Submit loading={isSubmitting} error={errors.root?.message}>Reset Password</Submit>
    </form>
  );
}

function Field({
  id,
  label,
  icon: Icon,
  error,
  children,
}: {
  id: string;
  label: string;
  icon: IconType;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="font-semibold text-gray-700">{label}</Label>
      <div className="relative">
        <Icon aria-hidden="true" className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" />
        {children}
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}

function Submit({
  loading,
  error,
  children,
}: {
  loading: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      <Button
        type="submit"
        disabled={loading}
        className="h-16 w-full rounded-xl bg-green-700 text-lg font-semibold text-white shadow-lg hover:bg-green-800"
      >
        {loading ? <FaSpinner className="animate-spin" aria-label="Loading" /> : children}
      </Button>
    </>
  );
}
