"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, MapPin, Sparkles, Clock, Navigation } from "lucide-react";

interface Destination {
  city: string;
  duration: string;
  frequency: string;
  priceNote: string;
}

interface CityOrigin {
  id: string;
  name: string;
  tagline: string;
  image: string;
  badge: string;
  destinations: Destination[];
}

const originCities: CityOrigin[] = [
  {
    id: "bandung",
    name: "Keberangkatan Bandung",
    tagline: "Hub utama perjalanan door-to-door ke Jakarta, Bandara Soetta, Sukabumi, & kota-kota besar.",
    image: "/images/cities/bandung.jpg",
    badge: "Hub Utama",
    destinations: [
      { city: "Jakarta", duration: "3 jam", frequency: "Setiap 1 Jam", priceNote: "Paling Populer" },
      { city: "Bandara Soekarno Hatta", duration: "3.5 jam", frequency: "Setiap 2 Jam", priceNote: "Shuttle Bandara" },
      { city: "Sukabumi", duration: "3.5 jam", frequency: "4 Keberangkatan / hari", priceNote: "Door-to-Door" },
      { city: "Bogor", duration: "3 jam", frequency: "Setiap 2 Jam", priceNote: "Door-to-Door" },
      { city: "Bekasi", duration: "2.5 jam", frequency: "Setiap 1.5 Jam", priceNote: "Door-to-Door" },
      { city: "Cianjur", duration: "2 jam", frequency: "Setiap 2 Jam", priceNote: "Door-to-Door" },
    ],
  },
  {
    id: "jakarta",
    name: "Keberangkatan Jakarta",
    tagline: "Layanan jemput langsung dari rumah area Jabodetabek menuju Bandung, Bogor, & Jawa Tengah.",
    image: "/images/cities/jakarta.jpg",
    badge: "Ibukota",
    destinations: [
      { city: "Bandung", duration: "3 jam", frequency: "Setiap 1 Jam", priceNote: "Paling Populer" },
      { city: "Bandara Soekarno Hatta", duration: "45 menit", frequency: "Setiap 30 Menit", priceNote: "Express" },
      { city: "Sukabumi", duration: "4 jam", frequency: "Setiap 2 Jam", priceNote: "Door-to-Door" },
      { city: "Bogor", duration: "1.5 jam", frequency: "Setiap 1 Jam", priceNote: "Door-to-Door" },
      { city: "Bekasi", duration: "1 jam", frequency: "Setiap 30 Menit", priceNote: "Door-to-Door" },
      { city: "Sukabumi", duration: "3.5 jam", frequency: "4 Keberangkatan / hari", priceNote: "Executive" },
    ],
  },
  {
    id: "bandara-soetta",
    name: "Bandara Soekarno Hatta",
    image: "/images/cities/bandara-soetta.jpg",
    tagline: "Shuttle privat & reguler langsung dari Terminal 1, 2, & 3 Soetta menuju kota tujuan Anda.",
    badge: "Bandara Express",
    destinations: [
      { city: "Bandung", duration: "3.5 jam", frequency: "Setiap 1 Jam", priceNote: "Shuttle Langsung" },
      { city: "Sukabumi", duration: "4.5 jam", frequency: "3 Keberangkatan / hari", priceNote: "Door-to-Door" },
      { city: "Bogor", duration: "1.5 jam", frequency: "Setiap 1 Jam", priceNote: "Express" },
      { city: "Bekasi", duration: "1.5 jam", frequency: "Setiap 1 Jam", priceNote: "Express" },
      { city: "Cianjur", duration: "3.5 jam", frequency: "3 Keberangkatan / hari", priceNote: "Door-to-Door" },
    ],
  },
  {
    id: "sukabumi",
    name: "Keberangkatan Sukabumi",
    image: "/images/cities/sukabumi.jpg",
    tagline: "Travel eksekutif jemput alamat dari Sukabumi ke Bandung, Jakarta, & Bandara Soetta.",
    badge: "Jawa Barat",
    destinations: [
      { city: "Bandung", duration: "3.5 jam", frequency: "4 Keberangkatan / hari", priceNote: "Door-to-Door" },
      { city: "Jakarta", duration: "4 jam", frequency: "Setiap 2 Jam", priceNote: "Door-to-Door" },
      { city: "Bandara Soekarno Hatta", duration: "4.5 jam", frequency: "3 Keberangkatan / hari", priceNote: "Shuttle Direct" },
      { city: "Bogor", duration: "2 jam", frequency: "Setiap 2 Jam", priceNote: "Door-to-Door" },
      { city: "Cianjur", duration: "1.5 jam", frequency: "Setiap 1.5 Jam", priceNote: "Door-to-Door" },
    ],
  },
  {
    id: "bogor",
    name: "Keberangkatan Bogor",
    image: "/images/cities/bogor.jpg",
    tagline: "Perjalanan nyaman dari Kota Hujan ke Bandung, Jakarta, & Bandara Soekarno Hatta.",
    badge: "Kota Hujan",
    destinations: [
      { city: "Bandung", duration: "3 jam", frequency: "Setiap 2 Jam", priceNote: "Door-to-Door" },
      { city: "Jakarta", duration: "1.5 jam", frequency: "Setiap 1 Jam", priceNote: "Door-to-Door" },
      { city: "Bandara Soekarno Hatta", duration: "1.5 jam", frequency: "Setiap 1 Jam", priceNote: "Shuttle Direct" },
      { city: "Sukabumi", duration: "2 jam", frequency: "Setiap 2 Jam", priceNote: "Door-to-Door" },
    ],
  },
  {
    id: "bekasi",
    name: "Keberangkatan Bekasi",
    image: "/images/cities/bekasi.jpg",
    tagline: "Travel cepat dari Bekasi ke Bandung, Bandara Soetta, & rute favorit lainnya.",
    badge: "Jabodetabek",
    destinations: [
      { city: "Bandung", duration: "2.5 jam", frequency: "Setiap 1.5 Jam", priceNote: "Door-to-Door" },
      { city: "Jakarta", duration: "1 jam", frequency: "Setiap 30 Menit", priceNote: "Door-to-Door" },
      { city: "Bandara Soekarno Hatta", duration: "1.5 jam", frequency: "Setiap 1 Jam", priceNote: "Express" },
      { city: "Sukabumi", duration: "3 jam", frequency: "3 Keberangkatan / hari", priceNote: "Executive" },
    ],
  },
];

export default function PopularRoutes() {
  const [activeTab, setActiveTab] = useState<CityOrigin>(originCities[0]);
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);

  const activeCity = originCities.find((c) => c.id === hoveredTab) || activeTab;

  return (
    <section className="py-16 sm:py-24 bg-white overflow-hidden relative" id="rute-populer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-8 sm:mb-12 text-center lg:text-left">
          <span className="inline-flex items-center gap-2 bg-sagara-100 text-sagara-800 px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest border border-sagara-200 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            KATALOG RUTE PIPELINES
          </span>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-warm-950 tracking-tight">
            Rute Terpopuler Saraga Wisata
          </h2>
          <p className="text-warm-500 mt-2 text-xs sm:text-base max-w-2xl leading-relaxed">
            Pilih kota asal keberangkatan untuk melihat foto destinasi dan pilihan rute favorit dengan layanan Door-to-Door.
          </p>
        </div>

        {/* MOBILE & TABLET LAYOUT (< lg screen): Horizontal Tab Bar + Integrated Image-Description Card */}
        <div className="block lg:hidden">
          {/* Horizontal Scrollable Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-4 no-scrollbar -mx-4 px-4 snap-x">
            {originCities.map((city) => {
              const isActive = activeCity.id === city.id;
              return (
                <button
                  key={city.id}
                  onClick={() => {
                    setActiveTab(city);
                    setHoveredTab(null);
                  }}
                  className={`shrink-0 snap-start px-4 py-2.5 rounded-2xl text-xs font-extrabold transition-all duration-300 flex items-center gap-2 cursor-pointer border ${
                    isActive
                      ? "bg-sagara-700 text-white border-sagara-700 shadow-md shadow-sagara-900/20 scale-[1.02]"
                      : "bg-warm-50 text-warm-700 border-warm-200 hover:bg-warm-100"
                  }`}
                >
                  <MapPin className={`w-3.5 h-3.5 ${isActive ? "text-amber-300" : "text-sagara-600"}`} />
                  <span>{city.name.replace("Keberangkatan ", "")}</span>
                  <span
                    className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold ${
                      isActive ? "bg-amber-400 text-sagara-950" : "bg-warm-200 text-warm-600"
                    }`}
                  >
                    {city.destinations.length}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Integrated Image & Description Mobile Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCity.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="bg-white rounded-3xl overflow-hidden shadow-xl border border-warm-200"
            >
              {/* Photo Header with Badges & Overlay */}
              <div className="relative h-56 sm:h-72 w-full overflow-hidden bg-warm-900">
                <img
                  src={activeCity.image}
                  alt={activeCity.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-warm-950/95 via-warm-950/40 to-transparent" />
                
                {/* Badges on Top */}
                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                  <span className="bg-sagara-950/80 backdrop-blur-md text-amber-300 border border-amber-400/30 text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow">
                    {activeCity.badge}
                  </span>
                  <span className="bg-black/60 backdrop-blur-md text-white border border-white/20 text-[10px] font-bold px-2.5 py-1 rounded-full">
                    {activeCity.destinations.length} Rute Tersedia
                  </span>
                </div>

                {/* City Title Overlay at Bottom of Photo */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-400 block mb-0.5">
                    Kota Asal Keberangkatan
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-amber-400 shrink-0" />
                    {activeCity.name}
                  </h3>
                </div>
              </div>

              {/* Connected Description & Routes Area */}
              <div className="p-4 sm:p-6 bg-warm-50/60 space-y-4">
                <p className="text-xs sm:text-sm text-warm-700 leading-relaxed font-medium bg-white p-3.5 rounded-2xl border border-warm-200/80 shadow-xs">
                  {activeCity.tagline}
                </p>

                <div>
                  <span className="text-[11px] font-black uppercase tracking-widest text-warm-600 block mb-2.5 flex items-center gap-1.5">
                    <Navigation className="w-3.5 h-3.5 text-sagara-600" />
                    Pilih Rute Tujuan:
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activeCity.destinations.map((dest) => (
                      <Link
                        key={dest.city}
                        href={`/booking?origin=${encodeURIComponent(activeCity.name.replace("Keberangkatan ", ""))}&destination=${encodeURIComponent(dest.city)}`}
                        className="group bg-white hover:bg-sagara-700 text-warm-900 hover:text-white border border-warm-200 hover:border-sagara-700 p-3.5 rounded-2xl transition-all duration-200 flex items-center justify-between shadow-xs hover:shadow-md active:scale-[0.98] cursor-pointer"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-black text-xs sm:text-sm group-hover:text-white transition-colors">
                              Ke {dest.city}
                            </span>
                            <span className="text-[9px] font-extrabold px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 group-hover:bg-amber-400 group-hover:text-sagara-950 uppercase tracking-wider">
                              {dest.priceNote}
                            </span>
                          </div>
                          <div className="flex items-center gap-2.5 text-[10px] sm:text-[11px] text-warm-500 group-hover:text-amber-200 transition-colors">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3 text-sagara-500 group-hover:text-amber-300" />
                              {dest.duration}
                            </span>
                            <span>•</span>
                            <span>{dest.frequency}</span>
                          </div>
                        </div>

                        <div className="w-8 h-8 rounded-xl bg-warm-100 group-hover:bg-white/20 flex items-center justify-center text-warm-700 group-hover:text-white transition-colors shrink-0 ml-2">
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform text-amber-500 group-hover:text-amber-300" />
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* DESKTOP LAYOUT (lg screen and up): Side-by-Side Interactive View */}
        <div className="hidden lg:flex items-stretch gap-10">
          
          {/* Left Column: Vertical Tabs + Destinations on Active state */}
          <div className="w-6/12 flex flex-col gap-3 justify-center">
            {originCities.map((city) => {
              const isActive = activeCity.id === city.id;

              return (
                <div
                  key={city.id}
                  onMouseEnter={() => {
                    setHoveredTab(city.id);
                    setActiveTab(city);
                  }}
                  onMouseLeave={() => setHoveredTab(null)}
                  onClick={() => setActiveTab(city)}
                  className={`relative p-5 rounded-3xl cursor-pointer transition-all duration-300 border ${
                    isActive
                      ? "bg-warm-50 border-warm-300 shadow-md"
                      : "bg-transparent border-transparent hover:bg-warm-50/50"
                  }`}
                >
                  {/* Tab Title Header */}
                  <div className="flex items-center justify-between gap-3">
                    <h3
                      className={`text-xl font-extrabold tracking-tight transition-colors flex items-center gap-2 ${
                        isActive ? "text-warm-950" : "text-warm-700 hover:text-warm-900"
                      }`}
                    >
                      <MapPin className={`w-4 h-4 ${isActive ? "text-amber-500" : "text-warm-400"}`} />
                      {city.name}
                    </h3>
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shrink-0 transition-colors ${
                        isActive
                          ? "bg-amber-400 text-sagara-950 font-black"
                          : "bg-warm-100 text-warm-500"
                      }`}
                    >
                      {city.destinations.length} Rute
                    </span>
                  </div>

                  {/* Expanded Content on Active State (Tagline + Route Buttons) */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, height: 0, marginTop: 0 }}
                        animate={{ opacity: 1, height: "auto", marginTop: 12 }}
                        exit={{ opacity: 0, height: 0, marginTop: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden space-y-3"
                      >
                        <p className="text-xs text-warm-600 leading-relaxed font-medium">
                          {city.tagline}
                        </p>

                        {/* List of Destination Route Pills */}
                        <div className="pt-2 border-t border-warm-200/80">
                          <span className="text-[10px] font-black uppercase tracking-widest text-warm-500 block mb-2">
                            Pilih Rute Tujuan Dari {city.name.replace("Keberangkatan ", "")}:
                          </span>

                          <div className="flex flex-wrap gap-2">
                            {city.destinations.map((dest) => (
                              <Link
                                key={dest.city}
                                href={`/booking?origin=${encodeURIComponent(city.name.replace("Keberangkatan ", ""))}&destination=${encodeURIComponent(dest.city)}`}
                                className="group bg-white hover:bg-sagara-600 text-warm-800 hover:text-white border border-warm-200 hover:border-sagara-600 px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm active:scale-95 cursor-pointer"
                              >
                                <span>Ke {dest.city}</span>
                                <span className="text-[10px] text-warm-400 group-hover:text-amber-300 font-normal flex items-center gap-0.5">
                                  <Clock className="w-3 h-3" />
                                  {dest.duration}
                                </span>
                                <ArrowRight className="w-3 h-3 text-amber-500 group-hover:text-amber-300 group-hover:translate-x-0.5 transition-transform" />
                              </Link>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right Column: Crisp City Photo Display with Badge overlay */}
          <div className="w-6/12 flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCity.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="w-full h-[580px] rounded-[36px] overflow-hidden shadow-2xl border border-warm-200 relative bg-warm-100 group"
              >
                <img
                  src={activeCity.image}
                  alt={activeCity.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-warm-950/80 via-transparent to-black/20 pointer-events-none" />
                <div className="absolute top-6 left-6 right-6 flex items-center justify-between pointer-events-none">
                  <span className="bg-sagara-950/80 backdrop-blur-md text-amber-300 border border-amber-400/30 text-xs font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow">
                    {activeCity.badge}
                  </span>
                </div>
                <div className="absolute bottom-6 left-6 right-6 text-white pointer-events-none">
                  <h3 className="text-2xl font-black tracking-tight text-white flex items-center gap-2">
                    <MapPin className="w-6 h-6 text-amber-400" />
                    {activeCity.name}
                  </h3>
                  <p className="text-xs text-warm-200 mt-1 font-medium max-w-md">
                    {activeCity.tagline}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
