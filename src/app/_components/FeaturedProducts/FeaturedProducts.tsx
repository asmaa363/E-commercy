import { getAllProduct } from "@/api/services/routemisr.service";
import ComponantCard from "../ComponantCard/ComponantCard";
import ProductLink from "./ProductLink";
import { exo } from "@/fonts/fonts";



export default async function FeaturedProducts() {

  const allProducts = await getAllProduct();

  return (
    <>
      <div className="w-[90%] mx-auto my-8">
        {/* Title */}
        <div className="flex items-center gap-3 mb-8 px-2">
          <span className="w-1.5 h-10 bg-green-600 rounded-full" />
          <h2 className={`${exo.className} text-2xl md:text-3xl font-bold text-gray-900`}>
            Featured <span className="text-green-600">Products</span>
          </h2>
        </div>

        <div className="flex flex-wrap">
          {allProducts?.map((product) => (

        <ProductLink key={product.id} href={`/productDetailes/${product.id}`} className="contents">
            <ComponantCard product={product} />
          </ProductLink>
          ))}
        </div>
      </div>
    </>
  );
}