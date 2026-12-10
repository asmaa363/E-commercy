import { brandcrumbs } from "@/api/services/map.service";
import { exo } from "@/fonts/fonts";
import Link from "next/link";
import { FaTags  } from "react-icons/fa6";


export default function BrandsHeader() {
  return (
    <>
       <div  className={`${exo.className} bg-[linear-gradient(135deg,#7f22fe_0%,#8e51ff_50%,#c27aff_100%)]`}>
            <div className="container mx-auto px-4 py-14">
              
              <div className="mb-6 flex items-center gap-2 text-sm">
                {brandcrumbs.map((crumb, index) => {
                  const isLast = index === brandcrumbs.length - 1;
                  return (
                    <div key={crumb.name} className="flex items-center gap-2">
                      <Link
                        href={crumb.href}
                        className={
                          isLast
                            ? "font-medium text-white"
                            : "text-white/80 transition-colors hover:text-white"
                        }
                      >
                        {crumb.name}
                      </Link>
                      {!isLast && <span className="text-white/60">/</span>}
                    </div>
                  );
                })}
              </div>
      
            
              <div className="flex items-center gap-6">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-white/20 text-4xl text-white shadow-lg ring-1 ring-white/30">
                  <FaTags  />
                </div>
      
                <div>
                  <h1 className="text-3xl font-bold text-white md:text-4xl">Top Brands</h1>
                  <p className="mt-1 text-base text-white/90 md:text-lg">
                   Shop from your favorite brands
                  </p>
                </div>
              </div>
            </div>
          </div>
    </>
  )
}
