
import { IconType } from "react-icons";


export interface SubcategoryType {
  _id: string;
  name: string;
  slug: string;
  category: string;
}

 export interface productType {
  sold: number;
  images: string[];
  subcategory:SubcategoryType[];
  ratingsQuantity: number;
  _id: string;
  title: string;
  slug: string;
  description: string;
  quantity: number;
  price: number;
  priceAfterDiscount: number;
  imageCover: string;
  category: CategoryType;
  brand: BrandType;
  ratingsAverage: number;
  createdAt: string;
  updatedAt: string;
  id: string;
  availableCalors?:string[];
 
 
}

export interface CategoryType {
  _id: string;
  name: string;
  slug: string;
  image: string;
}

export interface BrandType {
  _id: string;
  name: string;
  slug: string;
  image: string;
}

export type Item = {
  text: string;
  icon: IconType;
  href?: string;
};

export type SlideType = {
  image: string;
  title: string;
  subtitle: string;
};

export type Feature = {
  title: string;
  description: string;
  icon: IconType;
};

export type BreadcrumbType = {
  name: string;
  href: string;
};

export type PageHeaderProps = {
  title: string;
  description: string;
  icon: IconType;
  breadcrumbs: BreadcrumbType[];
};


export type BrandProduct = {
  _id: string;
  title: string;
  imageCover: string;
  price: number;
};
