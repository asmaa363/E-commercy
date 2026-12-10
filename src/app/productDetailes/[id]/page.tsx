
import { getSingleProduct } from "@/api/services/routemisr.service";
import ProductActions from "@/app/_components/ProductActions/ProductActions";
import ProductGallery from "@/app/_components/ProductGallery/ProductGallery";
import Link from "next/link";
import { FaHome, FaStar, FaRegStar } from "react-icons/fa";
import { FiChevronRight } from "react-icons/fi";


export default async function productDetailes(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const id = params.id;

 
  const myproduct = await getSingleProduct(id);

  if (!myproduct) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-gray-800">Product not found</h1>
        <Link href="/" className="mt-4 inline-block text-green-600 hover:underline">
          Back to Home
        </Link>
      </div>
    );
  }

  const breadcrumbs = [
    { name: "Home", href: "/", icon: FaHome },
    { name: myproduct.category?.name, href: `/categoriess/${myproduct.category?._id}` },
    { name: myproduct.subcategory?.[0]?.name, href: `/categories/${myproduct.category?._id}` },
    { name: myproduct.title },
  ].filter((crumb) => crumb.name);

  const badges = [
    { name: myproduct.category?.name, className: "bg-green-50 text-green-700" },
    { name: myproduct.brand?.name, className: "bg-gray-100 text-gray-700" },
  ].filter((badge) => badge.name);

  const inStock = myproduct.quantity > 0;


  return (
    <div className="container mx-auto px-4 py-6">
      {/* Breadcrumbs */}
      <div className="mb-8 flex flex-wrap items-center gap-3 text-sm">
        {breadcrumbs.map((crumb, index) => {
          const isLast = index === breadcrumbs.length - 1;
          const Icon = crumb.icon;
          return (
            <div key={crumb.name} className="flex items-center gap-3">
              {isLast || !crumb.href ? (
                <span className="font-medium text-gray-900">{crumb.name}</span>
              ) : (
                <Link
                  href={crumb.href}
                  className="flex items-center gap-1.5 text-gray-500 transition-colors hover:text-green-600"
                >
                  {Icon && <Icon />}
                  {crumb.name}
                </Link>
              )}
              {!isLast && <FiChevronRight className="text-gray-400" />}
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
   
        <div className="lg:col-span-4">
          <ProductGallery images={myproduct.images} title={myproduct.title} />
        </div>

       
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm md:p-8 lg:col-span-8">
     
          <div className="flex flex-wrap gap-3">
            {badges.map((badge) => (
              <span
                key={badge.name}
                className={`rounded-full px-4 py-1.5 text-sm font-medium ${badge.className}`}
              >
                {badge.name}
              </span>
            ))}
          </div>

          <h1 className="mt-4 text-3xl font-bold text-gray-900">{myproduct.title}</h1>

         
          <div className="mt-3 flex items-center gap-1 text-xl">
            {[1, 2, 3, 4, 5].map((star) =>
              star <= Math.floor(myproduct.ratingsAverage) ? (
                <FaStar key={star} className="text-yellow-400" />
              ) : (
                <FaRegStar key={star} className="text-yellow-400" />
              )
            )}
            <span className="ms-3 text-base text-gray-600">
              {myproduct.ratingsAverage} ({myproduct.ratingsQuantity} reviews)
            </span>
          </div>

          <p className="mt-6 text-3xl font-bold text-gray-900">{myproduct.price} EGP</p>

         
          <span
            className={`mt-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-base font-medium ${
              inStock ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"
            }`}
          >
            <span className={`h-2 w-2 rounded-full ${inStock ? "bg-green-500" : "bg-red-500"}`} />
            {inStock ? "In Stock" : "Out of Stock"}
          </span>

          <hr className="my-8 border-gray-100" />

          <p className="text-lg leading-relaxed text-gray-700">{myproduct.description}</p>

        
          <ProductActions
  productId={myproduct._id}
  price={myproduct.price}
  stock={myproduct.quantity}
/>
        </div>
      </div>
    </div>
  );
}