 import {
  FaTruck,
  FaShieldHalved,
  FaArrowRotateLeft,
  FaHeadset,
  FaFire,
  FaWandMagicSparkles,
} from "react-icons/fa6";

import { SlideType } from "@/api/types/product.type";
import img2 from "../../assets/images/vegetables2.jpg";
 
 export const features = [
  {
    icon: FaTruck,
    title: "Free Shipping",
    desc: "On orders over 500 EGP",
    iconColor: "text-blue-500",
    bg: "bg-blue-50",
  },
  {
    icon: FaShieldHalved,
    title: "Secure Payment",
    desc: "100% secure transactions",
    iconColor: "text-emerald-500",
    bg: "bg-emerald-50",
  },
  {
    icon: FaArrowRotateLeft,
    title: "Easy Returns",
    desc: "14-day return policy",
    iconColor: "text-orange-500",
    bg: "bg-orange-50",
  },
  {
    icon: FaHeadset,
    title: "24/7 Support",
    desc: "Dedicated support team",
    iconColor: "text-purple-500",
    bg: "bg-purple-50",
  },
];


export const heroSlides: SlideType[] = [
  {
    image: img2.src,
    title: "Fresh Products Delivered to your Door",
    subtitle: "Get 20% off your first order",
  },
  {
    image: img2.src,
    title: "Premium Quality Guaranteed",
    subtitle: "Fresh from farm to your table",
  },
  {
    image: img2.src,
    title: "Fast & Free Delivery",
    subtitle: "Same day delivery available",
  },
];

export const promos = [
  {
    badge: "Deal of the Day",
    badgeIcon: FaFire,
    title: "Fresh Organic Fruits",
    desc: "Get up to 40% off on selected organic fruits",
    discount: "40% OFF",
    code: "ORGANIC40",
    button: "Shop Now",
    href: "/shop",
    gradient: "from-emerald-500 to-emerald-700",
    buttonText: "text-green-600",
  },
  {
    badge: "New Arrivals",
    badgeIcon: FaWandMagicSparkles,
    title: "Exotic Vegetables",
    desc: "Discover our latest collection of premium vegetables",
    discount: "25% OFF",
    code: "FRESH25",
    button: "Explore Now",
    href: "/shop",
    gradient: "from-orange-500 to-rose-500",
    buttonText: "text-orange-500",
  },
];

export const breadcrumbs = [
  { name: "Home", href: "/" },
  { name: "All Products", href: "" },
];
export const brandcrumbs = [
  { name: "Home", href: "/" },
  { name: "Brands", href: "" },
];