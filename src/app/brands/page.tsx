import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";
import BrandsHeader from "../_components/BrandsHeader/BrandsHeader";
import { getAllBrands } from "@/api/services/routemisr.service";


export default async function Brands() {
  const allBrands = await getAllBrands();

  return (
    <div>
      <BrandsHeader />

      <div className="bg-gray-50 py-8">
        <div className="w-[85%] mx-auto  ">
          {allBrands && allBrands.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-5">
              {allBrands.map((brand) => (
                <Link
                  key={brand._id}
                  href={`/brandsDeatails/${brand._id}`}
                  className="group flex min-h-[300px] flex-col rounded-2xl border border-transparent bg-white  p-6 shadow-sm ring-1 ring-gray-100 transition duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-xl hover:shadow-purple-100/60"
                >
                 
                  <div className="aspect-square w-full rounded-xl bg-gray-50 p-4">
                    <div className="relative h-full w-full bg-white">
                      <img
                        src={brand.image}
                        alt={brand.name}
                        className="object-contain"
                      />
                    </div>
                  </div>

                  <div className="mt-5 text-center">
                    <h3 className="font-medium text-gray-900 transition-colors group-hover:text-purple-600">
                      {brand.name}
                    </h3>

                    <span className="mt-1 flex max-h-0 items-center justify-center gap-1.5 overflow-hidden text-sm text-purple-600 opacity-0 transition-all duration-300 group-hover:max-h-6 group-hover:opacity-100">
                      View Products
                      <FaArrowRight className="text-xs" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500">No brands found.</p>
          )}
        </div>
      </div>
    </div>
  );
}