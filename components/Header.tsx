
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  UserPlus,
  Sparkles,
  Crown,
  ShieldCheck,
  ChevronRight,
  MapPin,
  Languages,
  Home,
  Wrench,
  Monitor,
  PartyPopper,
  Building2,
  UserRound,
  ArrowUpRight,
  Star,
} from "lucide-react";

import { FaOm } from "react-icons/fa6";

import {
  useLanguage,
  type Language,
} from "@/context/LanguageContext";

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
      en: "Websites & Digital Solutions",
      hi: "वेबसाइट एवं डिजिटल सॉल्यूशंस",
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

const locations = [
  { en: "Ujjain, Madhya Pradesh", hi: "उज्जैन, मध्य प्रदेश" },
  { en: "Indore, Madhya Pradesh", hi: "इंदौर, मध्य प्रदेश" },
  { en: "Ratlam, Madhya Pradesh", hi: "रतलाम, मध्य प्रदेश" },
  { en: "Dewas, Madhya Pradesh", hi: "देवास, मध्य प्रदेश" },
  { en: "Bhopal, Madhya Pradesh", hi: "भोपाल, मध्य प्रदेश" },
  { en: "Jaora, Madhya Pradesh", hi: "जावरा, मध्य प्रदेश" },
  { en: "Sailana, Madhya Pradesh", hi: "सैलाना, मध्य प्रदेश" },
];

const translations = {
  en: {
    home: "Home",
    partner: "Become a Partner",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    explore: "Explore Services",
    welcome: "Welcome to OurHub",
    discover: "Discover trusted services near you",
    location: "SELECT YOUR LOCATION",
    chooseLocation: "Choose your city",
    language: "Website Language",
    premium: "Premium Services",
    trusted: "Trusted professionals, all in one place.",
    tagline: "ALL SERVICES, ONE HUB",
    english: "English",
    hindi: "Hindi",
    switchEnglish: "Switch to English",
    switchHindi: "Switch to Hindi",
    getStarted: "Find the right service for you",
  },
  hi: {
    home: "होम",
    partner: "पार्टनर बनें",
    openMenu: "मेन्यू खोलें",
    closeMenu: "मेन्यू बंद करें",
    explore: "हमारी सेवाएं",
    welcome: "OurHub में आपका स्वागत है",
    discover: "अपने आसपास भरोसेमंद सेवाएं खोजें",
    location: "अपना स्थान चुनें",
    chooseLocation: "अपना शहर चुनें",
    language: "वेबसाइट की भाषा",
    premium: "प्रीमियम सेवाएं",
    trusted: "भरोसेमंद प्रोफेशनल्स, एक ही जगह।",
    tagline: "ALL SERVICES, ONE HUB",
    english: "English",
    hindi: "हिंदी",
    switchEnglish: "Switch to English",
    switchHindi: "हिंदी में बदलें",
    getStarted: "अपने लिए सही सर्विस खोजें",
  },
} as const;

export default function Header() {
  const { language, setLanguage } = useLanguage();

  const [menuOpen, setMenuOpen] = useState(false);
  const [locationOpen, setLocationOpen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(
    "Ujjain, Madhya Pradesh"
  );

  const t = translations[language];

  const currentLocation =
    language === "hi"
      ? locations.find((item) => item.en === selectedLocation)?.hi ??
        selectedLocation
      : selectedLocation;

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    setLocationOpen(false);
  }, []);

  const changeLanguage = (value: Language) => {
    setLanguage(value);
  };

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen, closeMenu]);

  return (
    <>
      {/* ================= MAIN HEADER ================= */}

      <header className="sticky top-0 z-50 w-full border-b border-[#eee7d9] bg-white/95 shadow-[0_3px_18px_rgba(23,43,69,0.045)] backdrop-blur-xl">

        <div className="mx-auto flex h-[70px] max-w-[1440px] items-center justify-between px-4 sm:h-[78px] sm:px-7 lg:h-[84px] lg:px-10">

          {/* MOBILE MENU BUTTON */}

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label={t.openMenu}
            aria-expanded={menuOpen}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#eee5d2] bg-[#fffaf0] text-[#172b45] transition-all hover:border-[#d8aa39] hover:bg-[#fff5df] active:scale-95 lg:hidden"
          >
            <Menu size={21} strokeWidth={2} />
          </button>

          {/* LOGO */}

          <Link
            href="/"
            className="group flex shrink-0 flex-col items-center lg:items-start"
          >
            <div className="flex items-center gap-0.5">
              <span className="text-[27px] font-black leading-none tracking-[-1.7px] text-[#172b45] sm:text-[31px] lg:text-[34px]">
                Our
              </span>

              <span className="text-[27px] font-black leading-none tracking-[-1.7px] text-[#bd8d27] sm:text-[31px] lg:text-[34px]">
                Hub
              </span>

              <Sparkles
                size={14}
                className="mb-5 ml-0.5 text-[#c69a38] sm:mb-6"
              />
            </div>

            <span className="mt-1 text-[7px] font-extrabold tracking-[2px] text-[#9a804d] sm:text-[8px]">
              ALL SERVICES, ONE HUB
            </span>
          </Link>

          {/* DESKTOP NAVIGATION */}

          <nav className="hidden items-center gap-5 xl:gap-7 lg:flex">
            <Link
              href="/"
              className="flex items-center gap-1.5 text-[13px] font-bold text-[#bd8d27] transition-colors"
            >
              <Home size={15} />
              {t.home}
            </Link>

            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-center gap-1.5 whitespace-nowrap text-[12px] font-semibold text-[#536174] transition-colors hover:text-[#bd8d27] xl:text-[13px]"
                >
                  <Icon
                    size={15}
                    className="text-[#bd8d27] transition-transform group-hover:-translate-y-0.5"
                  />
                  {item.name[language]}
                </Link>
              );
            })}
          </nav>

          {/* PARTNER BUTTON */}

          <Link
            href="/provider"
            className="group relative flex h-10 shrink-0 items-center justify-center gap-2 overflow-hidden rounded-xl bg-[#172b45] px-3.5 text-[11px] font-bold text-white shadow-[0_5px_15px_rgba(23,43,69,0.13)] transition-all hover:-translate-y-0.5 hover:bg-[#233e60] hover:shadow-lg active:scale-95 sm:h-11 sm:px-5 sm:text-xs"
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

            <UserPlus size={16} className="relative shrink-0 text-[#e9c36c]" />

            <span className="relative hidden min-[370px]:inline">
              {t.partner}
            </span>

            <ArrowUpRight
              size={14}
              className="relative hidden sm:block"
            />
          </Link>
        </div>

        {/* DESKTOP BOTTOM ACCENT */}

        <div className="hidden h-[3px] w-full bg-gradient-to-r from-transparent via-[#d8aa39]/50 to-transparent lg:block" />
      </header>

      {/* ================= MOBILE SIDEBAR ================= */}

      <div
        className={`fixed inset-0 z-[999] lg:hidden ${
          menuOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
        aria-hidden={!menuOpen}
      >
        {/* OVERLAY */}

        <button
          type="button"
          tabIndex={menuOpen ? 0 : -1}
          aria-label={t.closeMenu}
          onClick={closeMenu}
          className={`absolute inset-0 h-full w-full bg-[#101e32]/65 backdrop-blur-[3px] transition-opacity duration-300 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* SIDEBAR */}

        <aside
          role="dialog"
          aria-modal="true"
          aria-label="OurHub navigation"
          className={`absolute left-0 top-0 flex h-[100dvh] w-[min(88vw,390px)] flex-col overflow-hidden bg-[#f8f9fc] shadow-[20px_0_70px_rgba(0,0,0,0.2)] transition-transform duration-300 ease-out ${
            menuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {/* SIDEBAR TOP */}

          <div className="relative shrink-0 overflow-hidden bg-[#172b45] px-5 pb-5 pt-5 text-white">

            <div className="pointer-events-none absolute -right-16 -top-20 h-52 w-52 rounded-full border border-[#e9c36c]/10" />
            <div className="pointer-events-none absolute -right-8 -top-12 h-36 w-36 rounded-full bg-[#d8aa39]/10 blur-3xl" />

            <div className="relative flex items-center justify-between">
              <Link
                href="/"
                onClick={closeMenu}
                className="flex items-center gap-2.5"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#e9c36c]/30 bg-[#e9c36c]/10">
                  <Sparkles size={22} className="text-[#e9c36c]" />
                </div>

                <div>
                  <h2 className="text-[24px] font-black tracking-tight">
                    Our<span className="text-[#e9c36c]">Hub</span>
                  </h2>
                  <p className="mt-0.5 text-[8px] font-bold tracking-[1.7px] text-white/50">
                    {t.tagline}
                  </p>
                </div>
              </Link>

              <button
                type="button"
                onClick={closeMenu}
                aria-label={t.closeMenu}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <X size={19} />
              </button>
            </div>

            {/* WELCOME */}

            <div className="relative mt-6 flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#e9c36c]/30 bg-[#e9c36c]/10">
                <UserRound size={21} className="text-[#e9c36c]" />
              </div>

              <div className="min-w-0">
                <p className="text-sm font-bold text-white">
                  {t.welcome}
                </p>

                <p className="mt-1 text-[10px] text-white/55">
                  {t.discover}
                </p>
              </div>
            </div>

            {/* GOLD BOTTOM LINE */}

            <div className="absolute bottom-0 left-5 right-5 h-px bg-gradient-to-r from-transparent via-[#e9c36c]/50 to-transparent" />
          </div>

          {/* LANGUAGE + LOCATION */}

          <div className="shrink-0 space-y-3 border-b border-[#eae5dc] bg-white px-4 py-4">

            {/* LANGUAGE */}

            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Languages size={16} className="text-[#bd8d27]" />
                <span className="text-[11px] font-semibold text-[#536174]">
                  {t.language}
                </span>
              </div>

              <div className="flex rounded-lg border border-[#eee5d2] bg-[#faf9f6] p-1">
                <button
                  type="button"
                  onClick={() => changeLanguage("en")}
                  aria-label={t.switchEnglish}
                  aria-pressed={language === "en"}
                  className={`rounded-md px-3 py-1.5 text-[10px] font-bold transition-all ${
                    language === "en"
                      ? "bg-[#172b45] text-white shadow-sm"
                      : "text-slate-500"
                  }`}
                >
                  EN
                </button>

                <button
                  type="button"
                  onClick={() => changeLanguage("hi")}
                  aria-label={t.switchHindi}
                  aria-pressed={language === "hi"}
                  className={`rounded-md px-3 py-1.5 text-[10px] font-bold transition-all ${
                    language === "hi"
                      ? "bg-[#172b45] text-white shadow-sm"
                      : "text-slate-500"
                  }`}
                >
                  हिंदी
                </button>
              </div>
            </div>

            {/* LOCATION */}

            <div className="relative">
              <button
                type="button"
                onClick={() => setLocationOpen((prev) => !prev)}
                aria-expanded={locationOpen}
                className="flex w-full items-center gap-3 rounded-xl border border-[#eee5d2] bg-[#fffdf8] px-3 py-3 text-left transition-colors hover:border-[#d8aa39]"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#fff3d8] text-[#a4771e]">
                  <MapPin size={17} />
                </div>

                <div className="min-w-0 flex-1">
                  <span className="block text-[9px] font-bold tracking-wide text-slate-400">
                    {t.location}
                  </span>

                  <span className="mt-1 block truncate text-[11px] font-bold text-[#172b45]">
                    {currentLocation}
                  </span>
                </div>

                <ChevronRight
                  size={17}
                  className={`text-[#bd8d27] transition-transform ${
                    locationOpen ? "rotate-90" : ""
                  }`}
                />
              </button>

              {locationOpen && (
                <div className="absolute left-0 right-0 top-[calc(100%+6px)] z-20 max-h-52 overflow-y-auto rounded-xl border border-[#e9dfc9] bg-white py-1 shadow-xl">
                  <p className="px-3 py-2 text-[9px] font-bold text-slate-400">
                    {t.chooseLocation}
                  </p>

                  {locations.map((location) => {
                    const active = selectedLocation === location.en;

                    return (
                      <button
                        key={location.en}
                        type="button"
                        onClick={() => {
                          setSelectedLocation(location.en);
                          setLocationOpen(false);
                        }}
                        className={`flex w-full items-center gap-2.5 px-3 py-2.5 text-left text-[11px] font-semibold transition-colors ${
                          active
                            ? "bg-[#fff7e5] text-[#a4771e]"
                            : "text-[#172b45] hover:bg-slate-50"
                        }`}
                      >
                        <MapPin size={14} />

                        <span className="flex-1">
                          {language === "hi" ? location.hi : location.en}
                        </span>

                        {active && <ShieldCheck size={15} />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* SIDEBAR MENU */}

          <nav className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-5">

            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-[10px] font-extrabold tracking-[1.5px] text-[#9a772e]">
                {t.explore}
              </h3>

              <span className="text-[9px] font-medium text-slate-400">
                {menuItems.length + 1} Services
              </span>
            </div>

            {/* HOME */}

            <Link
              href="/"
              onClick={closeMenu}
              className="mb-2 flex items-center gap-3 rounded-xl border border-[#eee5d2] bg-white px-3 py-3 transition-all hover:border-[#d8aa39] hover:shadow-sm"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#fff3d8] text-[#a4771e]">
                <Home size={19} />
              </div>

              <span className="flex-1 text-[12px] font-bold text-[#172b45]">
                {t.home}
              </span>

              <ChevronRight size={16} className="text-[#bd8d27]" />
            </Link>

            {/* CATEGORY LINKS */}

            <div className="space-y-2">
              {menuItems.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMenu}
                    className="group flex items-center gap-3 rounded-xl border border-[#eee9df] bg-white px-3 py-3 transition-all duration-200 hover:border-[#d8aa39]/60 hover:bg-[#fffdf8] hover:shadow-[0_4px_14px_rgba(23,43,69,0.05)] active:scale-[0.98]"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff7e7] text-[#a4771e] transition-colors group-hover:bg-[#f7e9c8]">
                      <Icon size={19} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <span className="block text-[12px] font-bold text-[#172b45]">
                        {item.name[language]}
                      </span>

                      <span className="mt-1 block truncate text-[9px] text-slate-400">
                        {item.description[language]}
                      </span>
                    </div>

                    <ChevronRight
                      size={16}
                      className="shrink-0 text-slate-300 transition-all group-hover:translate-x-1 group-hover:text-[#bd8d27]"
                    />
                  </Link>
                );
              })}
            </div>

            {/* PREMIUM INFO */}

            <div className="mt-5 rounded-xl border border-[#e9dfc9] bg-gradient-to-br from-[#fffaf0] to-[#fffdf9] p-3.5">
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#e9c36c] text-[#172b45]">
                  <Crown size={18} fill="currentColor" />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-extrabold text-[#172b45]">
                    {t.premium}
                  </p>
                  <p className="mt-0.5 text-[9px] text-slate-500">
                    {t.trusted}
                  </p>
                </div>

                <Star size={16} className="text-[#bd8d27]" />
              </div>
            </div>
          </nav>

          {/* SIDEBAR FOOTER */}

          <div className="shrink-0 border-t border-[#eae5dc] bg-white px-4 py-3 pb-[max(12px,env(safe-area-inset-bottom))]">
            <div className="flex items-center justify-center gap-1.5">
              <ShieldCheck size={12} className="text-[#bd8d27]" />

              <p className="text-[9px] font-semibold text-slate-400">
                © {new Date().getFullYear()} OurHub · {t.tagline}
              </p>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
