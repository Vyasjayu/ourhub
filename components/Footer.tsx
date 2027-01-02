"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Headphones,
} from "lucide-react";

import { useLanguage } from "@/context/LanguageContext";

const footerLinks = [
  {
    href: "/about",
    en: "About Us",
    hi: "हमारे बारे में",
  },
  {
    href: "/contact",
    en: "Contact Us",
    hi: "संपर्क करें",
  },
  {
    href: "/privacy-policy",
    en: "Privacy Policy",
    hi: "प्राइवेसी पॉलिसी",
  },
  {
    href: "/terms-and-conditions",
    en: "Terms & Conditions",
    hi: "नियम और शर्तें",
  },
  {
    href: "/refund-policy",
    en: "Refund Policy",
    hi: "रिफंड पॉलिसी",
  },
  {
    href: "/cancellation-policy",
    en: "Cancellation Policy",
    hi: "कैंसलेशन पॉलिसी",
  },
];

export default function Footer() {
  const { language } = useLanguage();
  const isHindi = language === "hi";

  const t = {
    tagline: isHindi
      ? "सभी सर्विसेज, एक ही हब"
      : "ALL SERVICES, ONE HUB",

    description: isHindi
      ? "धार्मिक सेवाओं, होम सर्विसेज, कंस्ट्रक्शन, इवेंट्स, वेब डेवलपमेंट और अन्य सेवाओं के लिए भरोसेमंद प्रोफेशनल्स बुक करें। आपकी सभी जरूरतों का एक ही समाधान।"
      : "Book trusted professionals for religious services, home services, construction, events, web development and more. All your service needs, conveniently in one place.",

    verified: isHindi ? "वेरिफाइड प्रोफेशनल्स" : "Verified Professionals",
    onTime: isHindi ? "आसान बुकिंग" : "Easy Booking",
    support: isHindi ? "कस्टमर सपोर्ट" : "Customer Support",

    quickLinks: isHindi ? "महत्वपूर्ण लिंक्स" : "Quick Links",
    contactUs: isHindi ? "संपर्क जानकारी" : "Contact Information",

    email: isHindi ? "ईमेल एड्रेस" : "Email Address",
    phone: isHindi ? "फोन नंबर" : "Phone Number",

    serviceAreas: isHindi ? "हमारे सर्विस एरिया" : "Our Service Areas",
    workingHours: isHindi ? "कार्य समय" : "Working Hours",

    days: isHindi ? "सोमवार – रविवार" : "Monday – Sunday",

    chat: isHindi
      ? "WhatsApp पर हमसे बात करें"
      : "Chat With Us on WhatsApp",

    chatDescription: isHindi
      ? "बुकिंग या किसी भी जानकारी के लिए हमसे संपर्क करें।"
      : "Contact us for bookings, assistance or any service-related queries.",

    allRights: isHindi
      ? "सर्वाधिकार सुरक्षित।"
      : "All Rights Reserved.",

    madeForYou: isHindi
      ? "आपकी सुविधा के लिए बनाया गया"
      : "Made for Your Convenience",
  };

  return (
    <footer className="relative mt-12 overflow-hidden border-t border-[#E9DFCB] bg-[#FFFCF6] text-[#172B45] sm:mt-16">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-[#D4A63C]/[0.07] blur-[90px]" />

      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#172B45]/[0.04] blur-[100px]" />

      {/* Main Footer */}
      <div className="relative mx-auto max-w-7xl px-4 pb-6 pt-12 sm:px-6 sm:pt-14 lg:px-8 lg:pt-16">

        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_1fr] lg:gap-14">

          {/* Brand Section */}
          <div>

            {/* Logo */}
            <Link
              href="/"
              className="mb-5 inline-flex items-center gap-3"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D4A63C]/30 bg-gradient-to-br from-[#172B45] to-[#294766] shadow-lg shadow-[#172B45]/10">
                <span className="text-lg font-black tracking-tight text-[#FFE08A]">
                  OH
                </span>
              </div>

              <div>
                <h2 className="text-xl font-extrabold tracking-tight text-[#172B45] sm:text-2xl">
                  OurHub{" "}
                  <span className="text-[#B88722]">
                    Services
                  </span>
                </h2>

                <p className="mt-0.5 text-[10px] font-bold tracking-[1.7px] text-[#A87919]">
                  {t.tagline}
                </p>
              </div>
            </Link>

            {/* Description */}
            <p className="max-w-md text-sm leading-7 text-slate-500">
              {t.description}
            </p>

            {/* Trust Points */}
            <div className="mt-6 flex flex-wrap gap-2">

              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A63C]/20 bg-white px-3 py-2 shadow-sm">
                <ShieldCheck
                  size={14}
                  className="text-[#B88722]"
                />

                <span className="text-[10px] font-bold text-[#172B45]">
                  {t.verified}
                </span>
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A63C]/20 bg-white px-3 py-2 shadow-sm">
                <CheckCircle2
                  size={14}
                  className="text-[#B88722]"
                />

                <span className="text-[10px] font-bold text-[#172B45]">
                  {t.onTime}
                </span>
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A63C]/20 bg-white px-3 py-2 shadow-sm">
                <Headphones
                  size={14}
                  className="text-[#B88722]"
                />

                <span className="text-[10px] font-bold text-[#172B45]">
                  {t.support}
                </span>
              </div>

            </div>
          </div>

          {/* Quick Links */}
          <div>

            <FooterHeading title={t.quickLinks} />

            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-1">

              {footerLinks.map((item) => (
                <FooterLink
                  key={item.href}
                  href={item.href}
                  label={isHindi ? item.hi : item.en}
                />
              ))}

            </div>
          </div>

          {/* Contact Section */}
          <div>

            <FooterHeading title={t.contactUs} />

            <div className="space-y-3">

              {/* Email */}
              <a
                href="mailto:support@ourhubservices.com"
                className="group flex items-center gap-3 rounded-2xl border border-[#E9DFCB] bg-white p-3.5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D4A63C]/50 hover:shadow-md"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF9EC] text-[#B88722] transition group-hover:bg-[#172B45] group-hover:text-[#FFE08A]">
                  <Mail size={19} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    {t.email}
                  </p>

                  <p className="mt-1 truncate text-xs font-bold text-[#172B45] sm:text-sm">
                    support@ourhubservices.com
                  </p>
                </div>

                <ArrowUpRight
                  size={16}
                  className="shrink-0 text-slate-300 transition group-hover:text-[#B88722]"
                />
              </a>

              {/* Phone */}
              <a
                href="tel:+918878632431"
                className="group flex items-center gap-3 rounded-2xl border border-[#E9DFCB] bg-white p-3.5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D4A63C]/50 hover:shadow-md"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF9EC] text-[#B88722] transition group-hover:bg-[#172B45] group-hover:text-[#FFE08A]">
                  <Phone size={19} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    {t.phone}
                  </p>

                  <p className="mt-1 text-sm font-bold text-[#172B45]">
                    +91 88786 32431
                  </p>
                </div>

                <ArrowUpRight
                  size={16}
                  className="shrink-0 text-slate-300 transition group-hover:text-[#B88722]"
                />
              </a>

              {/* Location */}
              <div className="flex items-center gap-3 rounded-2xl border border-[#E9DFCB] bg-white p-3.5 shadow-sm">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF9EC] text-[#B88722]">
                  <MapPin size={19} />
                </div>

                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    {t.serviceAreas}
                  </p>

                  <p className="mt-1 text-sm font-bold text-[#172B45]">
                    Ujjain • Ratlam • Indore
                  </p>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-center gap-3 rounded-2xl border border-[#E9DFCB] bg-white p-3.5 shadow-sm">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF9EC] text-[#B88722]">
                  <Clock3 size={19} />
                </div>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    {t.workingHours}
                  </p>

                  <p className="mt-1 text-sm font-bold text-[#172B45]">
                    {t.days}
                  </p>

                  <p className="mt-0.5 text-xs text-slate-500">
                    9:00 AM – 8:00 PM
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* WhatsApp CTA */}
        <div className="relative mt-12 overflow-hidden rounded-[26px] border border-[#D4A63C]/30 bg-gradient-to-br from-[#102039] via-[#172B45] to-[#203A59] px-5 py-7 shadow-[0_15px_40px_rgba(23,43,69,0.12)] sm:px-8 sm:py-8">

          <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-[#D4A63C]/10 blur-[70px]" />

          <div className="pointer-events-none absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-[#D4A63C]/10 blur-[70px]" />

          <div className="relative flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">

            <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-4">

              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#E9BD5B]/30 bg-[#E9BD5B]/10 text-[#FFE08A]">
                <MessageCircle size={25} />
              </div>

              <div>
                <h3 className="text-lg font-extrabold text-white sm:text-xl">
                  {t.chat}
                </h3>

                <p className="mt-1 max-w-md text-xs leading-6 text-white/60 sm:text-sm">
                  {t.chatDescription}
                </p>
              </div>

            </div>

            <a
              href="https://wa.me/918878632431"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-full shrink-0 items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#FFE08A] to-[#D4A63C] px-6 py-3.5 text-sm font-extrabold text-[#172B45] shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl active:scale-95 sm:w-auto"
            >
              <MessageCircle size={18} />

              {isHindi ? "अभी चैट करें" : "Chat Now"}

              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-10 border-t border-[#E9DFCB] pt-6">

          <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">

            <p className="text-xs leading-6 text-slate-500">
              © {new Date().getFullYear()}{" "}
              <span className="font-extrabold text-[#172B45]">
                OurHub Services.
              </span>{" "}
              {t.allRights}
            </p>

            <div className="flex items-center gap-2 text-[11px] font-bold text-[#A87919]">
              <Sparkles size={14} />

              {t.madeForYou}
            </div>

          </div>

          <div className="mt-5 text-center">
            <span className="text-[10px] font-extrabold tracking-[2.5px] text-[#B88722]">
              {t.tagline}
            </span>
          </div>

        </div>

      </div>
    </footer>
  );
}

/* Footer Heading */
function FooterHeading({ title }: { title: string }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <h3 className="shrink-0 text-sm font-extrabold tracking-wide text-[#172B45]">
        {title}
      </h3>

      <div className="h-px flex-1 bg-gradient-to-r from-[#D4A63C]/50 to-transparent" />
    </div>
  );
}

/* Footer Link */
function FooterLink({
  href,
  label,
}: {
  href: string;
  label: string;
}) {
  return (
    <Link
      href={href}
      className="group flex min-h-[42px] items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-slate-500 transition-all duration-200 hover:bg-white hover:text-[#B88722] hover:shadow-sm"
    >
      <span>{label}</span>

      <ArrowUpRight
        size={14}
        className="text-slate-300 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#B88722]"
      />
    </Link>
  );
}