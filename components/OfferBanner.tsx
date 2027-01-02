
"use client";

import Image from "next/image";
import Link from "next/link";

export default function OfferBanner() {
  return (
    <section className="mt-8 w-full">
      <Link
        href="/offers"
        aria-label="Explore OurHub special offers"
        className="
          group relative block w-full
          overflow-hidden rounded-2xl
          border border-[#E8D7AC]
          bg-[#FFF9EC]
          shadow-[0_8px_25px_rgba(23,43,69,0.07)]
          transition-all duration-300
          hover:-translate-y-0.5
          hover:border-[#D4A63C]
          hover:shadow-[0_14px_32px_rgba(23,43,69,0.13)]
          active:scale-[0.99]
          sm:rounded-[22px]
        "
      >
        <div className="
          relative aspect-[2/1] w-full
          overflow-hidden
          sm:aspect-[2.5/1]
          lg:aspect-[3.2/1]
        ">
          <Image
            src="/images/offers/offer.png"
            alt="OurHub Special Offers"
            fill
            priority
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1200px"
            className="
              object-cover object-center
              transition-transform duration-700
              ease-out
              group-hover:scale-[1.025]
            "
          />

          <div className="
            pointer-events-none absolute inset-0
            bg-gradient-to-r
            from-[#172B45]/10
            via-transparent
            to-transparent
          " />

          <div className="
            pointer-events-none absolute inset-0
            rounded-2xl ring-1 ring-inset
            ring-white/20
            sm:rounded-[22px]
          " />
        </div>
      </Link>
    </section>
  );
}
