
"use client";

import {
  ArrowLeft,
  Code2,
  Sparkles,
  ChevronRight,
} from "lucide-react";

import { useRouter } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";

export default function Header() {
  const router = useRouter();
  const { language } = useLanguage();

  const isHindi = language === "hi";

  const t = {
    goBack: isHindi ? "वापस जाएं" : "Go back",
    webDevelopment: isHindi ? "वेब डेवलपमेंट" : "Web Development",
    premiumWebsiteDesign: isHindi
      ? "प्रीमियम वेबसाइट डिजाइन सर्विसेज"
      : "Premium Website Design Services",
    pro: "PRO",
    ourHub: "OURHUB",
    digitalStudio: isHindi ? "डिजिटल स्टूडियो" : "Digital Studio",
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#e9dfc9] bg-white/95 shadow-[0_4px_25px_rgba(23,43,69,0.06)] backdrop-blur-2xl">

      {/* TOP GOLD LINE */}

      <div
        aria-hidden="true"
        className="absolute left-1/2 top-0 h-[2px] w-[65%] -translate-x-1/2 bg-gradient-to-r from-transparent via-[#d8aa39] to-transparent"
      />

      {/* HEADER CONTAINER */}

      <div className="relative mx-auto flex w-full max-w-[1440px] items-center gap-3 px-3 py-3 sm:gap-4 sm:px-6 sm:py-4 lg:px-10">

        {/* BACK BUTTON */}

        <button
          type="button"
          onClick={() => router.back()}
          aria-label={t.goBack}
          className="
            group
            flex
            h-10
            w-10
            shrink-0
            items-center
            justify-center
            rounded-xl
            border
            border-[#e9dfc9]
            bg-[#fffaf0]
            text-[#172b45]
            shadow-sm
            transition-all
            duration-300
            hover:border-[#d8aa39]
            hover:bg-[#fdf3db]
            hover:shadow-[0_5px_18px_rgba(216,170,57,0.15)]
            active:scale-95
            sm:h-11
            sm:w-11
            sm:rounded-2xl
          "
        >
          <ArrowLeft
            size={19}
            strokeWidth={2.2}
            className="transition-transform duration-300 group-hover:-translate-x-1"
          />
        </button>

        {/* HEADER BRAND CONTENT */}

        <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">

          {/* ICON */}

          <div
            className="
              relative
              flex
              h-10
              w-10
              shrink-0
              items-center
              justify-center
              overflow-hidden
              rounded-xl
              border
              border-[#d8aa39]/30
              bg-gradient-to-br
              from-[#fff9e9]
              to-[#f5e8c9]
              shadow-[0_5px_18px_rgba(216,170,57,0.12)]
              transition-transform
              duration-300
              hover:scale-105
              sm:h-12
              sm:w-12
              sm:rounded-2xl
            "
          >
            <Code2
              size={21}
              strokeWidth={2}
              className="text-[#a4771e] sm:h-6 sm:w-6"
            />

            <Sparkles
              size={11}
              className="absolute right-1 top-1 animate-pulse text-[#c69a38]"
            />

          </div>

          {/* TITLE AND SUBTITLE */}

          <div className="min-w-0 flex-1">

            <div className="flex min-w-0 flex-wrap items-center gap-2">

              <h1 className="truncate text-[14px] font-extrabold tracking-tight text-[#172b45] sm:text-[17px] md:text-[19px]">
                {t.webDevelopment}
              </h1>

              {/* PRO BADGE */}

              <span
                className="
                  hidden
                  rounded-full
                  border
                  border-[#d8aa39]/35
                  bg-[#fff8e8]
                  px-2
                  py-0.5
                  text-[8px]
                  font-extrabold
                  tracking-[1px]
                  text-[#a4771e]
                  min-[380px]:inline-flex
                  sm:px-2.5
                  sm:text-[9px]
                "
              >
                {t.pro}
              </span>

            </div>

            {/* SUBTITLE */}

            <div className="mt-1 flex min-w-0 items-center gap-1.5">

              {/* LIVE STATUS */}

              <span className="relative flex h-2 w-2 shrink-0">

                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-40" />

                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />

              </span>

              <p className="truncate text-[9px] font-medium tracking-wide text-slate-500 sm:text-[11px] md:text-xs">
                {t.premiumWebsiteDesign}
              </p>

            </div>

          </div>

        </div>

        {/* RIGHT BRAND IDENTITY */}

        <div className="hidden shrink-0 items-center gap-3 border-l border-[#e9dfc9] pl-4 min-[430px]:flex sm:gap-4 sm:pl-5">

          {/* BRAND ICON */}

          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#d8aa39]/25 bg-[#fffaf0]">
            <Sparkles
              size={16}
              className="text-[#b18429]"
            />
          </div>

          {/* BRAND TEXT */}

          <div className="hidden flex-col items-start sm:flex">

            <span className="text-[10px] font-extrabold tracking-[2px] text-[#172b45] md:text-[11px]">
              {t.ourHub}
            </span>

            <span className="mt-0.5 text-[9px] font-semibold text-[#a4771e] md:text-[10px]">
              {t.digitalStudio}
            </span>

          </div>

        </div>

        {/* MOBILE BRAND */}

        <div className="flex shrink-0 items-center min-[430px]:hidden">

          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#fff8e8]">
            <ChevronRight
              size={17}
              className="text-[#b18429]"
            />
          </div>

        </div>

      </div>

      {/* BOTTOM GOLD ACCENT */}

      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 h-px w-[35%] -translate-x-1/2 bg-gradient-to-r from-transparent via-[#d8aa39]/50 to-transparent"
      />

    </header>
  );
}
