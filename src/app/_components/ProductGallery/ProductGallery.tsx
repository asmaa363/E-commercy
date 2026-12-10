"use client";

import { useState } from "react";

export default function ProductGallery({ images, title }: { images: string[]; title: string }) {
  const [active, setActive] = useState(0);

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
    
      <div className="flex h-[480px] items-center justify-center overflow-hidden">
        <img src={images[active]} alt={title} className="h-full w-full object-contain" />
      </div>

     
      <div className="mt-4 grid grid-cols-3 gap-3">
        {images.map((img, index) => (
          <button
            key={img}
            type="button"
            onClick={() => setActive(index)}
            className={`h-40 overflow-hidden rounded-md border-4 p-1 transition-colors ${
              active === index ? "border-green-600" : "border-transparent hover:border-gray-200"
            }`}
          >
            <img src={img} alt={`${title} ${index + 1}`} className="h-full w-full object-contain" />
          </button>
        ))}
      </div>
    </div>
  );
}