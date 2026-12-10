import { BrandType, CategoryType, productType } from "../types/product.type";

export async function getAllProduct(): Promise<productType[] | undefined> {
    try {
      const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products`);
      const data = await res.json();
      return data.data;
    } catch (err) {
      return undefined;
    }
  }
 
  export async function getSingleProduct(id:string):Promise <productType |undefined > {
    try {
      const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products/${id}`);
      const data = await res.json();
      return data.data;
    } catch (err) {
      return undefined;
    }
  }

 export async function shopCategories() :Promise<CategoryType[] | undefined>{
    try{
   const res= await fetch(`https://ecommerce.routemisr.com/api/v1/categories`)
   if (!res.ok) return undefined;
   const data = await res.json();
   return data.data;
    }
    catch(err){
        return undefined;
    }
    }
export async function getCategoryProducts(
  id: string
): Promise<NonNullable<Awaited<ReturnType<typeof getAllProduct>>>> {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/products?category[in]=${id}`
    );
    if (!res.ok) return [];
    const data = await res.json();
    return data.data ?? [];
  } catch {
    return [];
  }
}

   export async function getAllBrands(): Promise<BrandType[] | undefined> {
      try {
        const res = await fetch("https://ecommerce.routemisr.com/api/v1/brands");
        if (!res.ok) return undefined;
        const data = await res.json();
        return data.data;
      } catch (err) {
        return undefined;
      }
    }

      export async function getSingleBrand(id:string):Promise <BrandType |undefined > {
    try {
      const res = await fetch(`https://ecommerce.routemisr.com/api/v1/brands/${id}`);
      if (!res.ok) return undefined;
    const data = await res.json();
    return data.data;
  } catch {
    return undefined;
  }
  }

 export async function getBrandProducts(
  id: string
): Promise<NonNullable<Awaited<ReturnType<typeof getAllProduct>>>> {
  try {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products?brand=${id}`);
    if (!res.ok) return [];
    const data = await res.json();
    return data.data ?? [];
  } catch {
    return [];
  }
}


const CATALOG_URL = "https://ecommerce.routemisr.com/api/v1";

async function getData(path: string) {
  try {
    const res = await fetch(`${CATALOG_URL}${path}`);
    if (!res.ok) return undefined;
    return (await res.json()).data;
  } catch {
    return undefined;
  }
}

type Item = { _id: string; name: string; image: string };
type Sub = { _id: string; name: string; category: string };

export async function getCategories(): Promise<Item[]> {
  return (await getData("/categories")) ?? [];
}
export async function getSingleCategory(id: string): Promise<Item | undefined> {
  return getData(`/categories/${id}`);
}
export async function getSubCategoriesOnCategory(id: string): Promise<Sub[]> {
  return (await getData(`/categories/${id}/subcategories`)) ?? [];
}
export async function getSingleSubCategory(id: string): Promise<Sub | undefined> {
  return getData(`/subcategories/${id}`);
}
export async function getSubCategoryProducts(
  id: string
): Promise<NonNullable<Awaited<ReturnType<typeof getAllProduct>>>> {
  return (await getData(`/products?subcategory=${id}`)) ?? [];
}