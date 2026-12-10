"use server";

import { codeSchema, emailSchema, LoginData, LogInSchema, passwordSchema, RegisterData, RegisterSchema } from "@/schema/schema";
import { cookies } from "next/headers";




const SIGNUP_URL = "https://ecommerce.routemisr.com/api/v1/auth/signup";

export async function signup(values: RegisterData) {
  const parsed = RegisterSchema.safeParse(values);
  if (!parsed.success) return { error: "Invalid data" };

  const { name, email, password, rePassword, phone } = parsed.data;

  try {
    const res = await fetch(SIGNUP_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, rePassword, phone }),
    });
    const data = await res.json();

    if (!res.ok) {
      return { error: String(data.errors?.msg ?? data.message ?? "Registration failed") };
    }
    return { error: null };
  } catch {
    return { error: "Something went wrong, please try again" };
  }
}




const SIGNIN_URL = "https://ecommerce.routemisr.com/api/v1/auth/signin";


export async function signin(values: LoginData) {
  const parsed = LogInSchema.safeParse(values);
  if (!parsed.success) return { error: "Invalid data" };

  const { remember, ...body } = parsed.data;

  try {
    const res = await fetch(SIGNIN_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json();

    if (!res.ok || !data.token) {
      return { error: String(data.errors?.msg ?? data.message ?? "Login failed") };
    }

    (await cookies()).set("UserToken", data.token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      ...(remember && { maxAge: 60 * 60 * 24 * 30 }),
    });

    return { error: null };
  } catch {
    return { error: "Something went wrong, please try again" };
  }
}


export async function logout() {
  (await cookies()).delete("UserToken");
}





const BASE_URL = "https://ecommerce.routemisr.com/api/v1/auth";
const FALLBACK = "Something went wrong, please try again";

type ActionResult = { error?: string };

async function request(path: string, method: "POST" | "PUT", body: object): Promise<ActionResult> {
  try {
    const res = await fetch(`${BASE_URL}/${path}`, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
    });

    if (res.ok) return {};

    const data = await res.json().catch(() => null);
    return { error: data?.message ?? FALLBACK };
  } catch {
    return { error: FALLBACK };
  }
}



export async function forgotPassword(email: string) {
  const parsed = emailSchema.safeParse({ email });
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  return request("forgotPasswords", "POST", parsed.data);
}

export async function verifyResetCode(resetCode: string) {
  const parsed = codeSchema.safeParse({ resetCode });
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  return request("verifyResetCode", "POST", parsed.data);
}

export async function resetPassword(email: string, newPassword: string) {
  const user = emailSchema.safeParse({ email });
  const password = passwordSchema.safeParse({ newPassword, confirmPassword: newPassword });
  if (!user.success || !password.success) return { error: FALLBACK };
  return request("resetPassword", "PUT", { email: user.data.email, newPassword });
}
