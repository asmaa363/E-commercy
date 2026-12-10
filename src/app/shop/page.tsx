
import { getAllProduct } from "@/api/services/routemisr.service";
import ComponantCard from "../_components/ComponantCard/ComponantCard";
import PageHeader from "../_components/PageHeader/PageHeader";
import { exo } from "@/fonts/fonts";
import { FaBoxOpen } from "react-icons/fa6";


  
export default async function Shop() {

  const allProducts = await getAllProduct();
  return (
    <>
    <PageHeader
  title="All Products"
  description="Explore our complete product collection"
  icon={FaBoxOpen}
  breadcrumbs={[
    { name: "Home", href: "/" },
    { name: "Shop", href: "/shop" },
  ]}
/>
    <div className="flex items-center pt-[32] pb-[32]  px-[16] mx-[80]">
            
              <p className={`${exo.className}  text-s md:text-s text-gray-500`}>
                Showing 40 products
              </p>
            </div>
      <div className="w-[90%] mx-auto my-2">
      
      <div className="flex flex-wrap">
        {allProducts?.map((product) => (
      <ComponantCard key={product.id} product={product}/>
        ))}
      </div>
        </div>
    </>
  )
}
