"use client";

import { ReactNode } from "react";
import { useRouter } from "next/navigation";

export default function ProductLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  const router = useRouter();

  return (
    <div
      className="contents cursor-pointer"
      onClick={() => router.push(href)}
      onMouseEnter={() => router.prefetch(href)}
    >
      {children}
    </div>
  );
}