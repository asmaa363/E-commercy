import FeaturedProducts from "./_components/FeaturedProducts/FeaturedProducts";
import MySlider from "./_components/MySlider/MySlider";
import Facelitace from "./_components/Facelitace/Facelitace";
import ShopByCategory from "./_components/ShopByCategory/ShopByCategory";
import { heroSlides } from "@/api/services/map.service";
import HomeCarts from "./_components/HomeCarts/HomeCarts";
// import {lazy} from "react"
// const LazyShopByCategoryComponent =  lazy( ()=> import("./_components/ShopByCategory/ShopByCategory"))



export default function Home() {
  return (
    <>
      <MySlider height="h-120" slides={heroSlides} />
      <Facelitace/>
      <ShopByCategory/>
      <HomeCarts/>
      <FeaturedProducts />
    </>
  );
}