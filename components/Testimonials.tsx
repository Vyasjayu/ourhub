"use client";

import Image from "next/image";
import {
  Star,
  Quote,
  ShieldCheck,
  MessageCircleHeart,
  Sparkles,
} from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import { useLanguage } from "@/context/LanguageContext";

import "swiper/css";
import "swiper/css/pagination";

const testimonials = [
  {
    id: 1,
    name: "Rahul Sharma",
    city: { en: "Indore", hi: "इंदौर" },
    image: "/images/testimonials/user1.jpg",
    review: {
      en: "Excellent service! Booking was quick and the pandit arrived on time. The entire experience was smooth and hassle-free. Highly recommended!",
      hi: "बेहतरीन सर्विस! बुकिंग बहुत जल्दी हो गई और पंडित जी समय पर पहुंचे। पूरा अनुभव बहुत शानदार और आसान रहा। मैं जरूर रिकमेंड करूंगा!",
    },
    rating: 5,
    service: { en: "Pooja Booking", hi: "पूजा बुकिंग" },
  },
  {
    id: 2,
    name: "Priya Verma",
    city: { en: "Bhopal", hi: "भोपाल" },
    image: "/images/testimonials/user2.jpg",
    review: {
      en: "Booked AC repair through OurHub. The professional was polite, skilled and completed the work perfectly. Very affordable and reliable service!",
      hi: "OurHub के जरिए AC रिपेयर बुक किया। सर्विस प्रोफेशनल बहुत अच्छे और कुशल थे। काम भी शानदार तरीके से पूरा हुआ। किफायती और भरोसेमंद सर्विस!",
    },
    rating: 5,
    service: { en: "AC Repair", hi: "AC रिपेयर" },
  },
  {
    id: 3,
    name: "Amit Patel",
    city: { en: "Ujjain", hi: "उज्जैन" },
    image: "/images/testimonials/user3.jpg",
    review: {
      en: "Very smooth experience with OurHub. The booking process was simple, payment was secure and customer support was excellent.",
      hi: "OurHub के साथ बहुत शानदार अनुभव रहा। बुकिंग प्रक्रिया आसान थी, पेमेंट सुरक्षित था और कस्टमर सपोर्ट भी बेहतरीन था।",
    },
    rating: 5,
    service: { en: "Home Services", hi: "होम सर्विसेज" },
  },
];

export default function Testimonials() {
  const { language } = useLanguage();
  const isHindi = language === "hi";

  const t = {
    badge: isHindi ? "ग्राहकों का भरोसा" : "CUSTOMER LOVE",

    title: isHindi
      ? "हमारे ग्राहक क्या कहते हैं?"
      : "What Our Customers Say",

    subtitle: isHindi
      ? "हमारी सर्विस का अनुभव करने वाले ग्राहकों की राय।"
      : "Real experiences from customers who trust OurHub.",

    trusted: isHindi ? "भरोसेमंद अनुभव" : "Trusted Experience",

    verified: isHindi ? "शानदार सर्विस" : "Great Service",

    reviews: isHindi ? "ग्राहक समीक्षाएं" : "Customer Reviews",
  };

  return (
    <section className="relative mt-12 overflow-hidden bg-[#FFFCF6] py-12 sm:mt-16 sm:py-16">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-20 top-10 h-48 w-48 rounded-full bg-[#D4A63C]/10 blur-3xl" />

      <div className="pointer-events-none absolute -right-20 bottom-0 h-56 w-56 rounded-full bg-[#172B45]/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mx-auto mb-9 max-w-2xl text-center sm:mb-12">

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#D4A63C]/30 bg-white px-4 py-2 shadow-sm">
            <Sparkles size={15} className="text-[#B88722]" />

            <span className="text-[11px] font-bold tracking-[0.12em] text-[#A87919] sm:text-xs">
              {t.badge}
            </span>
          </div>

          <h2 className="text-2xl font-extrabold tracking-tight text-[#172B45] sm:text-3xl lg:text-4xl">
            {t.title}
          </h2>

          <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-slate-500 sm:text-base">
            {t.subtitle}
          </p>

          {/* Rating Summary */}
          <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-[#E9DFCB] bg-white px-5 py-3 shadow-sm">

            <div className="flex items-center gap-1">
              <Star
                size={19}
                className="fill-[#D4A63C] text-[#D4A63C]"
              />

              <span className="text-lg font-extrabold text-[#172B45]">
                5.0
              </span>
            </div>

            <div className="h-7 w-px bg-slate-200" />

            <div className="text-left">
              <p className="text-xs font-bold text-[#172B45]">
                {t.reviews}
              </p>

              <p className="text-[11px] text-slate-400">
                {isHindi ? "रेटिंग अनुभव" : "Customer feedback"}
              </p>
            </div>
          </div>
        </div>

        {/* Testimonial Slider */}
        <Swiper
          modules={[Autoplay, Pagination]}
          slidesPerView={1}
          spaceBetween={18}
          centeredSlides={false}
          loop={true}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          pagination={{
            clickable: true,
            dynamicBullets: true,
          }}
          breakpoints={{
            640: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 24,
            },
          }}
          className="testimonialSwiper !pb-12"
        >
          {testimonials.map((item) => (
            <SwiperSlide key={item.id} className="!h-auto">

              <div className="group relative flex h-full min-h-[280px] flex-col overflow-hidden rounded-3xl border border-[#E9DFCB] bg-white p-5 shadow-[0_8px_30px_rgba(23,43,69,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D4A63C]/50 hover:shadow-[0_15px_40px_rgba(23,43,69,0.10)] sm:p-6">

                {/* Top Decoration */}
                <div className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF9EC] text-[#B88722]">
                  <Quote size={21} />
                </div>

                {/* Rating */}
                <div className="mb-5 flex items-center gap-1">
                  {Array.from({ length: item.rating }).map((_, index) => (
                    <Star
                      key={index}
                      size={17}
                      className="fill-[#D4A63C] text-[#D4A63C]"
                    />
                  ))}

                  <span className="ml-2 text-xs font-bold text-[#172B45]">
                    5.0
                  </span>
                </div>

                {/* Review */}
                <p className="flex-1 text-sm leading-7 text-slate-600">
                  “{item.review[language]}”
                </p>

                {/* Service Tag */}
                <div className="mt-5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A63C]/20 bg-[#FFF9EC] px-3 py-1.5 text-[11px] font-semibold text-[#A87919]">
                    <ShieldCheck size={13} />
                    {item.service[language]}
                  </span>
                </div>

                {/* Divider */}
                <div className="my-5 h-px bg-gradient-to-r from-transparent via-[#E9DFCB] to-transparent" />

                {/* User Details */}
                <div className="flex items-center gap-3">

                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-[#D4A63C]/60 bg-[#FFF9EC]">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-sm font-bold text-[#172B45]">
                      {item.name}
                    </h3>

                    <p className="mt-0.5 text-xs text-slate-400">
                      {item.city[language]}
                    </p>
                  </div>

                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F8FAFD] text-[#B88722]">
                    <MessageCircleHeart size={18} />
                  </div>

                </div>
              </div>

            </SwiperSlide>
          ))}
        </Swiper>

        {/* Bottom Trust Strip */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-7 gap-y-3">

          <div className="flex items-center gap-2 text-xs font-semibold text-[#172B45]">
            <ShieldCheck size={16} className="text-[#B88722]" />
            {t.trusted}
          </div>

          <div className="hidden h-4 w-px bg-[#E9DFCB] sm:block" />

          <div className="flex items-center gap-2 text-xs font-semibold text-[#172B45]">
            <Star size={16} className="fill-[#D4A63C] text-[#D4A63C]" />
            {t.verified}
          </div>

        </div>

      </div>

      {/* Swiper Pagination Styling */}
      <style jsx global>{`
        .testimonialSwiper .swiper-pagination {
          bottom: 0 !important;
        }

        .testimonialSwiper .swiper-pagination-bullet {
          width: 7px;
          height: 7px;
          background: #cbd5e1;
          opacity: 1;
          transition: all 0.3s ease;
        }

        .testimonialSwiper .swiper-pagination-bullet-active {
          width: 22px;
          border-radius: 10px;
          background: #b88722;
        }
      `}</style>

    </section>
  );
}