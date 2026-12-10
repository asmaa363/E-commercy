import { FaStar, FaRegStar } from "react-icons/fa";

import WishlistButton from '../FeaturedProducts/WishlistButton';
import { productType } from "@/api/types/product.type";

import FiEyebuttom from "../FeaturedProducts/FiEyebuttom";
import FiRefreshCwbuttom from "../FeaturedProducts/FiRefreshCwbuttom";

import { exo } from "@/fonts/fonts";
import FaPlusbuttom from "../FeaturedProducts/FaPlusbuttom";

export default function ComponantCard({product} : {product :productType}) {
  return (
     <div  className={`${exo.className} p-2 w-full sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/5`}>
              <div className="group h-full bg-white border border-gray-200 rounded-lg p-5 flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-green-500">
                {/* Image + actions */}
                <div className="relative h-60 mb-4 overflow-hidden">
                  <img
                    src={product.imageCover}
                    alt={product.title}
                    className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-0 right-0 flex flex-col gap-3">
                    <WishlistButton productId={product._id} />
                    <FiRefreshCwbuttom/>
                    <FiEyebuttom/>
                  </div>
                </div>

                {/* Info */}
                <p className="text-sm text-gray-500">{product.category.name}</p>
                <h3 className="text-lg text-gray-900 mt-1 line-clamp-1">
                  {product.title.split(" ").slice(0, 2).join(" ")}
                </h3>

                <div className="flex items-center gap-1 mt-2 text-lg">
                  {[1, 2, 3, 4, 5].map((star) =>
                    star <= Math.floor(product.ratingsAverage) ? (
                      <FaStar key={star} className="text-yellow-400" />
                    ) : (
                      <FaRegStar key={star} className="text-yellow-400" />
                    )
                  )}
                  <span className="text-sm text-gray-500 ms-2">
                    {product.ratingsAverage} ({product.ratingsQuantity})
                  </span>
                </div>

                <div className="flex items-center justify-between mt-auto pt-4">
                  <span className="text-xl font-bold text-gray-900">{product.price} EGP</span>
                <FaPlusbuttom productId={product._id} />
                </div>
              </div>
            </div>
  )
}
