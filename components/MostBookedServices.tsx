
"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ChevronRight,
  Star,
  ArrowRight,
  X,
  Search,
  Sparkles,
  ArrowUpRight,
  CheckCircle2,
  Crown,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

interface Props {
  search?: string;
}

const services = [
  {
    id: 1,
    title: "Pooja Booking",
    image: "/banners/premium-pooja.png",
    rating: "4.9",
    link: "/pooja",
    tag: "Spiritual",
  },
  {
    id: 2,
    title: "Astrology",
    image: "/images/categories/astrology.jpg",
    rating: "4.8",
    link: "/religious/astrology",
    tag: "Guidance",
  },
  {
    id: 3,
    title: "AC Repair",
    image: "/images/offers/ac.jpg",
    rating: "4.8",
    link: "/services/ac-repair",
    tag: "Home Care",
  },
  {
    id: 4,
    title: "Electrician",
    image: "/images/offers/electrician.jpg",
    rating: "4.8",
    link: "/services/electrician",
    tag: "Expert",
  },
  {
    id: 5,
    title: "Carpenter",
    image: "/home-services/carpentry.jpg",
    rating: "4.7",
    link: "/services/carpenter",
    tag: "Popular",
  },
  {
    id: 6,
    title: "Wedding Planner",
    image: "/images/offers/wedding.png",
    rating: "5.0",
    link: "/eventManagement",
    tag: "Premium",
  },
  {
    id: 7,
    title: "Vastu",
    image: "/images/vastu/vastu-hero.jpg",
    rating: "4.9",
    link: "/religious/vastu",
    tag: "Spiritual",
  },
  {
    id: 8,
    title: "Home Cleaning",
    image: "/home-services/home-cleaning.jpg",
    rating: "4.8",
    link: "/home-service",
    tag: "Trusted",
  },
  {
    id: 9,
    title: "Plumber",
    image: "/images/offers/plumber.png",
    rating: "4.7",
    link: "/home-service",
    tag: "Home Care",
  },
  {
    id: 10,
    title: "Painter",
    image: "/images/offers/painter.png",
    rating: "4.8",
    link: "/home-service",
    tag: "Expert",
  },
  {
    id: 11,
    title: "Car Service",
    image: "/images/offers/car-service.png",
    rating: "4.8",
    link: "/automobile",
    tag: "Auto",
  },
  {
    id: 12,
    title: "Bike Service",
    image: "/images/offers/bike-service.png",
    rating: "4.7",
    link: "/automobile",
    tag: "Auto",
  },
  {
    id: 13,
    title: "AC Installation",
    image: "/images/offers/ac.png",
    rating: "4.8",
    link: "/home-service",
    tag: "Home Care",
  },
  {
    id: 14,
    title: "Home Appliance",
    image: "/images/categories/home.png",
    rating: "4.7",
    link: "/home-service",
    tag: "Repair",
  },
  {
    id: 15,
    title: "Event Management",
    image: "/images/categories/events.png",
    rating: "4.9",
    link: "/eventManagement",
    tag: "Events",
  },
  {
    id: 16,
    title: "Web Development",
    image: "/images/categories/software.png",
    rating: "4.9",
    link: "/web-development",
    tag: "Digital",
  },
];

export default function MostBookedServices({
  search = "",
}: Props) {
  const { language } = useLanguage();
  const isHindi = language === "hi";

  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [sheetSearch, setSheetSearch] = useState("");

  const t = {
    eyebrow: isHindi ? "ग्राहकों की पसंद" : "CUSTOMER FAVORITES",
    most: isHindi ? "सबसे" : "Most",
    booked: isHindi ? "पसंदीदा सेवाएं" : "Booked Services",
    subtitle: isHindi
      ? "आपकी जरूरतों के लिए भरोसेमंद और पसंदीदा सेवाएं"
      : "Trusted services chosen by our customers",
    viewAll: isHindi ? "सभी देखें" : "View All",
    verified: isHindi
      ? "वेरिफाइड प्रोफेशनल्स • भरोसेमंद सर्विस"
      : "VERIFIED PROFESSIONALS • TRUSTED SERVICE",
    exploreMore: isHindi ? "और सेवाएं देखें" : "Explore All Services",
    bookNow: isHindi ? "बुक करें" : "Book Now",
    noServices: isHindi ? "कोई सेवा नहीं मिली" : "No Services Found",
    tryAnother: isHindi
      ? "किसी अन्य नाम से खोजने का प्रयास करें।"
      : "Try searching with another keyword.",
    marketplace: isHindi ? "OURHUB मार्केटप्लेस" : "OURHUB MARKETPLACE",
    explore: isHindi ? "सभी सेवाएं" : "Explore Services",
    sheetSubtitle: isHindi
      ? "अपनी जरूरत के लिए सही सर्विस चुनें"
      : "Find the right service for your needs",
    searchPlaceholder: isHindi
      ? "अपनी सर्विस खोजें..."
      : "Search services...",
    available: isHindi ? "उपलब्ध सेवाएं" : "AVAILABLE SERVICES",
    services: isHindi ? "सेवाएं" : "SERVICES",
    book: isHindi ? "बुक करें" : "Book",
    clearSearch: isHindi ? "सर्च साफ करें" : "Clear Search",
    closeServices: isHindi ? "सेवाएं बंद करें" : "Close services",
    close: isHindi ? "बंद करें" : "Close",
    searchClear: isHindi ? "सर्च साफ करें" : "Clear search",
  };

  const getServiceTitle = (
    service: (typeof services)[number]
  ) => {
    if (!isHindi) return service.title;

    const hindiTitles: Record<number, string> = {
      1: "पूजा बुकिंग",
      2: "ज्योतिष",
      3: "एसी रिपेयर",
      4: "इलेक्ट्रीशियन",
      5: "बढ़ई सेवा",
      6: "वेडिंग प्लानर",
      7: "वास्तु",
      8: "होम क्लीनिंग",
      9: "प्लंबर",
      10: "पेंटर",
      11: "कार सर्विस",
      12: "बाइक सर्विस",
      13: "एसी इंस्टॉलेशन",
      14: "होम अप्लायंस",
      15: "इवेंट मैनेजमेंट",
      16: "वेब डेवलपमेंट",
    };

    return hindiTitles[service.id] || service.title;
  };

  const getServiceTag = (tag: string) => {
    if (!isHindi) return tag;

    const hindiTags: Record<string, string> = {
      Spiritual: "आध्यात्मिक",
      Guidance: "मार्गदर्शन",
      "Home Care": "होम केयर",
      Expert: "एक्सपर्ट",
      Popular: "लोकप्रिय",
      Premium: "प्रीमियम",
      Trusted: "भरोसेमंद",
      Auto: "ऑटो",
      Repair: "रिपेयर",
      Events: "इवेंट्स",
      Digital: "डिजिटल",
    };

    return hindiTags[tag] || tag;
  };

  const matchesService = (
    service: (typeof services)[number],
    query: string
  ) => {
    const value = query.trim().toLowerCase();

    if (!value) return true;

    return [
      service.title,
      getServiceTitle(service),
      service.tag,
      getServiceTag(service.tag),
    ].some((item) => item.toLowerCase().includes(value));
  };

  const filteredServices = services.filter((service) =>
    matchesService(service, search)
  );

  const sheetServices = services.filter((service) =>
    matchesService(service, sheetSearch)
  );

  const openSheet = () => {
    setSheetSearch("");
    setIsSheetOpen(true);
  };

  const closeSheet = () => {
    setIsSheetOpen(false);
    setSheetSearch("");
  };

  useEffect(() => {
    if (!isSheetOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsSheetOpen(false);
        setSheetSearch("");
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isSheetOpen]);

  const ServiceCard = ({
    service,
    index,
    compact = false,
  }: {
    service: (typeof services)[number];
    index: number;
    compact?: boolean;
  }) => (
    <Link
      href={service.link}
      onClick={compact ? closeSheet : undefined}
      className="
        group flex min-w-0 flex-col overflow-hidden
        rounded-2xl border border-[#E9EDF3]
        bg-white shadow-[0_5px_20px_rgba(23,43,69,0.055)]
        transition-all duration-300
        hover:-translate-y-1 hover:border-[#D4A63C]/60
        hover:shadow-[0_14px_30px_rgba(23,43,69,0.11)]
        active:scale-[0.98]
      "
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5F7FA]">
        <Image
          src={service.image}
          alt={getServiceTitle(service)}
          fill
          sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 240px"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#172B45]/45 via-transparent to-transparent" />

        <div className="absolute left-2.5 top-2.5 flex items-center gap-1 rounded-full border border-white/70 bg-white/95 px-2 py-1 shadow-sm backdrop-blur">
          <Star size={10} fill="currentColor" className="text-[#D4A63C]" />
          <span className="text-[10px] font-bold text-[#172B45]">
            {service.rating}
          </span>
        </div>

        <div className="absolute bottom-2.5 right-2.5 flex h-7 w-7 items-center justify-center rounded-full border border-white/30 bg-white/90 text-[#172B45] shadow-sm transition-all group-hover:bg-[#D4A63C] group-hover:text-white">
          <ArrowUpRight size={15} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-3 sm:p-3.5">
        <div className="mb-2 flex min-h-[17px] items-center gap-1.5">
          <Crown
            size={11}
            className="shrink-0 text-[#B88722]"
          />
          <span className="truncate text-[9px] font-bold uppercase tracking-[0.8px] text-[#A47B28]">
            {getServiceTag(service.tag)}
          </span>
        </div>

        <h3 className="line-clamp-2 min-h-[38px] text-[13px] font-bold leading-[1.4] text-[#172B45] sm:text-sm">
          {getServiceTitle(service)}
        </h3>

        <div className="mt-3 flex items-center justify-between border-t border-[#EEF0F4] pt-2.5">
          <span className="text-[10px] font-semibold text-[#68778A]">
            {t.bookNow}
          </span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FFF8E9] text-[#A47B28] transition-all group-hover:bg-[#D4A63C] group-hover:text-white">
            <ArrowRight size={13} />
          </span>
        </div>
      </div>
    </Link>
  );

  return (
    <>
      <section className="relative mt-10">
        <div className="pointer-events-none absolute -left-10 top-20 h-40 w-40 rounded-full bg-[#F4C542]/[0.07] blur-[75px]" />

        {/* SECTION HEADER */}
        <div className="relative mb-6 flex items-end justify-between gap-3">
          <div className="min-w-0">
            <div className="mb-2 flex items-center gap-2">
              <span className="h-px w-5 bg-[#D4A63C]" />
              <Sparkles size={13} className="text-[#B88722]" />
              <span className="text-[9px] font-extrabold tracking-[1.8px] text-[#A47B28] sm:text-[10px]">
                {t.eyebrow}
              </span>
            </div>

            <h2 className="text-[23px] font-extrabold tracking-tight text-[#172B45] sm:text-[28px]">
              {t.most}{" "}
              <span className="text-[#B88722]">{t.booked}</span>
            </h2>

            <p className="mt-1.5 max-w-md text-[11px] leading-relaxed text-[#718096] sm:text-xs">
              {t.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={openSheet}
            className="
              group mb-1 flex shrink-0 items-center gap-1.5
              rounded-xl border border-[#E8D7AC]
              bg-[#FFF9EC] px-3 py-2.5
              text-[10px] font-bold text-[#956D1E]
              transition-all hover:border-[#D4A63C]
              hover:bg-[#FFF2D5] active:scale-95
            "
          >
            {t.viewAll}
            <ChevronRight
              size={14}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </button>
        </div>

        {/* SERVICES GRID */}
        {filteredServices.length > 0 ? (
          <>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
              {filteredServices.slice(0, 8).map((service, index) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  index={index}
                />
              ))}
            </div>

            {/* TRUST STRIP */}
            <div className="mt-5 flex items-center justify-center gap-2 rounded-xl border border-[#E9EDF3] bg-[#F8FAFD] px-3 py-3">
              <CheckCircle2
                size={15}
                className="shrink-0 text-[#B88722]"
              />
              <span className="text-center text-[9px] font-semibold tracking-wide text-[#65758A] sm:text-[10px]">
                {t.verified}
              </span>
            </div>

            {/* EXPLORE BUTTON */}
            <div className="mt-5 flex justify-center">
              <button
                type="button"
                onClick={openSheet}
                className="
                  group flex items-center gap-2.5
                  rounded-xl bg-[#172B45] px-5 py-3
                  text-[11px] font-bold text-white
                  shadow-[0_7px_18px_rgba(23,43,69,0.15)]
                  transition-all hover:-translate-y-0.5
                  hover:bg-[#223C5C] active:scale-95
                "
              >
                <span>{t.exploreMore}</span>
                <ArrowRight
                  size={15}
                  className="text-[#E4BD68] transition-transform group-hover:translate-x-1"
                />
              </button>
            </div>
          </>
        ) : (
          <div className="rounded-2xl border border-[#E9EDF3] bg-white px-6 py-10 text-center shadow-sm">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF8E9]">
              <Search size={20} className="text-[#B88722]" />
            </div>
            <h3 className="mt-4 text-sm font-bold text-[#172B45]">
              {t.noServices}
            </h3>
            <p className="mt-1 text-[11px] text-[#8491A2]">
              {t.tryAnother}
            </p>
          </div>
        )}
      </section>

      {/* PREMIUM SERVICE BOTTOM SHEET */}
      {isSheetOpen && (
        <div className="fixed inset-0 z-[200]">
          {/* BACKDROP */}
          <button
            type="button"
            aria-label={t.closeServices}
            onClick={closeSheet}
            className="absolute inset-0 h-full w-full bg-[#101D2D]/65 backdrop-blur-[4px]"
          />

          {/* SHEET */}
          <div
            role="dialog"
            aria-modal="true"
            aria-label={t.explore}
            className="
              absolute bottom-0 left-0 right-0 mx-auto
              flex max-h-[90dvh] w-full max-w-[620px]
              flex-col overflow-hidden rounded-t-[28px]
              border-x border-t border-[#E7D8B6]
              bg-white shadow-[0_-20px_70px_rgba(0,0,0,0.22)]
            "
          >
            {/* HANDLE */}
            <div className="flex justify-center pt-3">
              <div className="h-1 w-11 rounded-full bg-[#D9DEE7]" />
            </div>

            {/* SHEET HEADER */}
            <div className="flex items-start justify-between px-5 pb-4 pt-5 sm:px-6">
              <div>
                <div className="flex items-center gap-2">
                  <Sparkles size={13} className="text-[#B88722]" />
                  <span className="text-[9px] font-extrabold tracking-[1.7px] text-[#A47B28]">
                    {t.marketplace}
                  </span>
                </div>

                <h2 className="mt-2 text-[23px] font-extrabold tracking-tight text-[#172B45]">
                  {t.explore}
                </h2>

                <p className="mt-1 text-[11px] text-[#7B899A]">
                  {t.sheetSubtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={closeSheet}
                aria-label={t.close}
                className="
                  flex h-10 w-10 shrink-0 items-center
                  justify-center rounded-xl border
                  border-[#E8ECF1] bg-[#F8FAFD]
                  text-[#64748B] transition-all
                  hover:border-[#D4A63C] hover:text-[#A47B28]
                  active:scale-90
                "
              >
                <X size={18} />
              </button>
            </div>

            {/* SEARCH */}
            <div className="px-5 pb-4 sm:px-6">
              <div className="
                flex h-[48px] items-center rounded-xl
                border border-[#E5EAF0] bg-[#F8FAFD]
                px-3 transition-all
                focus-within:border-[#D4A63C]
                focus-within:bg-white
                focus-within:shadow-[0_0_0_3px_rgba(212,166,60,0.09)]
              ">
                <Search size={17} className="shrink-0 text-[#A47B28]" />

                <input
                  type="text"
                  value={sheetSearch}
                  onChange={(e) => setSheetSearch(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  aria-label={t.searchPlaceholder}
                  className="
                    ml-2 min-w-0 flex-1 bg-transparent
                    text-xs font-medium text-[#172B45]
                    outline-none placeholder:text-[#9AA5B3]
                  "
                />

                {sheetSearch && (
                  <button
                    type="button"
                    onClick={() => setSheetSearch("")}
                    aria-label={t.searchClear}
                    className="ml-2 flex h-7 w-7 items-center justify-center rounded-full text-[#8793A2] hover:bg-[#EDF0F4]"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>
            </div>

            {/* RESULTS INFO */}
            <div className="flex items-center justify-between border-b border-[#EEF0F4] px-5 pb-3 sm:px-6">
              <span className="text-[9px] font-extrabold tracking-[1px] text-[#8290A0]">
                {t.available}
              </span>
              <span className="rounded-full bg-[#FFF7E5] px-3 py-1 text-[9px] font-bold text-[#9B7425]">
                {sheetServices.length} {t.services}
              </span>
            </div>

            {/* SERVICE LIST */}
            <div className="flex-1 overflow-y-auto px-5 pb-8 pt-4 sm:px-6">
              {sheetServices.length > 0 ? (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
                  {sheetServices.map((service, index) => (
                    <ServiceCard
                      key={service.id}
                      service={service}
                      index={index}
                      compact
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-[#E9EDF3] bg-[#F8FAFD] px-6 py-10 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF8E9]">
                    <Search size={20} className="text-[#B88722]" />
                  </div>
                  <h3 className="mt-4 text-sm font-bold text-[#172B45]">
                    {t.noServices}
                  </h3>
                  <p className="mt-1 text-[10px] text-[#8793A2]">
                    {t.tryAnother}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSheetSearch("")}
                    className="mt-4 text-[10px] font-bold text-[#A47B28] hover:underline"
                  >
                    {t.clearSearch}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
