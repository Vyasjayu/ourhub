
"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Wallet,
  Headphones,
  Wrench,
  Home,
  Building2,
  Sparkles,
} from "lucide-react";
import { FaOm } from "react-icons/fa6";
import { useLanguage } from "@/context/LanguageContext";

export default function HeroBanner() {
  const { language } = useLanguage();
  const isHindi = language === "hi";

  const t = {
    trusted: isHindi ? "15K+ ग्राहकों का भरोसा" : "Trusted by 15K+ Customers",
    badge: isHindi ? "आपकी सुविधा, हमारी प्राथमिकता" : "YOUR CONVENIENCE, OUR PRIORITY",
    line1: isHindi ? "आपकी हर जरूरत" : "Everything You",
    line2: isHindi ? "अब एक ही जगह!" : "Need, All in",
    line3: isHindi ? "एक प्लेटफॉर्म" : "One Place!",
    description: isHindi
      ? "घर, पूजा, निर्माण और अन्य सेवाओं के लिए भरोसेमंद प्रोफेशनल्स खोजें और बुक करें।"
      : "Discover and book trusted professionals for home, religious, construction and other services.",
    verified: isHindi ? "वेरिफाइड" : "Verified",
    experts: isHindi ? "एक्सपर्ट्स" : "Experts",
    secure: isHindi ? "सुरक्षित" : "Secure",
    payments: isHindi ? "पेमेंट्स" : "Payments",
    support: isHindi ? "कस्टमर" : "Customer",
    assistance: isHindi ? "सपोर्ट" : "Support",
    bookNow: isHindi ? "अभी बुक करें" : "Explore Services",
    explore: isHindi ? "सभी सेवाएं देखें" : "Explore All Services",
    technician: isHindi ? "OurHub सर्विस प्रोफेशनल" : "OurHub Service Professional",
    trustedTag: isHindi ? "भरोसेमंद सेवा" : "Trusted Service",
  };

  const features = [
    {
      icon: ShieldCheck,
      title: t.verified,
      subtitle: t.experts,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      icon: Wallet,
      title: t.secure,
      subtitle: t.payments,
      color: "text-[#B88722]",
      bg: "bg-[#FFF8E8]",
    },
    {
      icon: Headphones,
      title: t.support,
      subtitle: t.assistance,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
  ];

  return (
    <section className="w-full px-3 pt-3 sm:px-5 lg:px-6 lg:pt-5">
      <div
        className="
          relative mx-auto w-full max-w-7xl overflow-hidden
          rounded-[24px] border border-[#E9DFC9]
          bg-gradient-to-br from-white via-[#FFFCF5] to-[#F8F4E9]
          shadow-[0_12px_40px_rgba(23,43,69,0.09)]
          sm:rounded-[30px]
        "
      >
        {/* Decorative background */}
        <div className="pointer-events-none absolute -left-24 -top-28 h-72 w-72 rounded-full bg-[#E8C875]/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 right-1/3 h-72 w-72 rounded-full bg-blue-100/50 blur-3xl" />

        <div className="relative grid min-h-[350px] grid-cols-1 items-center md:min-h-[390px] md:grid-cols-[1.05fr_0.95fr]">
          {/* LEFT CONTENT */}
          <div className="relative z-20 flex flex-col px-5 pb-5 pt-6 sm:px-8 sm:py-8 md:px-9 lg:px-12 lg:py-10">
            {/* Trust badge */}
            <div className="mb-4 flex w-fit items-center gap-2 rounded-full border border-[#E8D7AC] bg-white/90 px-3 py-2 shadow-sm">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FFF4D6] text-[#B88722]">
                <Sparkles size={13} />
              </span>
              <span className="text-[10px] font-bold tracking-wide text-[#172B45] sm:text-xs">
                {t.trusted}
              </span>
            </div>

            {/* Small label */}
            <div className="mb-3 flex items-center gap-2">
              <span className="h-[2px] w-7 rounded-full bg-[#D4A63C]" />
              <span className="text-[9px] font-bold tracking-[1.5px] text-[#B88722] sm:text-[10px]">
                {t.badge}
              </span>
            </div>

            {/* Main heading */}
            <h1 className="max-w-[600px] text-[30px] font-extrabold leading-[1.16] tracking-tight text-[#172B45] sm:text-[39px] sm:leading-[1.17] lg:text-[49px]">
              {t.line1}
              <br />
              {t.line2}
              <br />
              <span className="relative inline-block text-[#B88722]">
                {t.line3}
                <span className="absolute -bottom-1 left-0 h-[3px] w-2/3 rounded-full bg-[#D4A63C]/50" />
              </span>
            </h1>

            {/* Description */}
            <p className="mt-4 max-w-[470px] text-[12px] leading-6 text-slate-600 sm:text-sm sm:leading-7">
              {t.description}
            </p>

            {/* CTA */}
            <div className="mt-5">
              <Link
                href="/home-services"
                className="
                  group inline-flex items-center justify-center gap-2
                  rounded-xl bg-[#172B45] px-5 py-3
                  text-xs font-bold text-white
                  shadow-[0_7px_20px_rgba(23,43,69,0.18)]
                  transition-all duration-300
                  hover:-translate-y-1 hover:bg-[#243D5E]
                  hover:shadow-lg active:scale-95
                  sm:px-6 sm:py-3.5 sm:text-sm
                "
              >
                {t.bookNow}
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>

            {/* Trust features */}
            <div className="mt-7 flex max-w-[440px] items-center gap-3 border-t border-[#E9DFC9] pt-5 sm:gap-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={feature.title}
                    className={`flex min-w-0 items-center gap-2 ${
                      index !== 0 ? "border-l border-[#E9DFC9] pl-3 sm:pl-5" : ""
                    }`}
                  >
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${feature.bg}`}
                    >
                      <Icon size={17} className={feature.color} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-[10px] font-bold text-[#172B45] sm:text-xs">
                        {feature.title}
                      </p>
                      <p className="text-[9px] text-slate-500 sm:text-[10px]">
                        {feature.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT VISUAL */}
          <div className="relative hidden h-full min-h-[390px] items-center justify-center md:flex">
            {/* Decorative circles */}
            <div className="absolute right-[8%] top-[10%] h-[290px] w-[290px] rounded-full border border-[#D4A63C]/20" />
            <div className="absolute right-[13%] top-[15%] h-[250px] w-[250px] rounded-full border border-[#D4A63C]/20" />
            <div className="absolute right-[18%] top-[20%] h-[210px] w-[210px] rounded-full bg-gradient-to-br from-[#F7EAC7] to-[#E8D5A5]/30" />
            <div className="absolute right-[16%] top-[20%] h-52 w-52 rounded-full bg-[#D4A63C]/15 blur-3xl" />

            {/* Technician image */}
            <Image
              src="/images/hero-technician.png"
              alt={t.technician}
              width={380}
              height={430}
              priority
              sizes="(max-width: 1024px) 40vw, 380px"
              className="
                relative z-10 mt-5 h-[330px] w-auto
                max-w-[90%] object-contain
                drop-shadow-[0_12px_16px_rgba(23,43,69,0.15)]
                lg:h-[380px]
              "
            />

            {/* Floating service icons */}
            <div className="absolute left-[9%] top-[19%] z-20 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E9DFC9] bg-white shadow-lg shadow-[#172B45]/10">
              <Wrench size={21} className="text-[#B88722]" />
            </div>

            <div className="absolute right-[8%] top-[18%] z-20 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E9DFC9] bg-white shadow-lg shadow-[#172B45]/10">
              <Home size={21} className="text-[#B88722]" />
            </div>

            <div className="absolute left-[7%] top-[52%] z-20 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E9DFC9] bg-white shadow-lg shadow-[#172B45]/10">
              <FaOm size={21} className="text-[#B88722]" />
            </div>

            <div className="absolute right-[7%] top-[53%] z-20 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E9DFC9] bg-white shadow-lg shadow-[#172B45]/10">
              <Building2 size={21} className="text-[#B88722]" />
            </div>

            {/* Floating trust card */}
            <div className="absolute bottom-[12%] right-[5%] z-30 flex items-center gap-2.5 rounded-2xl border border-[#E9DFC9] bg-white/95 px-4 py-3 shadow-xl shadow-[#172B45]/10 backdrop-blur">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50">
                <ShieldCheck size={19} className="text-emerald-600" />
              </div>
              <div>
                <p className="text-[11px] font-bold text-[#172B45]">
                  {t.trustedTag}
                </p>
                <p className="text-[9px] text-slate-500">
                  OurHub Services
                </p>
              </div>
            </div>
          </div>

          {/* Mobile image */}
          <div className="relative mx-4 mb-4 flex h-[175px] items-center justify-center overflow-hidden rounded-2xl border border-[#E9DFC9] bg-gradient-to-br from-[#FFF9EC] to-[#F2E7CB] md:hidden">
            <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#D4A63C]/30" />
            <div className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4A63C]/15 blur-xl" />

            <Image
              src="/images/hero-technician.png"
              alt={t.technician}
              width={210}
              height={230}
              priority
              sizes="210px"
              className="relative z-10 h-[170px] w-auto object-contain"
            />

            <div className="absolute left-4 top-5 z-20 flex h-9 w-9 items-center justify-center rounded-xl border border-[#E9DFC9] bg-white shadow-md">
              <Wrench size={17} className="text-[#B88722]" />
            </div>

            <div className="absolute right-4 top-5 z-20 flex h-9 w-9 items-center justify-center rounded-xl border border-[#E9DFC9] bg-white shadow-md">
              <Home size={17} className="text-[#B88722]" />
            </div>

            <div className="absolute bottom-4 left-5 z-20 flex h-9 w-9 items-center justify-center rounded-xl border border-[#E9DFC9] bg-white shadow-md">
              <FaOm size={17} className="text-[#B88722]" />
            </div>

            <div className="absolute bottom-4 right-5 z-20 flex h-9 w-9 items-center justify-center rounded-xl border border-[#E9DFC9] bg-white shadow-md">
              <Building2 size={17} className="text-[#B88722]" />
            </div>
          </div>
        </div>

        {/* Bottom gold accent */}
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#D4A63C] to-transparent" />
      </div>
    </section>
  );
}
