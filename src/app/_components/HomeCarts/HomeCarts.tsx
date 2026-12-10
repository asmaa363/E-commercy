import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";
import { exo } from "@/fonts/fonts";
import { promos } from "@/api/services/map.service";



export default function HomeCarts() {
  return (
    <section className="w-[90%] mx-auto my-10">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {promos.map(
          ({ badge, badgeIcon: BadgeIcon,title, desc,discount, code,button,href,gradient,buttonText,}) => (
            <div
              key={title}
              className={`relative overflow-hidden rounded-xl bg-gradient-to-br ${gradient} p-8 text-white`}
            >
         
              <span className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-white/10" />
              <span className="absolute -bottom-10 -left-10 h-28 w-28 rounded-full bg-white/10" />

              <div className="relative z-10">
                
                <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1.5 text-sm font-medium">
                  <BadgeIcon />
                  {badge}
                </span>

              
                <h3
                  className={`${exo.className} mt-4 text-2xl font-bold md:text-3xl`}
                >
                  {title}
                </h3>
                <p className="mt-2 text-m text-white/90">{desc}</p>

               
                <div className="mt-6 flex flex-wrap items-baseline gap-4">
                  <span className={`${exo.className} text-3xl font-bold`}>
                    {discount}
                  </span>
                  <span className="text-sm text-white/90">
                    Use code: <b className="text-white">{code}</b>
                  </span>
                </div>

                
                <Link
                  href={href}
                  className={`mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold ${buttonText} transition hover:scale-105 hover:shadow-lg`}
                >
                  {button}
                  <FaArrowRight className="text-sm" />
                </Link>
              </div>
            </div>
          )
        )}
      </div>
    </section>
  );
}