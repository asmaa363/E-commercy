import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";

type Category = { _id: string; name: string; image: string };

async function getCategories(): Promise<Category[]> {
  try {
    const res = await fetch("https://ecommerce.routemisr.com/api/v1/categories");
    if (!res.ok) return [];
    const data = await res.json();
    return data.data ?? [];
  } catch {
    return [];
  }
}

export default async function CategoriesPage() {
  const allCategories = await getCategories();

  return (
    <>
      <header className="bg-linear-to-br from-green-600 via-green-500 to-green-400 py-14 text-white">
        <div className="mx-auto w-[85%]">
          <h1 className="text-3xl font-bold">All Categories</h1>
          <p className="text-white/80">Browse our product categories</p>
        </div>
      </header>

      <div className="bg-gray-50 py-8">
        <div className="mx-auto w-[85%]">
          {allCategories.length > 0 ? (
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {allCategories.map((category) => (
                <Link
                  key={category._id}
                  href={`/categoriess/${category._id}`}
                  className="group rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-gray-100 transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <img src={category.image} alt={category.name} className="aspect-square w-full rounded-xl object-contain" />
                  <h3 className="mt-5 font-medium text-gray-900 group-hover:text-green-600">{category.name}</h3>
                  <span className="mt-1 flex items-center justify-center gap-1.5 text-sm text-green-600 opacity-0 group-hover:opacity-100">
                    View Subcategories <FaArrowRight className="text-xs" />
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500">No categories found.</p>
          )}
        </div>
      </div>
    </>
  );
}

