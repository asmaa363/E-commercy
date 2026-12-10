import { Item } from "@/api/types/product.type";
import { exo } from "@/fonts/fonts";

import Link from "next/link";
import type { IconType } from "react-icons";
import { FaTruck, FaGift, FaUserPlus } from "react-icons/fa";
import { FiPhone, FiMail, FiUser } from "react-icons/fi";



const promos: Item[] = [
  { text: "Free Shipping on Orders 500 EGP", icon: FaTruck },
  { text: "New Arrivals Daily", icon: FaGift },
];

const contacts: Item[] = [
  { text: "+1 (800) 123-4567", icon: FiPhone, href: "tel:+18001234567" },
  { text: "support@freshcart.com", icon: FiMail, href: "mailto:support@freshcart.com" },
];

const authLinks: Item[] = [
  { text: "Sign In", icon: FiUser, href: "/login" },
  { text: "Sign Up", icon: FaUserPlus, href: "/register" },
];

export default function TopPage() {
  return (
    <div className={`${exo.className} hidden border-b border-gray-100 bg-white lg:block`}>
      <div className="container mx-auto flex h-10 items-center justify-between px-4 text-sm text-gray-600 ">
        {/* Left: promos */}
        <div className="flex items-center gap-8">
          {promos.map(({ text, icon: Icon }) => (
            <div key={text} className="flex items-center gap-2">
              <Icon className="text-green-600" />
              <span>{text}</span>
            </div>
          ))}
        </div>

        
        <div className="flex items-center gap-6">
          {contacts.map(({ text, icon: Icon, href }) => (
            <a
              key={text}
              href={href}
              className="flex items-center gap-2 transition-colors hover:text-green-600"
            >
              <Icon className="text-gray-500" />
              <span>{text}</span>
            </a>
          ))}

         
          <div className="h-5 w-px bg-gray-200" />

          {authLinks.map(({ text, icon: Icon, href }) => (
            <Link
              key={text}
              href={href!}
              className="flex items-center gap-2 transition-colors hover:text-green-600"
            >
              <Icon className="text-gray-500" />
              <span>{text}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}