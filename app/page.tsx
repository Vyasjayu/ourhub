
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Headphones,
  Wallet,
} from "lucide-react";

import Header from "@/components/Header";
import SearchBar from "@/components/SearchBar";
// import HeroBanner from "@/components/HeroBanner";
import PopularCategories from "@/components/PopularCategories";
import OfferBanner from "@/components/OfferBanner";
import MostBookedServices from "@/components/MostBookedServices";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import BottomNav from "@/components/BottomNav";
import CategoriesSheet from "@/components/CategoriesSheet";

import ScrollReveal from "@/ScrollReveal";
import { useLanguage } from "@/context/LanguageContext";
import Hero from "@/components/Hero";

export default function Home() {
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [search, setSearch] = useState("");

  const { language } = useLanguage();
  const isHindi = language === "hi";

  const t = {
    searchTitle: isHindi
      ? "आपको किस सर्विस की जरूरत है?"
      : "What service do you need today?",

    searchDescription: isHindi
      ? "अपनी जरूरत के अनुसार सर्विस खोजें"
      : "Find the right service for your needs",

    categoriesLabel: isHindi
      ? "हमारी सर्विस कैटेगरी"
      : "OUR SERVICE CATEGORIES",

    categoriesTitle: isHindi
      ? "अपनी पसंद की सर्विस चुनें"
      : "Explore Our Services",

    categoriesDescription: isHindi
      ? "आपकी हर जरूरत के लिए एक भरोसेमंद समाधान।"
      : "Reliable solutions for all your everyday needs.",

    offerLabel: isHindi
      ? "खास सुविधाएं"
      : "EXCLUSIVE BENEFITS",

    bookedLabel: isHindi
      ? "लोकप्रिय सेवाएं"
      : "POPULAR SERVICES",

    bookedTitle: isHindi
      ? "सबसे ज्यादा बुक की जाने वाली सेवाएं"
      : "Most Booked Services",

    bookedDescription: isHindi
      ? "हमारे ग्राहकों की पसंदीदा सेवाएं खोजें।"
      : "Discover services customers love and book frequently.",

    whyLabel: isHindi
      ? "हमारी खासियत"
      : "WHY CHOOSE OURHUB",

    reviewsLabel: isHindi
      ? "ग्राहकों का अनुभव"
      : "CUSTOMER EXPERIENCES",

    reviewsTitle: isHindi
      ? "हमारे ग्राहकों का भरोसा"
      : "What Our Customers Say",

    reviewsDescription: isHindi
      ? "हमारे ग्राहकों के अनुभव और उनकी राय।"
      : "Real experiences and feedback from our customers.",

    footerTag: isHindi
      ? "आपकी जरूरत, हमारा समाधान"
      : "YOUR NEEDS, OUR SOLUTION",

    footerTitle: isHindi
      ? "हर सर्विस, अब एक ही जगह।"
      : "Every Service. One Hub.",

    footerDescription: isHindi
      ? "भरोसेमंद प्रोफेशनल्स के साथ अपनी अगली सर्विस बुकिंग को आसान बनाएं।"
      : "Make your next service booking simple with trusted professionals.",

    footerButton: isHindi
      ? "सभी सेवाएं देखें"
      : "Explore All Services",

    copyright: isHindi
      ? "आपकी जरूरत, हमारी जिम्मेदारी।"
      : "Your Needs. Our Responsibility.",

    benefits: [
      {
        icon: ShieldCheck,
        title: isHindi ? "वेरिफाइड एक्सपर्ट्स" : "Verified Experts",
        subtitle: isHindi ? "भरोसेमंद प्रोफेशनल्स" : "Trusted Professionals",
      },
      {
        icon: Wallet,
        title: isHindi ? "सुरक्षित पेमेंट" : "Secure Payments",
        subtitle: isHindi ? "आसान भुगतान प्रक्रिया" : "Easy Payment Process",
      },
      {
        icon: Headphones,
        title: isHindi ? "कस्टमर सपोर्ट" : "Customer Support",
        subtitle: isHindi ? "आपकी सहायता के लिए" : "Here to Help You",
      },
    ],
  };

  return (
    <main className="relative min-h-screen overflow-x-clip bg-[#F8FAFD] text-[#172B45]">

      {/* ================= BACKGROUND ================= */}

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-64 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-[#D4A63C]/[0.08] blur-[150px]" />

        <div className="absolute -left-60 top-[1000px] h-[500px] w-[500px] rounded-full bg-blue-200/20 blur-[150px]" />

        <div className="absolute -right-60 top-[1900px] h-[500px] w-[500px] rounded-full bg-amber-100/40 blur-[150px]" />

        <div className="absolute inset-0 opacity-[0.16] [background-image:radial-gradient(#B88722_0.7px,transparent_0.7px)] [background-size:28px_28px]" />
      </div>

      {/* ================= APP WRAPPER ================= */}

      <div className="relative mx-auto min-h-screen w-full max-w-[1600px]">

        <ScrollReveal />

        {/* ================= HEADER ================= */}

        <header className="sticky top-0 z-40 border-b border-[#E9E2D5] bg-white/95 shadow-[0_4px_20px_rgba(23,43,69,0.045)] backdrop-blur-xl">
          <div className="mx-auto max-w-[1500px] px-3 sm:px-5 lg:px-8">
            <Header />
          </div>

          <div className="h-[2px] bg-gradient-to-r from-transparent via-[#D4A63C]/60 to-transparent" />
        </header>

        {/* ================= MAIN CONTENT ================= */}

        <div className="mx-auto w-full max-w-[1500px] px-3 pb-28 sm:px-5 lg:px-8 lg:pb-12">

          {/* ================= HERO BANNER ================= */}

          <section className="pt-3 sm:pt-5 lg:pt-7">
            <Hero />
          </section>

          {/* ================= SEARCH SECTION ================= */}

          <section className="relative z-10 mx-auto mt-7 max-w-[900px] sm:mt-9 lg:mt-11">

            <div className="mb-4 text-center">
              <div className="mb-2 flex items-center justify-center gap-2">
                <Sparkles size={14} className="text-[#B88722]" />

                <span className="text-[10px] font-extrabold tracking-[2px] text-[#B88722] sm:text-xs">
                  {t.searchTitle}
                </span>

                <Sparkles size={14} className="text-[#B88722]" />
              </div>

              <p className="text-[11px] text-slate-500 sm:text-sm">
                {t.searchDescription}
              </p>
            </div>

            <SearchBar
              value={search}
              onChange={setSearch}
            />

          </section>

          {/* ================= TRUST BENEFITS ================= */}

          <section className="relative z-10 mx-auto mt-7 max-w-[1100px] sm:mt-9">

            <div className="grid grid-cols-3 overflow-hidden rounded-2xl border border-[#E9E2D5] bg-white shadow-[0_8px_30px_rgba(23,43,69,0.045)] sm:rounded-3xl">

              {t.benefits.map((benefit, index) => {
                const Icon = benefit.icon;

                return (
                  <div
                    key={benefit.title}
                    className={`flex flex-col items-center justify-center px-1 py-4 text-center sm:flex-row sm:gap-3 sm:px-4 sm:py-5 ${
                      index !== 2
                        ? "border-r border-[#EEE8DC]"
                        : ""
                    }`}
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFF9EC] text-[#B88722] sm:h-11 sm:w-11">
                      <Icon size={19} />
                    </div>

                    <div className="mt-2 min-w-0 sm:mt-0 sm:text-left">
                      <p className="text-[9px] font-bold text-[#172B45] sm:text-xs">
                        {benefit.title}
                      </p>

                      <p className="mt-1 text-[8px] leading-3 text-slate-500 sm:text-[10px] sm:leading-4">
                        {benefit.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}

            </div>

          </section>

          {/* ================= POPULAR CATEGORIES ================= */}

          <section className="mt-10 scroll-mt-24 sm:mt-14 lg:mt-16">

            <SectionHeading
              label={t.categoriesLabel}
              title={t.categoriesTitle}
              description={t.categoriesDescription}
            />

            <div className="mt-5 rounded-[22px] border border-[#E9E4DA] bg-white p-3 shadow-[0_10px_35px_rgba(23,43,69,0.045)] sm:rounded-[28px] sm:p-5 lg:p-7">

              <PopularCategories
                search={search}
                onMoreClick={() => setCategoriesOpen(true)}
              />

            </div>

          </section>

          {/* ================= OFFER SECTION ================= */}

          <section className="mt-11 sm:mt-16">

            <div className="mb-4 flex items-center gap-3">
              <span className="h-[3px] w-8 rounded-full bg-[#D4A63C]" />

              <p className="text-[10px] font-extrabold tracking-[2px] text-[#B88722] sm:text-xs">
                {t.offerLabel}
              </p>
            </div>

            <div className="relative overflow-hidden rounded-[22px] border border-[#E6D5AE] bg-[#172B45] shadow-[0_15px_45px_rgba(23,43,69,0.10)] sm:rounded-[28px]">

              <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#D4A63C]/15 blur-[80px]" />

              <div className="relative">
                <OfferBanner />
              </div>

            </div>

          </section>

          {/* ================= MOST BOOKED SERVICES ================= */}

          <section className="mt-11 sm:mt-16">

            <SectionHeading
              label={t.bookedLabel}
              title={t.bookedTitle}
              description={t.bookedDescription}
            />

            <div className="mt-5 rounded-[22px] border border-[#E9E4DA] bg-white p-3 shadow-[0_10px_35px_rgba(23,43,69,0.045)] sm:rounded-[28px] sm:p-5 lg:p-7">

              <MostBookedServices search={search} />

            </div>

          </section>

          {/* ================= WHY CHOOSE US ================= */}

          <section className="mt-12 sm:mt-16">

            <div className="relative overflow-hidden rounded-[24px] border border-[#E8DFCD] bg-gradient-to-br from-white via-[#FFFCF6] to-[#F4F6FB] p-3 shadow-[0_12px_40px_rgba(23,43,69,0.05)] sm:rounded-[30px] sm:p-6 lg:p-8">

              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#D4A63C]/[0.09] blur-[70px]" />

              <div className="relative">

                <div className="mb-5 flex items-center gap-3">
                  <span className="h-[3px] w-8 rounded-full bg-[#D4A63C]" />

                  <span className="text-[10px] font-extrabold tracking-[2px] text-[#B88722] sm:text-xs">
                    {t.whyLabel}
                  </span>
                </div>

                <WhyChooseUs />

              </div>

            </div>

          </section>

          {/* ================= TESTIMONIALS ================= */}

          <section className="mt-12 sm:mt-16">

            <SectionHeading
              label={t.reviewsLabel}
              title={t.reviewsTitle}
              description={t.reviewsDescription}
            />

            <div className="mt-5 overflow-hidden rounded-[24px] border border-[#E8DFCD] bg-white p-3 shadow-[0_12px_40px_rgba(23,43,69,0.05)] sm:rounded-[30px] sm:p-6 lg:p-8">

              <Testimonials />

            </div>

          </section>

          {/* ================= FINAL CTA ================= */}

         <section className="relative mt-12 pb-6 sm:mt-16 sm:pb-8">

  <div className="group relative isolate overflow-hidden rounded-[28px] border border-[#D4A63C]/30 bg-gradient-to-br from-[#102039] via-[#172B45] to-[#203A59] px-5 py-11 text-center shadow-[0_20px_60px_rgba(23,43,69,0.16)] sm:rounded-[34px] sm:px-10 sm:py-14 lg:px-16">

    {/* Background Decorations */}
    <div className="pointer-events-none absolute -left-24 -top-28 h-72 w-72 rounded-full bg-[#D4A63C]/10 blur-[80px]" />

    <div className="pointer-events-none absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-[#E9BD5B]/10 blur-[90px]" />

    <div className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />

    {/* Decorative Borders */}
    <div className="pointer-events-none absolute inset-3 rounded-[22px] border border-white/[0.06] sm:inset-4 sm:rounded-[27px]" />

    <div className="relative mx-auto max-w-3xl">

      {/* Icon */}
      <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#E9BD5B]/30 bg-gradient-to-br from-[#E9BD5B]/20 to-[#D4A63C]/5 text-[#FFE08A] shadow-[0_8px_30px_rgba(212,166,60,0.12)] transition-transform duration-500 group-hover:rotate-6 group-hover:scale-105 sm:h-16 sm:w-16">
        <Sparkles size={27} strokeWidth={1.8} />
      </div>

      {/* Badge */}
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E9BD5B]/25 bg-[#E9BD5B]/10 px-4 py-2">
        <span className="h-1.5 w-1.5 rounded-full bg-[#FFE08A] shadow-[0_0_8px_#FFE08A]" />

        <p className="text-[10px] font-extrabold tracking-[2.5px] text-[#FFE08A] sm:text-xs">
          {t.footerTag}
        </p>
      </div>

      {/* Heading */}
      <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl lg:text-[42px] lg:leading-[1.2]">
        {t.footerTitle}
      </h2>

      {/* Description */}
      <p className="mx-auto mt-4 max-w-xl text-xs leading-7 text-white/70 sm:text-sm sm:leading-8">
        {t.footerDescription}
      </p>

      {/* CTA Button */}
      <Link
        href="/home-services"
        className="group/button mt-7 inline-flex items-center justify-center gap-3 rounded-xl border border-[#FFE08A]/50 bg-gradient-to-r from-[#FFE08A] via-[#E9BD5B] to-[#D4A63C] px-7 py-3.5 text-xs font-extrabold text-[#172B45] shadow-[0_8px_25px_rgba(212,166,60,0.22)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_35px_rgba(212,166,60,0.30)] active:scale-95 sm:px-9 sm:py-4 sm:text-sm"
      >
        {t.footerButton}

        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#172B45]/10 transition-all duration-300 group-hover/button:translate-x-1 group-hover/button:bg-[#172B45]/15">
          <ArrowRight size={16} />
        </span>
      </Link>

      {/* Decorative Divider */}
      <div className="mx-auto mt-9 flex max-w-[180px] items-center justify-center gap-3">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#E9BD5B]/60" />

        <Sparkles size={13} className="text-[#E9BD5B]" />

        <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#E9BD5B]/60" />
      </div>

      {/* Copyright */}
      <p className="mt-5 text-[10px] font-bold tracking-[1.8px] text-[#E9BD5B]/90 sm:text-xs">
        OURHUB <span className="mx-1 text-white/30">•</span> {t.copyright}
      </p>

    </div>
  </div>
</section>

        </div>

        {/* ================= CATEGORIES SHEET ================= */}

        <CategoriesSheet
          open={categoriesOpen}
          onClose={() => setCategoriesOpen(false)}
        />

        {/* ================= BOTTOM NAVIGATION ================= */}

        {/* <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-[#E9E2D5] bg-white/95 shadow-[0_-10px_35px_rgba(23,43,69,0.08)] backdrop-blur-xl">

          <div className="mx-auto w-full max-w-[700px]">
            <BottomNav
              onCategoriesClick={() => setCategoriesOpen(true)}
            />
          </div>

        </div> */}

      </div>

    </main>
  );
}

/* ================= REUSABLE SECTION HEADING ================= */

function SectionHeading({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description: string;
}) {
  return (
    <div className="text-center">

      <div className="mb-2 flex items-center justify-center gap-2">
        <span className="h-[2px] w-6 rounded-full bg-[#D4A63C]" />

        <span className="text-[9px] font-extrabold tracking-[2px] text-[#B88722] sm:text-[10px]">
          {label}
        </span>

        <span className="h-[2px] w-6 rounded-full bg-[#D4A63C]" />
      </div>

      <h2 className="text-xl font-extrabold tracking-tight text-[#172B45] sm:text-2xl lg:text-3xl">
        {title}
      </h2>

      <p className="mx-auto mt-2 max-w-[600px] text-[11px] leading-5 text-slate-500 sm:text-sm sm:leading-6">
        {description}
      </p>

    </div>
  );
}
