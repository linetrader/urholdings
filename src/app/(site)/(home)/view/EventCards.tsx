"use client";

import Image from "next/image";
import type { EventCardData } from "../types/home";

type Props = { items: ReadonlyArray<EventCardData> };

export function EventCards({ items }: Props) {
  return (
    <div className="grid gap-6 sm:grid-cols-3">
      {items.map((c, idx) => (
        <div
          key={c.title}
          className="overflow-hidden rounded-2xl bg-white shadow-sm"
        >
          <div className="relative aspect-[4/3] flex items-center justify-center bg-gray-50">
            <Image
              src={c.img}
              alt={c.title}
              className="object-contain object-center p-8 w-full h-full"
              sizes="(min-width:1280px) 20vw, (min-width:768px) 33vw, 100vw"
              priority={idx === 0}
            />
          </div>
          <div className="p-4">
            <h3 className="font-semibold">{c.title}</h3>
            <p className="mt-1 text-sm text-gray-500">{c.period}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
