
import { features } from "@/api/services/map.service";
import { exo } from "@/fonts/fonts";


export default function PageBottom() {
  return (
    <div className="border-y border-green-100 bg-green-50">
      <div className="container mx-auto grid grid-cols-1 gap-6 px-4 py-5 sm:grid-cols-2 lg:grid-cols-4">
        {features.map(({ title, desc, icon: Icon }) => (
          <div key={title} className="flex items-center gap-4">
            <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-xl bg-green-100 text-xl text-green-600">
              <Icon />
            </div>

            <div className={`${exo.className}`}>
              <h3 className="text-sm font-semibold text-gray-800">{title}</h3>
              <p className="text-sm text-gray-500">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}