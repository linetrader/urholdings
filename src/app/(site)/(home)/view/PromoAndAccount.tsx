"use client";

import Image, { type StaticImageData } from "next/image";
import { RightPanel } from "./RightPanel";

type Props = { promoImage: StaticImageData };

export function PromoAndAccount({ promoImage }: Props) {
  return (
    <div className="grid items-stretch gap-6 md:grid-cols-3">
      <figure className="md:col-span-2 rounded-2xl shadow-sm overflow-hidden">
        <div className="relative h-[320px] md:h-[360px] lg:h-[400px]">
          <Image
            src={promoImage}
            alt="프로모션 이미지"
            fill
            className="object-cover object-center"
            sizes="(min-width:768px) 66vw, 100vw"
            priority
          />
        </div>
      </figure>
      <RightPanel />
    </div>
  );
}
