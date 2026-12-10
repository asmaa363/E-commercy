import { CartItem } from "@/api/types/checkout.type";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import CheckoutForm from "../_components/CheckoutForm/CheckoutForm";



async function getCart(token: string) {
  const res = await fetch("https://ecommerce.routemisr.com/api/v1/cart", {
    headers: { token },
    cache: "no-store",
  });
  if (!res.ok) return null;
  return res.json();
}

export default async function CheckoutPage() {
  const token = (await cookies()).get("UserToken")?.value;
  if (!token) redirect("/login");

  const cart = await getCart(token);
  const products = cart?.data?.products ?? [];

  if (products.length === 0) redirect("/cart");

  const items: CartItem[] = products.map((p: any) => ({
    id: p.product.id ?? p.product._id,
    title: p.product.title,
    image: p.product.imageCover,
    price: p.price,
    count: p.count,
  }));

  const total: number = cart.data.totalCartPrice;

  return <CheckoutForm items={items} total={total} />;
}






