"use client";

import React from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

const heroSlides = [
  {
    image: "/images/cities/jakarta.jpg",
    title: "Jakarta",
  },
  {
    image: "/images/cities/bandung.jpg",
    title: "Bandung",
  },
  {
    image: "/images/cities/sukabumi.jpg",
    title: "Sukabumi",
  },
];

const services = [
  {
    id: "reguler",
    title: "Perjalanan Reguler",
    subtitle: "Shuttle travel door-to-door",
    badge: "Populer",
    badgeBg: "bg-sagara-600 text-white",
    icon: "🚐",
    href: "/layanan/reguler",
  },
  {
    id: "carter-drop",
    title: "Carter Drop Privat",
    subtitle: "Privat 1-arah bebas antre",
    badge: "Eksklusif",
    badgeBg: "bg-amber-500 text-sagara-950 font-black",
    icon: "🚖",
    href: "/layanan/carter-drop",
  },
  {
    id: "carter-driver",
    title: "Carter Mobil + Driver",
    subtitle: "Sewa harian & wisata",
    badge: "Harian",
    badgeBg: "bg-rose-600 text-white",
    icon: "🚘",
    href: "/layanan/carter-driver",
  },
  {
    id: "paket-kilat",
    title: "Titip Paket Kilat",
    subtitle: "Same-day 1 hari sampai",
    badge: "Kilat",
    badgeBg: "bg-emerald-600 text-white",
    icon: "📦",
    href: "/layanan/paket-kilat",
  },
];

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col justify-between overflow-hidden bg-warm-100">
      {/* 100% Bright, Unfiltered Background Slider */}
      <div className="absolute inset-0 z-0">
        <Swiper
          modules={[Autoplay, EffectFade, Pagination]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{
            clickable: true,
            el: ".hero-swiper-pagination",
          }}
          loop={true}
          className="h-full w-full"
        >
          {heroSlides.map((slide, idx) => (
            <SwiperSlide key={idx} className="relative h-full w-full">
              {/* Use native <img> with loading=lazy for better mobile performance */}
              <img
                src={slide.image}
                alt={slide.title}
                className="absolute inset-0 w-full h-full object-cover"
                loading={idx === 0 ? "eager" : "lazy"}
                decoding="async"
              />
              {/* Minimal top shadow for Navbar contrast only */}
              <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black/50 to-transparent pointer-events-none" />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Top Banner Tagline (Minimal, Non-obstructive) */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-28 sm:pt-32 text-center">
        <div className="inline-flex items-center gap-2 bg-sagara-950/80 backdrop-blur-md border border-white/30 text-white text-xs font-extrabold px-4 py-2 rounded-full shadow-lg">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
          SARAGA WISATA — TRAVEL &amp; CARTER DOOR-TO-DOOR
        </div>

        {/* Short Impactful Tagline */}
        <h1 className="text-3xl sm:text-5xl font-black text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] tracking-tight mt-4 max-w-3xl mx-auto leading-tight">
          Perjalanan Antar Kota Langsung dari Pintu Rumah Anda
        </h1>
        <p className="text-white text-xs sm:text-base font-bold drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] max-w-lg mx-auto mt-2">
          Pilihan tepat untuk shuttle travel reguler, carter privat, dan kirim paket kilat.
        </p>
      </div>

      {/* Bottom Floating Glass Services Panel (Clear photo visible in middle!) */}
      <div className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-8 sm:pb-12 mt-auto">
        <div className="bg-white/90 backdrop-blur-xl border border-white/60 shadow-2xl rounded-3xl p-4 sm:p-5">
          <div className="flex items-center justify-between mb-3 px-2">
            <span className="text-[11px] font-black uppercase tracking-widest text-sagara-800 flex items-center gap-1.5">
              <span>✨</span> Layanan Utama Saraga Wisata
            </span>
            <span className="text-[10px] font-bold text-warm-500 inline-block">
              Pilih salah satu layanan untuk lihat detail &amp; pesan
            </span>
          </div>

          {/* 4 Interactive Service Option Buttons */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {services.map((s) => (
              <Link
                key={s.id}
                href={s.href}
                className="group bg-white hover:bg-sagara-50 border border-warm-200/90 hover:border-sagara-400 rounded-2xl p-3.5 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-2xl group-hover:scale-110 transition-transform">
                      {s.icon}
                    </span>
                    <span className={`text-[9px] px-2 py-0.5 rounded-full ${s.badgeBg} uppercase tracking-wider`}>
                      {s.badge}
                    </span>
                  </div>
                  <h3 className="font-extrabold text-warm-900 text-xs sm:text-sm group-hover:text-sagara-700 transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-warm-500 text-[10px] leading-tight mt-1 line-clamp-1">
                    {s.subtitle}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-warm-100 flex items-center justify-between text-[11px] font-extrabold text-sagara-700 group-hover:text-amber-600">
                  <span>Lihat Detail</span>
                  <span className="group-hover:translate-x-1 transition-transform">➔</span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Swiper Pagination Indicator */}
        <div className="hero-swiper-pagination flex justify-center gap-2 mt-4 relative z-30" />
      </div>
    </section>
  );
}
