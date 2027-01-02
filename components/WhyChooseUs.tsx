
"use client";

import Link from "next/link";
import {
  BadgeCheck,
  ShieldCheck,
  Clock3,
  Headphones,
  Sparkles,
  ArrowRight,
  Crown,
  CheckCircle2,
  Star,
  ArrowUpRight,
} from "lucide-react";

import { useLanguage } from "@/context/LanguageContext";

const features = [
  {
    id: 1,
    icon: BadgeCheck,
    title: {
      en: "Verified Experts",
      hi: "वेरिफाइड एक्सपर्ट्स",
    },
    description: {
      en: "Background-verified professionals selected for reliable service.",
      hi: "विश्वसनीय सेवा के लिए बैकग्राउंड-वेरिफाइड प्रोफेशनल्स।",
    },
    label: {
      en: "TRUSTED",
      hi: "भरोसेमंद",
    },
  },
  {
    id: 2,
    icon: ShieldCheck,
    title: {
      en: "Secure Payments",
      hi: "सुरक्षित भुगतान",
    },
    description: {
      en: "Safe and protected payments through trusted payment partners.",
      hi: "भरोसेमंद पेमेंट पार्टनर्स के माध्यम से सुरक्षित भुगतान।",
    },
    label: {
      en: "SECURE",
      hi: "सुरक्षित",
    },
  },
  {
    id: 3,
    icon: Clock3,
    title: {
      en: "Easy Booking",
      hi: "आसान बुकिंग",
    },
    description: {
      en: "Find your service and complete your booking in just a few steps.",
      hi: "अपनी सर्विस चुनें और कुछ आसान स्टेप्स में बुकिंग पूरी करें।",
    },
    label: {
      en: "CONVENIENT",
      hi: "आसान",
    },
  },
  {
    id: 4,
    icon: Headphones,
    title: {
      en: "Customer Support",
      hi: "कस्टमर सपोर्ट",
    },
    description: {
      en: "Our support team is ready to help you with your service needs.",
      hi: "हमारी सपोर्ट टीम आपकी सर्विस से जुड़ी जरूरतों में मदद के लिए तैयार है।",
    },
    label: {
      en: "SUPPORT",
      hi: "सहायता",
    },
  },
];

export default function WhyChooseUs() {
  const { language } = useLanguage();
  const isHindi = language === "hi";

  const t = {
    eyebrow: isHindi
      ? "OURHUB की खासियत"
      : "THE OURHUB DIFFERENCE",

    titleFirst: isHindi ? "OurHub को" : "Why choose",
    titleHighlight: isHindi ? "क्यों चुनें?" : "OurHub?",

    description: isHindi
      ? "आपकी हर जरूरत के लिए एक स्मार्ट, आसान और भरोसेमंद प्लेटफॉर्म।"
      : "A smarter, easier and more reliable way to discover professional services.",

    verified: isHindi ? "वेरिफाइड प्रोफेशनल्स" : "VERIFIED PROFESSIONALS",
    secure: isHindi ? "सुरक्षित अनुभव" : "SECURE EXPERIENCE",
    trusted: isHindi ? "भरोसेमंद सर्विस" : "TRUSTED SERVICE",

    onePlatform: isHindi ? "एक प्लेटफॉर्म" : "ALL SERVICES, ONE HUB",

    everything: isHindi
      ? "आपकी हर जरूरत।"
      : "Everything You Need.",

    allInOne: isHindi
      ? "एक ही हब में।"
      : "All In One Hub.",

    bannerDescription: isHindi
      ? "पूजा, होम सर्विसेज, ऑटोमोबाइल, इवेंट्स, कंस्ट्रक्शन और डिजिटल सॉल्यूशंस — अपनी जरूरत के लिए सही प्रोफेशनल्स एक ही जगह खोजें।"
      : "From pooja and home services to automobile, events, construction and digital solutions — discover the right professionals, all in one place.",

    exploreServices: isHindi
      ? "सर्विसेज एक्सप्लोर करें"
      : "Explore Services",

    trustedBy: isHindi
      ? "आपकी सुविधा और भरोसा हमारी प्राथमिकता"
      : "Your convenience and trust come first",
  };

  return (
    <section className="relative mt-12 overflow-hidden py-2 sm:mt-14">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-24 top-20 h-48 w-48 rounded-full bg-[#D4A63C]/[0.07] blur-[85px]" />
      <div className="pointer-events-none absolute -right-24 bottom-20 h-48 w-48 rounded-full bg-[#172B45]/[0.05] blur-[85px]" />

      {/* Section heading */}
      <div className="relative mb-7 text-center sm:mb-9">
        <div className="mb-3 flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#D4A63C]" />

          <span className="flex items-center gap-1.5 text-[9px] font-extrabold tracking-[2px] text-[#A47B28] sm:text-[10px]">
            <Sparkles size={13} />
            {t.eyebrow}
          </span>

          <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#D4A63C]" />
        </div>

        <h2 className="text-[25px] font-extrabold tracking-tight text-[#172B45] sm:text-[32px]">
          {t.titleFirst}{" "}
          <span className="text-[#B88722]">
            {t.titleHighlight}
          </span>
        </h2>

        <p className="mx-auto mt-2 max-w-[420px] px-3 text-[11px] leading-5 text-[#718096] sm:text-xs">
          {t.description}
        </p>

        <div className="mx-auto mt-4 h-[3px] w-12 rounded-full bg-gradient-to-r from-[#D4A63C] to-[#F2D99D]" />
      </div>

      {/* Feature cards */}
      <div className="relative grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
        {features.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={item.id}
              className="
                group relative flex min-h-[190px] flex-col
                overflow-hidden rounded-2xl
                border border-[#E9EDF3] bg-white
                p-3.5
                shadow-[0_5px_22px_rgba(23,43,69,0.045)]
                transition-all duration-300
                hover:-translate-y-1
                hover:border-[#D4A63C]/50
                hover:shadow-[0_14px_30px_rgba(23,43,69,0.09)]
                sm:min-h-[215px] sm:rounded-[22px] sm:p-5
              "
            >
              {/* Card top accent */}
              <div className="absolute left-4 right-4 top-0 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#D4A63C]/50 to-transparent opacity-70 transition-opacity group-hover:opacity-100" />

              {/* Number */}
              <span className="absolute right-3 top-3 text-[10px] font-extrabold tracking-wider text-[#DCE2EA]">
                0{index + 1}
              </span>

              {/* Icon */}
              <div className="
                flex h-11 w-11 items-center justify-center
                rounded-2xl border border-[#E8D7AC]
                bg-[#FFF9EC] text-[#A47B28]
                transition-all duration-300
                group-hover:scale-105
                group-hover:border-[#D4A63C]
                group-hover:bg-[#F8EBCB]
                sm:h-13 sm:w-13
              ">
                <Icon size={23} strokeWidth={1.8} />
              </div>

              {/* Label */}
              <div className="mt-4 flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D4A63C]" />
                <span className="text-[8px] font-extrabold tracking-[1px] text-[#A47B28]">
                  {item.label[language]}
                </span>
              </div>

              {/* Title */}
              <h3 className="mt-1.5 text-[13px] font-extrabold leading-snug text-[#172B45] sm:text-sm">
                {item.title[language]}
              </h3>

              {/* Description */}
              <p className="mt-2 text-[10px] leading-[1.65] text-[#7A8798] sm:text-[11px]">
                {item.description[language]}
              </p>

              {/* Bottom accent */}
              <div className="absolute bottom-0 left-5 right-5 h-px bg-gradient-to-r from-transparent via-[#D4A63C]/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            </div>
          );
        })}
      </div>

      {/* Trust strip */}
      <div className="
        relative mt-5 overflow-hidden rounded-2xl
        border border-[#E9EDF3] bg-[#F8FAFD]
        px-3 py-4 sm:mt-6 sm:px-5
      ">
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:gap-x-7">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 size={14} className="text-[#B88722]" />
            <span className="text-[9px] font-bold text-[#52647A] sm:text-[10px]">
              {t.verified}
            </span>
          </div>

          <span className="hidden h-4 w-px bg-[#DDE3EA] sm:block" />

          <div className="flex items-center gap-1.5">
            <ShieldCheck size={14} className="text-[#B88722]" />
            <span className="text-[9px] font-bold text-[#52647A] sm:text-[10px]">
              {t.secure}
            </span>
          </div>

          <span className="hidden h-4 w-px bg-[#DDE3EA] sm:block" />

          <div className="flex items-center gap-1.5">
            <Star size={13} className="fill-[#D4A63C] text-[#B88722]" />
            <span className="text-[9px] font-bold text-[#52647A] sm:text-[10px]">
              {t.trusted}
            </span>
          </div>
        </div>
      </div>

      {/* Premium CTA banner */}
      <div className="
        group relative mt-6 overflow-hidden
        rounded-[24px] border border-[#E8D7AC]
        bg-gradient-to-br from-[#172B45] via-[#203B5B] to-[#172B45]
        p-5 shadow-[0_12px_35px_rgba(23,43,69,0.13)]
        sm:mt-7 sm:rounded-[28px] sm:p-7
      ">
        {/* Decorative background */}
        <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full border border-white/[0.07]" />
        <div className="pointer-events-none absolute -right-4 -top-8 h-32 w-32 rounded-full border border-white/[0.07]" />
        <div className="pointer-events-none absolute -bottom-20 -left-16 h-48 w-48 rounded-full bg-[#D4A63C]/[0.10] blur-[60px]" />

        {/* Crown decoration */}
        <div className="
          absolute right-5 top-5 flex h-14 w-14
          items-center justify-center rounded-2xl
          border border-[#E5C77D]/25
          bg-white/[0.06] text-[#E5C77D]
          sm:right-7 sm:top-7 sm:h-16 sm:w-16
        ">
          <Crown size={27} strokeWidth={1.5} />
        </div>

        <div className="relative z-10 max-w-[440px]">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E5C77D]/25 bg-white/[0.06] px-3 py-1.5">
            <Sparkles size={11} className="text-[#E5C77D]" />
            <span className="text-[8px] font-extrabold tracking-[1.6px] text-[#E5C77D]">
              {t.onePlatform}
            </span>
          </div>

          <h3 className="mt-4 max-w-[270px] text-[22px] font-extrabold leading-tight text-white sm:max-w-none sm:text-[28px]">
            {t.everything}
            <br />
            <span className="text-[#E5C77D]">
              {t.allInOne}
            </span>
          </h3>

          <p className="mt-3 max-w-[390px] text-[10px] leading-[1.8] text-white/70 sm:text-xs">
            {t.bannerDescription}
          </p>

          <Link
            href="/home-services"
            className="
              group/button mt-5 inline-flex items-center
              gap-2.5 rounded-xl bg-[#E5C77D]
              px-5 py-3 text-[11px] font-extrabold
              text-[#172B45] shadow-[0_7px_20px_rgba(0,0,0,0.15)]
              transition-all duration-300
              hover:-translate-y-0.5 hover:bg-[#F1D99F]
              hover:shadow-[0_10px_25px_rgba(0,0,0,0.2)]
              active:scale-95
            "
          >
            {t.exploreServices}
            <ArrowRight
              size={15}
              className="transition-transform group-hover/button:translate-x-1"
            />
          </Link>
        </div>

        {/* Bottom gold line */}
        <div className="absolute bottom-0 left-8 right-8 h-[2px] bg-gradient-to-r from-transparent via-[#D4A63C]/70 to-transparent" />
      </div>

      {/* Small footer message */}
      <div className="mt-4 flex items-center justify-center gap-2">
        <CheckCircle2 size={13} className="text-[#B88722]" />
        <span className="text-center text-[10px] font-medium text-[#8290A0]">
          {t.trustedBy}
        </span>
      </div>
    </section>
  );
}
