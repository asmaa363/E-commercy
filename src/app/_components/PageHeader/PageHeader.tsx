
import Link from "next/link";
import { exo } from "@/fonts/fonts";
import { PageHeaderProps } from "@/api/types/product.type";

export default function PageHeader({
  title,
  description,
  icon: Icon,
  breadcrumbs,
}: PageHeaderProps) {
  return (
    <div
      className={`${exo.className} bg-[linear-gradient(135deg,#16A34A_0%,#22C55E_50%,#4ADE80_100%)]`}
    >
      <div className="container mx-auto px-4 py-14">
       
        <div className="mb-6 flex items-center gap-2 text-sm">
          {breadcrumbs.map((crumb, index) => {
            const isLast = index === breadcrumbs.length - 1;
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
            <Icon />
          </div>

          <div>
            <h1 className="text-3xl font-bold text-white md:text-4xl">
              {title}
            </h1>
            <p className="mt-1 text-base text-white/90 md:text-lg">
              {description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}