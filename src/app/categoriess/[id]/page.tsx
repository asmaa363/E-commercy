import Link from "next/link";
import { FaArrowLeft, FaArrowRight, FaFolderOpen } from "react-icons/fa6";
import NotProduct from "@/app/_components/NotProduct/NotProduct";

const API = "https://ecommerce.routemisr.com/api/v1";

type Category = { _id: string; name: string; image: string };
type Sub = { _id: string; name: string };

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

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const category = await getData<Category>(`/categories/${id}`);
  if (!category) {
    return <p className="py-20 text-center text-2xl font-bold">Category not found</p>;
  }

  const subs = (await getData<Sub[]>(`/categories/${id}/subcategories`)) ?? [];

  return (
    <>
      <header className="bg-linear-to-br from-green-600 via-green-500 to-green-400 py-10 text-white">
        <div className="mx-auto w-[85%]">
          <nav className="mb-6 flex gap-2 text-sm text-white/70">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link href="/categoriess" className="hover:text-white">Categories</Link>
            <span>/</span>
            <span className="font-medium text-white">{category.name}</span>
          </nav>

          <div className="flex items-center gap-6">
            <div className="grid size-20 shrink-0 place-items-center rounded-2xl bg-white/20 p-3 shadow-lg">
              <img src={category.image} alt={category.name} className="size-14 bg-white object-contain" />
            </div>
            <div>
              <h1 className="text-4xl font-bold">{category.name}</h1>
              <p className="mt-2 text-lg text-white/80">Choose a subcategory to browse products</p>
            </div>
          </div>
        </div>
      </header>

      <main className="min-h-[50vh] bg-gray-50 py-12">
        <div className="mx-auto w-[85%]">
          <Link href="/categoriess" className="inline-flex items-center gap-3 text-gray-600 hover:text-green-600">
            <FaArrowLeft /> Back to Categories
          </Link>

          {subs.length === 0 ? (
            <NotProduct />
          ) : (
            <>
              <h2 className="mb-6 mt-8 text-xl font-bold text-gray-900">
                {subs.length} Subcategories in {category.name}
              </h2>

              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {subs.map((sub) => (
                  <Link
                    key={sub._id}
                    href={`/subcategories/${sub._id}`}
                    className="group min-h-64 rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-green-200 hover:shadow-xl"
                  >
                    <span className="grid size-[70px] place-items-center rounded-xl bg-green-50 text-3xl text-green-600 transition group-hover:bg-green-100">
                      <FaFolderOpen />
                    </span>

                    <h3 className="mt-6 text-xl font-bold text-gray-900 group-hover:text-green-600">
                      {sub.name}
                    </h3>

                    <span className="mt-3 flex items-center gap-3 text-green-600 opacity-0 transition group-hover:opacity-100">
                      Browse Products <FaArrowRight />
                    </span>
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>
      </main>
    </>
  );
}