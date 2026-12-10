import { features } from "@/api/services/map.service";
import { exo } from "@/fonts/fonts";

export default function Facelitace() {
  return (
    <section className={`${exo.className} relative bg-gray-50 py-10`}>
      {/* top gradient line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-green-500 to-transparent" />

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, desc, iconColor, bg }) => (
            <div
              key={title}
              className="flex items-center gap-4 rounded-xl bg-white p-3 shadow-sm ring-1 ring-gray-100 transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${bg}`}
              >
                <Icon className={`text-l ${iconColor}`} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{title}</h3>
                <p className="text-sm text-gray-600">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}