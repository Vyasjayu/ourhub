
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import {
  X,
  Wrench,
  Monitor,
  Sparkles,
  MapPin,
  Building2,
  PartyPopper,
  ChevronRight,
  ShieldCheck,
  UserRound,
  Languages,
  Crown,
  Home,
  ArrowUpRight,
} from "lucide-react";

import { FaOm } from "react-icons/fa6";

import {
  useLanguage,
  type Language,
} from "@/context/LanguageContext";

/* =========================================================
   MENU ITEMS
========================================================= */

const menuItems = [
  {
    name: {
      en: "Religious Services",
      hi: "धार्मिक सेवाएं",
    },
    description: {
      en: "Pooja, Havan & Pandit",
      hi: "पूजा, हवन एवं पंडित",
    },
    icon: FaOm,
    href: "/religious",
  },
  {
    name: {
      en: "Home Services",
      hi: "होम सर्विसेज",
    },
    description: {
      en: "Repair & Maintenance",
      hi: "रिपेयर एवं मेंटेनेंस",
    },
    icon: Wrench,
    href: "/home-services",
  },
  {
    name: {
      en: "Web Design & Development",
      hi: "वेब डिजाइन एवं डेवलपमेंट",
    },
    description: {
      en: "Digital Solutions",
      hi: "डिजिटल सॉल्यूशंस",
    },
    icon: Monitor,
    href: "/web-development",
  },
  {
    name: {
      en: "Event Management",
      hi: "इवेंट मैनेजमेंट",
    },
    description: {
      en: "Events & Celebrations",
      hi: "इवेंट एवं सेलिब्रेशन",
    },
    icon: PartyPopper,
    href: "/eventManagement",
  },
  {
    name: {
      en: "Construction",
      hi: "कंस्ट्रक्शन",
    },
    description: {
      en: "Building & Interiors",
      hi: "बिल्डिंग एवं इंटीरियर",
    },
    icon: Building2,
    href: "/construction",
  },
];

/* =========================================================
   LOCATIONS
========================================================= */

const locations = [
  {
    en: "Ujjain, Madhya Pradesh",
    hi: "उज्जैन, मध्य प्रदेश",
  },
  {
    en: "Ratlam, Madhya Pradesh",
    hi: "रतलाम, मध्य प्रदेश",
  },
];

/* =========================================================
   PROPS
========================================================= */

interface Props {
  open: boolean;
  onClose: () => void;
}

/* =========================================================
   TRANSLATIONS
========================================================= */

const text = {
  en: {
    smartPlatform: "SMART SERVICE PLATFORM",
    welcome: "Welcome Guest",
    servicesNear: "Discover services near you",
    exploreServices: "EXPLORE SERVICES",
    premiumServices: "Premium Services",
    trustedProfessionals:
      "Trusted professionals at your doorstep",
    closeMenu: "Close menu",
    location: "YOUR LOCATION",
    websiteLanguage: "Website Language",
    english: "English",
    hindi: "Hindi",
    switchToEnglish: "Switch to English",
    switchToHindi: "Switch to Hindi",
    selectLocation: "Select your city",
    chooseLocation: "Choose your location",
    home: "Home",
    trusted: "Trusted Platform",
    copyright: "All Services, One Hub",
  },

  hi: {
    smartPlatform: "स्मार्ट सर्विस प्लेटफॉर्म",
    welcome: "स्वागत है",
    servicesNear: "अपने आसपास की सेवाएं देखें",
    exploreServices: "हमारी सेवाएं",
    premiumServices: "प्रीमियम सेवाएं",
    trustedProfessionals:
      "आपके घर तक भरोसेमंद प्रोफेशनल्स",
    closeMenu: "मेन्यू बंद करें",
    location: "आपका स्थान",
    websiteLanguage: "वेबसाइट की भाषा",
    english: "English",
    hindi: "हिंदी",
    switchToEnglish: "Switch to English",
    switchToHindi: "हिंदी में बदलें",
    selectLocation: "अपना शहर चुनें",
    chooseLocation: "अपना स्थान चुनें",
    home: "होम",
    trusted: "भरोसेमंद प्लेटफॉर्म",
    copyright: "All Services, One Hub",
  },
} as const;

/* =========================================================
   SIDEBAR COMPONENT
========================================================= */

export default function Sidebar({
  open,
  onClose,
}: Props) {
  const {
    language,
    setLanguage,
  } = useLanguage();

  const [selectedLocation, setSelectedLocation] =
    useState("Ujjain, Madhya Pradesh");

  const [locationOpen, setLocationOpen] =
    useState(false);

  const t = text[language];

  /* =======================================================
     BODY SCROLL LOCK
  ======================================================= */

  useEffect(() => {
    if (!open) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow =
        previousOverflow;
    };
  }, [open]);

  /* =======================================================
     ESCAPE KEY
  ======================================================= */

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (
      event: KeyboardEvent
    ) => {
      if (event.key === "Escape") {
        setLocationOpen(false);
        onClose();
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [open, onClose]);

  /* =======================================================
     CLOSE LOCATION DROPDOWN
  ======================================================= */

  useEffect(() => {
    if (!open) {
      setLocationOpen(false);
    }
  }, [open]);

  /* =======================================================
     LANGUAGE CHANGE
  ======================================================= */

  const changeLanguage = (
    newLanguage: Language
  ) => {
    setLanguage(newLanguage);
  };

  /* =======================================================
     CURRENT LOCATION LABEL
  ======================================================= */

  const currentLocation =
    language === "en"
      ? selectedLocation
      : locations.find(
          (item) =>
            item.en === selectedLocation
        )?.hi ?? selectedLocation;

  /* =======================================================
     RETURN
  ======================================================= */

  return (
    <div
      className={`
        fixed
        inset-0
        z-[9999]
        ${
          open
            ? "pointer-events-auto"
            : "pointer-events-none"
        }
      `}
      aria-hidden={!open}
    >

      {/* =====================================================
          OVERLAY
      ===================================================== */}

      <button
        type="button"
        tabIndex={open ? 0 : -1}
        aria-label={t.closeMenu}
        onClick={onClose}
        className={`
          absolute
          inset-0
          h-full
          w-full
          cursor-default
          bg-[#102039]/55
          backdrop-blur-[4px]
          transition-opacity
          duration-300
          ${
            open
              ? "opacity-100"
              : "opacity-0"
          }
        `}
      />

      {/* =====================================================
          SIDEBAR
      ===================================================== */}

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="OurHub navigation"
        className={`
          absolute
          left-0
          top-0
          flex
          h-[100dvh]
          w-[min(88vw,420px)]
          flex-col
          overflow-hidden
          border-r
          border-[#d8aa39]/25
          bg-[#f7f8fc]
          text-[#172b45]
          shadow-[20px_0_80px_rgba(15,35,60,0.20)]
          transition-transform
          duration-300
          ease-out
          ${
            open
              ? "translate-x-0"
              : "-translate-x-full"
          }
        `}
      >

        {/* =================================================
            PREMIUM BACKGROUND DECORATION
        ================================================= */}

        <div className="pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full bg-[#d8aa39]/[0.09] blur-[100px]" />

        <div className="pointer-events-none absolute -bottom-28 -left-28 h-72 w-72 rounded-full bg-blue-200/20 blur-[100px]" />

        {/* =================================================
            HEADER
        ================================================= */}

        <div className="relative shrink-0 border-b border-[#e9dfc9] bg-white px-4 pb-4 pt-4 sm:px-5 sm:pt-5">

          {/* BRAND + CONTROLS */}

          <div className="flex items-center justify-between gap-2">

            {/* BRAND */}

            <Link
              href="/"
              onClick={onClose}
              className="group flex min-w-0 items-center gap-2.5"
            >

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#d8aa39]/30 bg-gradient-to-br from-[#fff9e9] to-[#f1e2be] shadow-sm transition-transform duration-300 group-hover:scale-105 sm:h-12 sm:w-12">

                <Sparkles
                  size={21}
                  className="text-[#b18429]"
                />

              </div>

              <div className="min-w-0">

                <h2 className="text-[21px] font-black tracking-tight text-[#172b45] sm:text-2xl">
                  Our<span className="text-[#bd8d27]">Hub</span>
                </h2>

                <p className="mt-0.5 truncate text-[8px] font-bold tracking-[1.5px] text-[#9b8049] sm:text-[9px]">
                  {t.smartPlatform}
                </p>

              </div>

            </Link>

            {/* RIGHT CONTROLS */}

            <div className="flex shrink-0 items-center gap-2">

              {/* LANGUAGE SWITCHER */}

              <div className="flex items-center rounded-xl border border-[#e9dfc9] bg-[#f8f8fa] p-1">

                <button
                  type="button"
                  onClick={() =>
                    changeLanguage("en")
                  }
                  aria-label={t.switchToEnglish}
                  aria-pressed={
                    language === "en"
                  }
                  className={`
                    flex
                    h-8
                    min-w-[34px]
                    items-center
                    justify-center
                    rounded-lg
                    px-2
                    text-[10px]
                    font-extrabold
                    transition-all
                    ${
                      language === "en"
                        ? "bg-[#172b45] text-white shadow-sm"
                        : "text-slate-500 hover:bg-white hover:text-[#172b45]"
                    }
                  `}
                >
                  EN
                </button>

                <button
                  type="button"
                  onClick={() =>
                    changeLanguage("hi")
                  }
                  aria-label={t.switchToHindi}
                  aria-pressed={
                    language === "hi"
                  }
                  className={`
                    flex
                    h-8
                    min-w-[34px]
                    items-center
                    justify-center
                    rounded-lg
                    px-2
                    text-[10px]
                    font-extrabold
                    transition-all
                    ${
                      language === "hi"
                        ? "bg-[#172b45] text-white shadow-sm"
                        : "text-slate-500 hover:bg-white hover:text-[#172b45]"
                    }
                  `}
                >
                  हिं
                </button>

              </div>

              {/* CLOSE */}

              <button
                type="button"
                onClick={onClose}
                aria-label={t.closeMenu}
                className="
                  flex
                  h-9
                  w-9
                  shrink-0
                  items-center
                  justify-center
                  rounded-xl
                  border
                  border-[#e9dfc9]
                  bg-[#fffaf0]
                  text-[#172b45]
                  transition-all
                  duration-200
                  hover:border-[#d8aa39]
                  hover:bg-[#fff1d2]
                  hover:text-[#a4771e]
                  active:scale-95
                  sm:h-10
                  sm:w-10
                "
              >
                <X size={19} />
              </button>

            </div>

          </div>

          {/* LANGUAGE INFORMATION */}

          <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#eee8dc] bg-[#faf9f6] px-3 py-2.5">

            <Languages
              size={15}
              className="shrink-0 text-[#b18429]"
            />

            <span className="text-[10px] font-medium text-slate-500">
              {t.websiteLanguage}
            </span>

            <span className="ml-auto text-[10px] font-bold text-[#a4771e]">
              {language === "en"
                ? t.english
                : t.hindi}
            </span>

          </div>

        </div>

        {/* =================================================
            USER / LOCATION CARD
        ================================================= */}

        <div className="relative shrink-0 px-4 pt-4 sm:px-5 sm:pt-5">

          <div className="relative overflow-visible rounded-2xl border border-[#d8aa39]/30 bg-gradient-to-br from-[#172b45] via-[#1b3453] to-[#203c5d] p-4 shadow-[0_12px_30px_rgba(23,43,69,0.13)]">

            {/* CARD GLOW */}

            <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#d8aa39]/15 blur-[55px]" />

            <div className="relative flex items-center gap-3">

              {/* USER ICON */}

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#e9bd5b]/40 bg-[#e9bd5b]/15">

                <UserRound
                  size={23}
                  className="text-[#e9bd5b]"
                />

              </div>

              {/* USER TEXT */}

              <div className="min-w-0 flex-1">

                <div className="flex items-center gap-1.5">

                  <h3 className="truncate text-sm font-bold text-white">
                    {t.welcome}
                  </h3>

                  <ShieldCheck
                    size={15}
                    className="shrink-0 text-[#e9bd5b]"
                  />

                </div>

                <div className="mt-1 flex items-center gap-1.5">

                  <MapPin
                    size={12}
                    className="shrink-0 text-[#e9bd5b]"
                  />

                  <span className="truncate text-[10px] text-white/65">
                    {t.servicesNear}
                  </span>

                </div>

              </div>

            </div>

            {/* LOCATION */}

            <div className="relative mt-4">

              <p className="mb-2 text-[9px] font-bold tracking-[1.5px] text-[#e9bd5b]">
                {t.location}
              </p>

              <button
                type="button"
                onClick={() =>
                  setLocationOpen(
                    (prev) => !prev
                  )
                }
                aria-expanded={locationOpen}
                className="
                  flex
                  w-full
                  items-center
                  gap-2
                  rounded-xl
                  border
                  border-white/15
                  bg-white/[0.08]
                  px-3
                  py-3
                  text-left
                  transition-all
                  duration-200
                  hover:border-[#e9bd5b]/50
                  hover:bg-white/[0.12]
                "
              >

                <MapPin
                  size={15}
                  className="shrink-0 text-[#e9bd5b]"
                />

                <span className="min-w-0 flex-1 truncate text-[11px] font-semibold text-white">
                  {currentLocation}
                </span>

                <ChevronRight
                  size={15}
                  className={`
                    shrink-0
                    text-[#e9bd5b]
                    transition-transform
                    duration-200
                    ${
                      locationOpen
                        ? "rotate-90"
                        : ""
                    }
                  `}
                />

              </button>

              {/* LOCATION DROPDOWN */}

              {locationOpen && (
                <div className="absolute left-0 right-0 top-[calc(100%+7px)] z-[100] overflow-hidden rounded-xl border border-[#e9dfc9] bg-white shadow-[0_15px_40px_rgba(23,43,69,0.16)]">

                  <div className="border-b border-[#eee8dc] px-3 py-2.5">

                    <p className="text-[9px] font-bold tracking-wide text-slate-400">
                      {t.chooseLocation}
                    </p>

                  </div>

                  {locations.map((location) => {

                    const active =
                      selectedLocation ===
                      location.en;

                    return (
                      <button
                        key={location.en}
                        type="button"
                        onClick={() => {
                          setSelectedLocation(
                            location.en
                          );

                          setLocationOpen(false);
                        }}
                        className={`
                          flex
                          w-full
                          items-center
                          gap-3
                          px-3
                          py-3
                          text-left
                          transition-colors
                          ${
                            active
                              ? "bg-[#fff8e8] text-[#a4771e]"
                              : "text-[#172b45] hover:bg-[#f7f8fc]"
                          }
                        `}
                      >

                        <MapPin
                          size={15}
                          className={
                            active
                              ? "text-[#bd8d27]"
                              : "text-slate-400"
                          }
                        />

                        <span className="min-w-0 flex-1 text-[11px] font-semibold">
                          {language === "en"
                            ? location.en
                            : location.hi}
                        </span>

                        {active && (
                          <ShieldCheck
                            size={15}
                            className="text-[#bd8d27]"
                          />
                        )}

                      </button>
                    );
                  })}

                </div>
              )}

            </div>

          </div>

        </div>

        {/* =================================================
            NAVIGATION
        ================================================= */}

        <nav
          className="
            relative
            mt-5
            min-h-0
            flex-1
            overflow-y-auto
            overscroll-contain
            px-4
            pb-4
            sm:px-5
          "
        >

          {/* SECTION TITLE */}

          <div className="mb-3 flex items-center gap-3">

            <span className="text-[9px] font-extrabold tracking-[1.8px] text-[#a4771e]">
              {t.exploreServices}
            </span>

            <div className="h-px flex-1 bg-gradient-to-r from-[#d8aa39]/35 to-transparent" />

          </div>

          {/* HOME LINK */}

          <Link
            href="/"
            onClick={onClose}
            className="group mb-2 flex items-center gap-3 rounded-2xl border border-[#e9dfc9] bg-white px-3 py-3 transition-all duration-200 hover:border-[#d8aa39]/50 hover:bg-[#fffaf0] active:scale-[0.98]"
          >

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff5df] text-[#a4771e]">
              <Home size={19} />
            </div>

            <span className="flex-1 text-[12px] font-bold text-[#172b45]">
              {t.home}
            </span>

            <ChevronRight
              size={16}
              className="text-[#bd8d27] transition-transform group-hover:translate-x-1"
            />

          </Link>

          {/* SERVICE ITEMS */}

          <div className="space-y-2">

            {menuItems.map((item) => {

              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className="
                    group
                    relative
                    flex
                    items-center
                    gap-3
                    overflow-hidden
                    rounded-2xl
                    border
                    border-[#e9e7e1]
                    bg-white
                    px-3
                    py-3
                    transition-all
                    duration-200
                    hover:border-[#d8aa39]/50
                    hover:bg-[#fffdf8]
                    hover:shadow-[0_5px_18px_rgba(23,43,69,0.05)]
                    active:scale-[0.98]
                  "
                >

                  {/* GOLD HOVER LINE */}

                  <span className="absolute bottom-2 left-0 top-2 w-[3px] -translate-x-full rounded-r-full bg-[#c69a38] transition-transform duration-200 group-hover:translate-x-0" />

                  {/* ICON */}

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#eee5d2] bg-gradient-to-br from-[#fffaf0] to-[#f6eddb] text-[#a4771e] transition-all duration-200 group-hover:border-[#d8aa39]/40 group-hover:shadow-sm">

                    <Icon
                      size={19}
                      strokeWidth={2}
                    />

                  </div>

                  {/* TEXT */}

                  <div className="min-w-0 flex-1">

                    <span className="block text-[12px] font-bold leading-5 text-[#172b45] transition-colors group-hover:text-[#a4771e] sm:text-[13px]">
                      {item.name[language]}
                    </span>

                    <span className="mt-0.5 block truncate text-[9px] text-slate-400">
                      {item.description[language]}
                    </span>

                  </div>

                  {/* ARROW */}

                  <ChevronRight
                    size={17}
                    className="shrink-0 text-slate-300 transition-all duration-200 group-hover:translate-x-1 group-hover:text-[#bd8d27]"
                  />

                </Link>
              );
            })}

          </div>

        </nav>

        {/* =================================================
            PREMIUM FOOTER
        ================================================= */}

        <div className="relative shrink-0 border-t border-[#e9dfc9] bg-white px-4 pb-[max(14px,env(safe-area-inset-bottom))] pt-3 sm:px-5">

          {/* PREMIUM CARD */}

          <div className="relative overflow-hidden rounded-2xl border border-[#d8aa39]/30 bg-gradient-to-r from-[#fffaf0] via-[#fffdf8] to-[#f8f3e8] p-3.5">

            <div className="pointer-events-none absolute -right-8 -top-12 h-28 w-28 rounded-full bg-[#d8aa39]/15 blur-2xl" />

            <div className="relative flex items-center gap-3">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#e9c36c] to-[#bd8d27] text-[#172b45] shadow-sm">

                <Crown
                  size={19}
                  fill="currentColor"
                />

              </div>

              <div className="min-w-0 flex-1">

                <p className="text-[11px] font-extrabold text-[#172b45]">
                  {t.premiumServices}
                </p>

                <p className="mt-1 text-[9px] leading-4 text-slate-500">
                  {t.trustedProfessionals}
                </p>

              </div>

              <Sparkles
                size={17}
                className="shrink-0 text-[#bd8d27]"
              />

            </div>

          </div>

          {/* FOOTER BRAND */}

          <div className="mt-3 flex items-center justify-center gap-1.5">

            <ShieldCheck
              size={11}
              className="text-[#bd8d27]"
            />

            <p className="text-[9px] font-semibold tracking-wide text-slate-400">
              © 2027 OurHub · {t.copyright}
            </p>

          </div>

        </div>

      </aside>

    </div>
  );
}
