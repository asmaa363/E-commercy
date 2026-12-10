import Link from "next/link";
import { getAllProduct } from "@/api/services/routemisr.service";
import ComponantCard from "@/app/_components/ComponantCard/ComponantCard";
import ProductLink from "@/app/_components/FeaturedProducts/ProductLink";
import NotProduct from "@/app/_components/NotProduct/NotProduct";

const API = "https://ecommerce.routemisr.com/api/v1";

type SubCategory = { _id: string; name: string; category: string };
type Products = NonNullable<Awaited<ReturnType<typeof getAllProduct>>>;

async function getData<T>(path: string): Promise<T | undefined> {
  try {
    const res = await fetch(`${API}${path}`, { cache: "no-store" });
    if (!res.ok) return undefined;
    const json = await res.json();
    return json.data;
  } catch {
    return undefined;
  }
}

export default async function SubCategoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const sub = await getData<SubCategory>(`/subcategories/${id}`);

  if (!sub) {
    return <p className="py-20 text-center text-2xl font-bold">Subcategory not found</p>;
  }

  const products = (await getData<Products>(`/products?subcategory=${id}`)) ?? [];

  return (
    <>
      <header className="bg-linear-to-br from-green-600 via-green-500 to-green-400 py-14 text-white">
        <div className="mx-auto w-[90%]">
          <nav className="mb-6 flex gap-2 text-sm text-white/70">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href={`/categoriess/${sub.category}`}>Category</Link>
            <span>/</span>
            <span className="text-white">{sub.name}</span>
          </nav>
          <h1 className="text-3xl font-bold">{sub.name}</h1>
          <p className="text-white/80">Shop {sub.name} products</p>
        </div>
      </header>

      <main className="mx-auto w-[90%] py-8">
        {products.length === 0 ? (
          <NotProduct />
        ) : (
          <>
            <p className="mb-6 text-sm text-gray-500">Showing {products.length} products</p>
            <div className="flex flex-wrap">
              {products.map((product) => (
                <ProductLink key={product._id} href={`/productDetailes/${product._id}`} className="contents">
                  <ComponantCard product={product} />
                </ProductLink>
              ))}
            </div>
          </>
        )}
      </main>
    </>
  );
}