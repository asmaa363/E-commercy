import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function requireUser() {
  const token = (await cookies()).get("UserToken")?.value;
  if (!token) redirect("/login");

  const res = await fetch("https://ecommerce.routemisr.com/api/v1/auth/verifyToken", {
    headers: { token },
    cache: "no-store",
  });
  if (!res.ok) redirect("/login");

  const data = await res.json();
  return { token, user: data.decoded };
}