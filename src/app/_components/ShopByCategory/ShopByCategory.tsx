import { shopCategories } from "@/api/services/routemisr.service";
import { exo } from "@/fonts/fonts";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";


export default async function ShopByCategory() {
  
 const AllCategories= await shopCategories()

return (
    <>

        <section className="w-[90%] mx-auto my-8">
      <div className="flex items-center justify-between mb-8 px-2">
        <div className="flex items-center gap-3">
          <span className="w-1.5 h-10 bg-green-600 rounded-full" />
          <h2
            className={`${exo.className} text-2xl md:text-3xl font-bold text-gray-900`}
          >
            Shop By <span className="text-green-600">Category</span>
          </h2>
        </div>

        <Link
          href="/categoriess"
          className="flex items-center gap-2 text-green-600 font-medium hover:text-green-700 transition"
        >
          View All Categories
          <FaArrowRight className="text-sm" />
        </Link>
      </div>

      {AllCategories && AllCategories.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
          {AllCategories.map((product) => (
            <Link
              key={product._id}
              href={`/categoriess/${product._id}`}
              className="flex flex-col items-center gap-3 rounded-xl bg-white p-5 shadow-sm ring-1 ring-gray-100 transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="relative h-[100px] w-[100px] overflow-hidden rounded-full">
                <img
                  src={product.image}
                  alt={product.name}
                  className="object-cover"
                />
              </div>
              <h3 className="text-center text-gray-700">{product.name}</h3>
            </Link>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500">No Categories found.</p>
      )}
    </section>
    </>
);
}








