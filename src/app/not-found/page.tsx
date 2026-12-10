import Link from "next/link";
import {
  FaAppleWhole,
  FaCarrot,
  FaCartShopping,
  FaHouse,
  FaLeaf,
  FaSeedling,
} from "react-icons/fa6";
import GoBackButton from "../_components/GoBackButton/GoBackButton";


const destinations = [
  { label: "All Products", href: "/shop", active: true },
  { label: "Categories", href: "/categories" },
  { label: "Today's Deals", href: "/" },
  { label: "Contact Us", href: "/support" },
];

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center overflow-hidden bg-gray-50 px-4 py-12 text-center">
    
      <FaAppleWhole aria-hidden className="absolute left-[5%] top-10 text-4xl text-green-200" />
      <FaCarrot aria-hidden className="absolute right-[8%] top-28 rotate-45 text-3xl text-green-200" />
      <FaAppleWhole aria-hidden className="absolute left-[15%] top-[45%] text-2xl text-green-100" />
      <FaCarrot aria-hidden className="absolute right-[6%] top-[38%] rotate-45 text-2xl text-green-100" />
      <FaLeaf aria-hidden className="absolute bottom-[20%] left-[8%] text-4xl text-green-300" />
      <FaSeedling aria-hidden className="absolute bottom-[12%] right-[10%] text-4xl text-green-300" />

     
      <div className="relative">
        <div className="grid h-48 w-64 place-items-center rounded-3xl bg-white shadow-xl shadow-green-100">
          <FaCartShopping className="text-7xl text-green-400" />
        </div>
        <span className="absolute -right-6 -top-4 grid size-24 place-items-center rounded-full bg-green-600 text-3xl font-bold text-white shadow-xl ring-8 ring-white">
          404
        </span>
      </div>

      
      <div aria-hidden className="mt-8 flex items-center gap-4">
        <span className="size-3 rounded-full bg-green-400" />
        <span className="h-4 w-9 rounded-b-full border-b-4 border-green-400" />
        <span className="size-3 rounded-full bg-green-400" />
      </div>

      <h1 className="mt-10 text-5xl font-extrabold text-gray-900">Oops! Nothing Here</h1>
      <p className="mt-5 max-w-md text-lg text-gray-500">
        Looks like this page went out of stock! Don&apos;t worry, there&apos;s plenty more fresh content to explore.
      </p>

      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-3 rounded-xl bg-green-600 px-8 py-4 font-semibold text-white shadow-lg shadow-green-200 transition hover:bg-green-700"
        >
          <FaHouse /> Go to Homepage
        </Link>
        <GoBackButton />
      </div>

      <section className="mt-12 w-full max-w-2xl rounded-3xl bg-white p-8 shadow-sm ring-1 ring-gray-100">
        <h2 className="text-sm uppercase tracking-wider text-gray-400">Popular Destinations</h2>
        <ul className="mt-5 flex flex-wrap justify-center gap-3">
          {destinations.map(({ label, href, active }) => (
            <li key={label}>
              <Link
                href={href}
                className={`block rounded-xl px-5 py-3 text-sm font-medium transition ${
                  active
                    ? "bg-green-50 text-green-700 hover:bg-green-100"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}