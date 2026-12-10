import Link from "next/link";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaCreditCard,
} from "react-icons/fa";
import { BsCart4 } from "react-icons/bs";

const footerLinks = [
  {
    title: "Shop",
    links: [
      { name: "All Products", href: "/products" },
      { name: "Categories", href: "/categories" },
      { name: "Brands", href: "/brands" },
      { name: "Electronics", href: "/categories/electronics" },
      { name: "Men's Fashion", href: "/categories/mens-fashion" },
      { name: "Women's Fashion", href: "/categories/womens-fashion" },
    ],
  },
  {
    title: "Account",
    links: [
      { name: "My Account", href: "/account" },
      { name: "Order History", href: "/orders" },
      { name: "Wishlist", href: "/wishlist" },
      { name: "Shopping Cart", href: "/cart" },
      { name: "Sign In", href: "/login" },
      { name: "Create Account", href: "/register" },
    ],
  },
  {
    title: "Support",
    links: [
      { name: "Contact Us", href: "/contact" },
      { name: "Help Center", href: "/help" },
      { name: "Shipping Info", href: "/shipping" },
      { name: "Returns & Refunds", href: "/returns" },
      { name: "Track Order", href: "/track-order" },
    ],
  },
  {
    title: "Legal",
    links: [
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Service", href: "/terms" },
      { name: "Cookie Policy", href: "/cookies" },
    ],
  },
];

const socialLinks = [
  { icon: FaFacebookF, href: "#", label: "Facebook" },
  { icon: FaTwitter, href: "#", label: "Twitter" },
  { icon: FaInstagram, href: "#", label: "Instagram" },
  { icon: FaYoutube, href: "#", label: "YouTube" },
];

const payments = ["Visa", "Mastercard", "PayPal"];

export default function Footer() {
  return (
    
    <footer className="bg-[#101828] pt-12 ">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="md:col-span-2 lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2"
            >
              <BsCart4 className="text-2xl text-green-600" />
              <span className="text-2xl font-bold text-gray-800">FreshCart</span>
            </Link>

            <p className="mt-8 max-w-sm text-sm leading-relaxed text-gray-400">
              FreshCart is your one-stop destination for quality products. From
              fashion to electronics, we bring you the best brands at
              competitive prices with a seamless shopping experience.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-gray-300">
              <li className="flex items-center gap-3">
                <FaPhoneAlt className="shrink-0 text-base text-green-500" />
                <a href="tel:+18001234567" className="transition-colors hover:text-green-500">
                  +1 (800) 123-4567
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="shrink-0 text-base text-green-500" />
                <a
                  href="mailto:support@freshcart.com"
                  className="transition-colors hover:text-green-500"
                >
                  support@freshcart.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaMapMarkerAlt className="shrink-0 text-base text-green-500" />
                <span>123 Commerce Street, New York, NY 10001</span>
              </li>
            </ul>

            <div className="mt-6 flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-800 text-sm text-gray-300 transition-colors hover:bg-green-600 hover:text-white"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

    
          {footerLinks.map((section) => (
            <div key={section.title} className="lg:col-span-2">
              {/* Figma: 18px / line-height 28px / weight 600 */}
              <h3 className="text-lg font-semibold text-white">{section.title}</h3>

           
              <ul className="mt-5 space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                   
                    <Link
                      href={link.href}
                      className="block pb-px pt-[3px] text-sm text-gray-400 transition-colors hover:text-green-500"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

   
      <div className="mt-12 border-t border-gray-800">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-6 md:flex-row">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} FreshCart. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            {payments.map((method) => (
             
              <span key={method} className="flex items-center gap-2 text-sm text-gray-500">
                <FaCreditCard />
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
