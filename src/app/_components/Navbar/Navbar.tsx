
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BsCart4 } from "react-icons/bs";
import {
  FaSearch,
  FaRegHeart,
  FaShoppingCart,
  FaHeadset,
  FaBars,
} from "react-icons/fa";
import { FiChevronDown, FiX } from "react-icons/fi";
import { useCartCount } from "@/lib/useCartCount";
import { useWishlistCount } from "@/lib/useWishlistCount";


const navLinks = [
  { name: "Home", href: "/" },
  { name: "Shop", href: "/shop" },
  { name: "Categories", href: "/categories", hasDropdown: true },
  { name: "Brands", href: "/brands" },
];

const categories = [
{ name: "All Categories", href: "/categories" },
{ name: "Electronics", href: "/categories/electronics" },
{ name: "Women's Fashion", href: "/categories/womens-fashion" },
{ name: "Men's Fashion", href: "/categories/mens-fashion" },
{ name: "Beauty & Health", href: "/categories/BeautyANDHealth" },
];


const actionIcons = [
  { name: "Wishlist", href: "/wishlist", icon: FaRegHeart },
  { name: "shoppingcart", href: "/shoppingcart", icon: FaShoppingCart },

];


const mobileIcons = actionIcons;


const drawerActions = [
  {
    name: "Wishlist",
    href: "/wishlist",
    icon: FaRegHeart,
    circle: "bg-red-50 text-red-500",
  },
  {
    name: "shoppingcart",
    href: "/shoppingcart",
    icon: FaShoppingCart,
    circle: "bg-green-50 text-green-600",
  },
];

const authButtons = [
  {
    name: "Sign In",
    href: "/login",
    className: "bg-green-600 text-white hover:bg-green-700 border-green-600",
  },
  {
    name: "Sign Up",
    href: "/register",
    className: "bg-white text-green-600 hover:bg-green-50 border-green-600",
  },
];


function Logo() {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-1.5">
      <BsCart4 className="text-2xl text-green-600" />
      <span className="text-2xl font-bold text-gray-800">FreshCart</span>
    </Link>
  );
}

function CountBadge({ count }: { count: number }) {
  if (count <= 0)  return null;
  return (
    <span className="absolute -right-3 -top-3 grid h-5 min-w-5 place-items-center rounded-full bg-green-600 px-1 text-[11px] font-bold text-white">
      {count > 99 ? "99+" : count}
    </span>
  );
}

function SearchBar({rounded = "rounded-full", placeholder,}: { rounded?: string; placeholder: string;})  {
  return (
    <form
      action="/products"
      className={`flex w-full items-center border border-gray-200 bg-gray-50 p-1 ps-4 ${rounded}`}
    >
      <input
        type="search"
        name="q"
        placeholder={placeholder}
        className="w-full bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400"
      />
      <button
        type="submit"
        aria-label="Search"
        className={`flex h-9 w-9 shrink-0 items-center justify-center bg-green-600 text-sm text-white transition-colors hover:bg-green-700 ${
          rounded === "rounded-full" ? "rounded-full" : "rounded-lg"
        }`}
      >
        <FaSearch />
      </button>
    </form>
  );
}


export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const cartCount = useCartCount();
  const wishlistCount = useWishlistCount();

  
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

 
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

 const isActive = (href: string) =>
  href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-gray-100 bg-white shadow-sm">
      <nav className="container mx-auto flex h-16 items-center gap-6 px-4">
        <Logo />

    
        <div className="hidden flex-1 lg:block">
          <SearchBar placeholder="Search for products, brands and more..." />
        </div>

       
        <ul className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <li key={link.name} className="group relative">
              <Link
                href={link.href}
                className={`flex items-center gap-1 py-5 text-[15px] font-medium transition-colors hover:text-green-600 ${
                  isActive(link.href) ? "text-green-600" : "text-gray-700"
                }`}
              >
                {link.name}
                {link.hasDropdown && (
                  <FiChevronDown className="text-sm transition-transform group-hover:rotate-180" />
                )}
              </Link>

              {link.hasDropdown && (
                <div className="invisible absolute left-0 top-full w-52 rounded-xl border border-gray-100 bg-white py-2 opacity-0 shadow-lg transition-all group-hover:visible group-hover:opacity-100">
                  {categories.map((cat) => (
                    <Link
                      key={cat.name}
                      href={cat.href}
                      className="block px-4 py-2 text-sm text-gray-700 transition-colors hover:bg-green-50 hover:text-green-600"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>

      
        <div className="hidden items-center gap-6 lg:flex">
          <Link href="/support" className="flex items-center gap-2 border-e border-gray-200 pe-6">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-green-50 text-green-600">
              <FaHeadset />
            </span>
            <span className="leading-tight">
              <span className="block text-xs text-gray-400">Support</span>
              <span className="block text-xs font-semibold text-gray-800">24/7 Help</span>
            </span>
          </Link>

        {actionIcons.map(({ name, href, icon: Icon }) => (
  <Link
    key={name}
    href={href}
    aria-label={name}
    className="relative text-xl text-gray-500 transition-colors hover:text-green-600"
  >
    <Icon />

    {href === "/wishlist" && (
      <CountBadge count={wishlistCount} />
    )}

    {href === "/shoppingcart" && (
      <CountBadge count={cartCount} />
    )}
  </Link>
))}

          <Link
            href="/login"
            className="rounded-full bg-green-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-green-700"
          >
            Sign In
          </Link>
        </div>

        {/* Mobile header icons + menu button */}
        <div className="ms-auto flex items-center gap-5 lg:hidden">
         {mobileIcons.map(({ name, href, icon: Icon }) => (
  <Link
    key={name}
    href={href}
    aria-label={name}
    className="relative text-xl text-gray-500 transition-colors hover:text-green-600"
  >
    <Icon />
    {href === "/shoppingcart" && <CountBadge count={cartCount} />}
  </Link>
))}
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="Open menu"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-green-600 text-lg text-white transition-colors hover:bg-green-700"
          >
            <FaBars />
          </button>
        </div>
      </nav>

    
    
      <div
        onClick={() => setIsOpen(false)}
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity lg:hidden ${
          isOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      />

     
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-sm flex-col overflow-y-auto bg-white shadow-xl transition-transform duration-300 lg:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
       
        <div className="flex items-center justify-between border-b border-gray-100 bg-gray-50/60 p-4">
          <Logo />
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close menu"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-gray-100 text-xl text-gray-600 transition-colors hover:bg-gray-200"
          >
            <FiX />
          </button>
        </div>

        
        <div className="border-b border-gray-100 p-4">
          <SearchBar rounded="rounded-xl" placeholder="Search products..." />
        </div>

        <div className="flex flex-1 flex-col p-4">
         
          <ul className="space-y-1 border-b border-gray-100 pb-4">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className={`block rounded-lg px-5 py-3 text-base font-medium transition-colors hover:bg-green-50 hover:text-green-600 ${
                    isActive(link.href) ? "bg-green-50 text-green-600" : "text-gray-700"
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

        
          <ul className="space-y-1 border-b border-gray-100 py-4">
            {drawerActions.map(({ name, href, icon: Icon, circle }) => (
              <li key={name}>
                <Link
                  href={href}
                  className="flex items-center gap-4 rounded-lg px-5 py-2 text-base font-medium text-gray-700 transition-colors hover:bg-gray-50"
                >
                  <span className={`flex h-11 w-11 items-center justify-center rounded-full ${circle}`}>
                    <Icon />
                  </span>
                  {name}
                </Link>
              </li>
            ))}
          </ul>

        
          <div className="grid grid-cols-2 gap-4 py-6">
            {authButtons.map((btn) => (
              <Link
                key={btn.name}
                href={btn.href}
                className={`rounded-xl border-2 py-3 text-center text-base font-semibold transition-colors ${btn.className}`}
              >
                {btn.name}
              </Link>
            ))}
          </div>

          
          <Link
            href="/contact"
            className="flex items-center gap-4 rounded-xl border border-gray-100 bg-gray-50 p-5"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-green-100 text-green-600">
              <FaHeadset />
            </span>
            <span>
              <span className="block text-sm font-semibold text-gray-800">Need Help?</span>
              <span className="block text-sm text-green-600">Contact Support</span>
            </span>
          </Link>
        </div>
      </aside>
    </header>
  );
}