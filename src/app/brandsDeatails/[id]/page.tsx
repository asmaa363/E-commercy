import { getBrandProducts, getSingleBrand } from "@/api/services/routemisr.service";
import ComponantCard from "@/app/_components/ComponantCard/ComponantCard";
import ProductLink from "@/app/_components/FeaturedProducts/ProductLink";
import NotProduct from "@/app/_components/NotProduct/NotProduct";

import Link from "next/link";
import { FaFilter, FaTags, FaXmark } from "react-icons/fa6";


export default async function BrandDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [brand, products] = await Promise.all([getSingleBrand(id), getBrandProducts(id)]);

  if (!brand) {
    return <p className="py-20 text-center text-2xl font-bold">Brand not found</p>;
  }

  return (
    <>
     
      <header className="bg-linear-to-br from-green-600 via-green-500 to-green-400 py-14 text-white">
        <div className="mx-auto w-[90%]">
          <nav className="mb-6 flex gap-2 text-sm text-white/70">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/brands">Brands</Link>
            <span>/</span>
            <span className="text-white">{brand.name}</span>
          </nav>

          <div className="flex items-center gap-5">
            <div className="grid size-16 place-items-center rounded-2xl bg-white/20 p-3">
              <img src={brand.image} alt={brand.name} className="bg-white object-contain" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">{brand.name}</h1>
              <p className="text-white/80">Shop {brand.name} products</p>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto w-[90%] py-8">
       
        <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600">
          <FaFilter /> Active Filters:
          <Link href="/products" className="flex items-center gap-2 rounded-full bg-violet-100 px-3 py-1.5 text-violet-700">
            <FaTags /> {brand.name} <FaXmark />
          </Link>
          <Link href="/products" className="underline">Clear all</Link>
        </div>

    
        {products.length === 0 ? (
         <NotProduct/>
        ) : (
          <>
            <p className="my-6 text-sm text-gray-500">Showing {products.length} products</p>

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