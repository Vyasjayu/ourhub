
"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ChevronRight,
  Star,
  Sparkles,
  ArrowUpRight,
  ShieldCheck,
  SearchX,
  MoveRight,
} from "lucide-react";

import { useLanguage } from "@/context/LanguageContext";

interface Props {
  search?: string;
  onMoreClick: () => void;
}

const categories = [
  {
    id: 1,
    title: "Pooja Booking",
    image: "/banners/premium-pooja.png",
    rating: "4.9",
    link: "/pooja",
    tag: "Sacred",
  },
  {
    id: 2,
    title: "Electrician",
    image: "/images/offers/electrician.jpg",
    rating: "4.8",
    link: "/services/electrician",
    tag: "Expert",
  },
  {
    id: 3,
    title: "AC Repair",
    image: "/images/offers/ac.jpg",
    rating: "4.8",
    link: "/services/ac-repair",
    tag: "Trending",
  },
  {
    id: 4,
    title: "Event Management",
    image: "/images/categories/events.png",
    rating: "4.9",
    link: "/eventManagement",
    tag: "Premium",
  },
  {
    id: 5,
    title: "Web Development",
    image: "/images/categories/web-development.png",
    rating: "5.0",
    link: "/web-development",
    tag: "Popular",
  },
  {
    id: 6,
    title: "Construction",
    image: "/images/categories/construction.png",
    rating: "4.8",
    link: "/construction",
    tag: "Trusted",
  },
];

export default function PopularCategories({
  search = "",
  onMoreClick,
}: Props) {
  const { language } = useLanguage();
  const isHindi = language === "hi";

  const t = {
    eyebrow: isHindi ? "हमारी सर्विसेज" : "EXPLORE OUR SERVICES",

    popular: isHindi ? "लोकप्रिय" : "Popular",

    categories: isHindi ? "कैटेगरी" : "Categories",

    subtitle: isHindi
      ? "आपकी हर जरूरत के लिए भरोसेमंद प्रोफेशनल सर्विसेज, सब कुछ एक ही जगह।"
      : "Discover professional and reliable services for all your everyday needs.",

    viewAll: isHindi ? "सभी देखें" : "View All",

    verified: isHindi ? "भरोसेमंद सर्विस" : "TRUSTED SERVICE",

    quality: isHindi
      ? "प्रोफेशनल सर्विस और बेहतर अनुभव"
      : "Professional service, better experience",

    explore: isHindi ? "सर्विस देखें" : "Explore Service",

    noServices: isHindi
      ? "कोई सर्विस नहीं मिली"
      : "No Services Found",

    tryAnother: isHindi
      ? "किसी दूसरे शब्द से सर्च करके देखें।"
      : "Try searching with a different keyword.",

    clearSearch: isHindi ? "सभी कैटेगरी देखें" : "View All Categories",

    rating: isHindi ? "रेटिंग" : "Rating",
  };

  const hindiTitles: Record<number, string> = {
    1: "पूजा बुकिंग",
    2: "इलेक्ट्रीशियन",
    3: "एसी रिपेयर",
    4: "इवेंट मैनेजमेंट",
    5: "वेब डेवलपमेंट",
    6: "कंस्ट्रक्शन",
  };

  const hindiTags: Record<string, string> = {
    Sacred: "पवित्र",
    Expert: "एक्सपर्ट",
    Trending: "ट्रेंडिंग",
    Premium: "प्रीमियम",
    Popular: "लोकप्रिय",
    Trusted: "भरोसेमंद",
  };

  const getCategoryTitle = (id: number, title: string) =>
    isHindi ? hindiTitles[id] || title : title;

  const getCategoryTag = (tag: string) =>
    isHindi ? hindiTags[tag] || tag : tag;

  const normalizedSearch = search.trim().toLocaleLowerCase();

  const filteredCategories = categories.filter((category) => {
    const searchableText = [
      category.title,
      getCategoryTitle(category.id, category.title),
      category.tag,
      getCategoryTag(category.tag),
    ]
      .join(" ")
      .toLocaleLowerCase();

    return searchableText.includes(normalizedSearch);
  });

  return (
    <section className="relative w-full">

      {/* SECTION HEADING */}
      <div className="mb-6 flex items-end justify-between gap-3 sm:mb-8">

        <div className="min-w-0">

          <div className="mb-2.5 flex items-center gap-2">
            <span className="h-[2px] w-7 rounded-full bg-[#D4A63C]" />

            <span className="text-[9px] font-extrabold tracking-[2px] text-[#B88722] sm:text-[10px]">
              {t.eyebrow}
            </span>
          </div>

          <h2 className="text-xl font-extrabold tracking-tight text-[#172B45] sm:text-2xl lg:text-[30px]">
            {t.popular}{" "}
            <span className="text-[#B88722]">
              {t.categories}
            </span>
          </h2>

          <p className="mt-2 max-w-[500px] text-[11px] leading-5 text-slate-500 sm:text-sm">
            {t.subtitle}
          </p>

        </div>

        <button
          type="button"
          onClick={onMoreClick}
          className="group inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#E9D9B5] bg-white px-3 py-2.5 text-[10px] font-bold text-[#946C1B] shadow-sm transition-all duration-300 hover:border-[#D4A63C] hover:bg-[#FFF9EC] active:scale-95 sm:px-4 sm:text-xs"
        >
          {t.viewAll}

          <ChevronRight
            size={15}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </button>

      </div>

      {/* CATEGORY GRID */}
      {filteredCategories.length > 0 ? (

        <div
          className="
            -mx-1 flex snap-x snap-mandatory gap-3 overflow-x-auto px-1 pb-5
            [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
            sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0
            lg:grid-cols-3
          "
        >

          {filteredCategories.map((category) => (

            <Link
              key={category.id}
              href={category.link}
              className="
                group relative flex w-[235px] shrink-0 snap-start flex-col
                overflow-hidden rounded-[22px]
                border border-[#E9E2D5] bg-white
                shadow-[0_5px_22px_rgba(23,43,69,0.055)]
                transition-all duration-300
                hover:-translate-y-1
                hover:border-[#D4A63C]/60
                hover:shadow-[0_16px_38px_rgba(23,43,69,0.12)]
                sm:w-full sm:rounded-[24px]
              "
            >

              {/* IMAGE */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F5F2EB]">

                <Image
                  src={category.image}
                  alt={getCategoryTitle(category.id, category.title)}
                  fill
                  sizes="(max-width: 639px) 235px, (max-width: 1023px) 45vw, 30vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#102039]/55 via-transparent to-[#102039]/10" />

                {/* Category Tag */}
                <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/70 bg-white/95 px-3 py-1.5 shadow-sm backdrop-blur-md">

                  <Sparkles
                    size={11}
                    className="text-[#B88722]"
                  />

                  <span className="text-[9px] font-extrabold tracking-wide text-[#172B45]">
                    {getCategoryTag(category.tag)}
                  </span>

                </div>

                {/* Rating */}
                <div className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-[#172B45]/90 px-2.5 py-1.5 text-white shadow-lg backdrop-blur-md">

                  <Star
                    size={12}
                    fill="currentColor"
                    className="text-[#F4C542]"
                  />

                  <span className="text-[11px] font-extrabold">
                    {category.rating}
                  </span>

                </div>

              </div>

              {/* CARD CONTENT */}
              <div className="flex flex-1 flex-col p-4 sm:p-5">

                {/* Verified */}
                <div className="flex items-center gap-1.5">

                  <ShieldCheck
                    size={14}
                    className="shrink-0 text-emerald-600"
                  />

                  <span className="text-[9px] font-extrabold tracking-[1px] text-emerald-700">
                    {t.verified}
                  </span>

                </div>

                {/* Title */}
                <h3 className="mt-2.5 line-clamp-1 text-[15px] font-extrabold tracking-tight text-[#172B45] sm:text-base">
                  {getCategoryTitle(category.id, category.title)}
                </h3>

                {/* Description */}
                <p className="mt-1.5 min-h-[32px] text-[10px] leading-5 text-slate-500 sm:text-[11px]">
                  {t.quality}
                </p>

                {/* Bottom CTA */}
                <div className="mt-4 flex items-center justify-between border-t border-[#F0EBE1] pt-3.5">

                  <span className="text-[11px] font-extrabold text-[#A87919]">
                    {t.explore}
                  </span>

                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E9D9B5] bg-[#FFF9EC] text-[#B88722] transition-all duration-300 group-hover:border-[#D4A63C] group-hover:bg-[#D4A63C] group-hover:text-white">
                    <ArrowUpRight
                      size={17}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>

                </div>

              </div>

              {/* Bottom Accent */}
              <div className="h-[3px] w-full origin-left scale-x-0 bg-gradient-to-r from-[#B88722] to-[#F4C542] transition-transform duration-500 group-hover:scale-x-100" />

            </Link>

          ))}

        </div>

      ) : (

        /* EMPTY STATE */
        <div className="flex flex-col items-center justify-center rounded-[24px] border border-dashed border-[#DCCDAE] bg-[#FFFCF6] px-5 py-12 text-center">

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#E9D9B5] bg-[#FFF9EC] text-[#B88722]">
            <SearchX size={24} />
          </div>

          <h3 className="mt-4 text-base font-extrabold text-[#172B45]">
            {t.noServices}
          </h3>

          <p className="mt-2 text-xs text-slate-500">
            {t.tryAnother}
          </p>

          <button
            type="button"
            onClick={onMoreClick}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#172B45] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#294766] active:scale-95"
          >
            {t.clearSearch}
            <MoveRight size={15} />
          </button>

        </div>

      )}

      {/* MOBILE SCROLL INDICATOR */}
      {filteredCategories.length > 1 && (
        <div className="mt-1 flex items-center justify-center gap-1.5 sm:hidden">
          <span className="h-1.5 w-7 rounded-full bg-[#D4A63C]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#E5DFD2]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#E5DFD2]" />
        </div>
      )}

    </section>
  );
}
