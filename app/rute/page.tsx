"use client";

import React, { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import PopularRoutes from "@/components/home/PopularRoutes";

const CircularGallery = dynamic(() => import("@/components/ui/CircularGallery"), { ssr: false });

interface CityOrigin {
  id: string;
  name: string;
  image: string;
  badge: string;
  destinations: {
    city: string;
    duration: string;
    frequency: string;
    priceNote: string;
  }[];
}

const originCities: CityOrigin[] = [
  {
    id: "bandung",
    name: "Bandung",
    image: "/images/cities/bandung.jpg",
    badge: "Hub Utama",
    destinations: [
      { city: "Jakarta", duration: "3 jam", frequency: "Setiap 1 Jam", priceNote: "Paling Populer" },
      { city: "Bandara Soekarno Hatta", duration: "3.5 jam", frequency: "Setiap 2 Jam", priceNote: "Shuttle Bandara" },
      { city: "Sukabumi", duration: "3.5 jam", frequency: "4 Keberangkatan / hari", priceNote: "Door-to-Door" },
      { city: "Bogor", duration: "3 jam", frequency: "Setiap 2 Jam", priceNote: "Door-to-Door" },
      { city: "Bekasi", duration: "2.5 jam", frequency: "Setiap 1.5 Jam", priceNote: "Door-to-Door" },
      { city: "Cianjur", duration: "2 jam", frequency: "Setiap 2 Jam", priceNote: "Door-to-Door" },
      { city: "Tasikmalaya", duration: "3.5 jam", frequency: "4 Keberangkatan / hari", priceNote: "Executive" },
      { city: "Surabaya", duration: "10 jam", frequency: "2 Keberangkatan / hari", priceNote: "Executive" },
    ],
  },
  {
    id: "jakarta",
    name: "Jakarta",
    image: "/images/cities/jakarta.jpg",
    badge: "Ibukota",
    destinations: [
      { city: "Bandung", duration: "3 jam", frequency: "Setiap 1 Jam", priceNote: "Paling Populer" },
      { city: "Sukabumi", duration: "4 jam", frequency: "Setiap 2 Jam", priceNote: "Door-to-Door" },
      { city: "Bogor", duration: "1.5 jam", frequency: "Setiap 1 Jam", priceNote: "Door-to-Door" },
      { city: "Bekasi", duration: "1 jam", frequency: "Setiap 30 Menit", priceNote: "Door-to-Door" },
      { city: "Cianjur", duration: "3 jam", frequency: "4 Keberangkatan / hari", priceNote: "Door-to-Door" },
      { city: "Bandara Soekarno Hatta", duration: "45 menit", frequency: "Setiap 30 Menit", priceNote: "Express" },
      { city: "Garut", duration: "4.5 jam", frequency: "4 Keberangkatan / hari", priceNote: "Executive" },
      { city: "Semarang", duration: "6 jam", frequency: "3 Keberangkatan / hari", priceNote: "Executive" },
    ],
  },
  {
    id: "bandara-soetta",
    name: "Bandara Soekarno Hatta",
    image: "/images/cities/bandara-soetta.jpg",
    badge: "Bandara Express",
    destinations: [
      { city: "Bandung", duration: "3.5 jam", frequency: "Setiap 1 Jam", priceNote: "Shuttle Langsung" },
      { city: "Sukabumi", duration: "4.5 jam", frequency: "3 Keberangkatan / hari", priceNote: "Door-to-Door" },
      { city: "Bogor", duration: "1.5 jam", frequency: "Setiap 1 Jam", priceNote: "Express" },
      { city: "Bekasi", duration: "1.5 jam", frequency: "Setiap 1 Jam", priceNote: "Express" },
      { city: "Cianjur", duration: "3.5 jam", frequency: "3 Keberangkatan / hari", priceNote: "Door-to-Door" },
      { city: "Jakarta", duration: "45 menit", frequency: "Setiap 30 Menit", priceNote: "Shuttle City" },
    ],
  },
  {
    id: "sukabumi",
    name: "Sukabumi",
    image: "/images/cities/sukabumi.jpg",
    badge: "Jawa Barat",
    destinations: [
      { city: "Bandung", duration: "3.5 jam", frequency: "4 Keberangkatan / hari", priceNote: "Door-to-Door" },
      { city: "Jakarta", duration: "4 jam", frequency: "Setiap 2 Jam", priceNote: "Door-to-Door" },
      { city: "Bandara Soekarno Hatta", duration: "4.5 jam", frequency: "3 Keberangkatan / hari", priceNote: "Shuttle Direct" },
      { city: "Bogor", duration: "2 jam", frequency: "Setiap 2 Jam", priceNote: "Door-to-Door" },
      { city: "Bekasi", duration: "3.5 jam", frequency: "3 Keberangkatan / hari", priceNote: "Door-to-Door" },
      { city: "Cianjur", duration: "1.5 jam", frequency: "Setiap 1.5 Jam", priceNote: "Door-to-Door" },
    ],
  },
  {
    id: "bogor",
    name: "Bogor",
    image: "/images/cities/bogor.jpg",
    badge: "Kota Hujan",
    destinations: [
      { city: "Bandung", duration: "3 jam", frequency: "Setiap 2 Jam", priceNote: "Door-to-Door" },
      { city: "Jakarta", duration: "1.5 jam", frequency: "Setiap 1 Jam", priceNote: "Door-to-Door" },
      { city: "Bandara Soekarno Hatta", duration: "1.5 jam", frequency: "Setiap 1 Jam", priceNote: "Shuttle Direct" },
      { city: "Sukabumi", duration: "2 jam", frequency: "Setiap 2 Jam", priceNote: "Door-to-Door" },
      { city: "Bekasi", duration: "1.5 jam", frequency: "Setiap 1.5 Jam", priceNote: "Door-to-Door" },
      { city: "Cianjur", duration: "2 jam", frequency: "4 Keberangkatan / hari", priceNote: "Door-to-Door" },
    ],
  },
  {
    id: "bekasi",
    name: "Bekasi",
    image: "/images/cities/bekasi.jpg",
    badge: "Jabodetabek",
    destinations: [
      { city: "Bandung", duration: "2.5 jam", frequency: "Setiap 1.5 Jam", priceNote: "Door-to-Door" },
      { city: "Jakarta", duration: "1 jam", frequency: "Setiap 30 Menit", priceNote: "Door-to-Door" },
      { city: "Bandara Soekarno Hatta", duration: "1.5 jam", frequency: "Setiap 1 Jam", priceNote: "Express" },
      { city: "Sukabumi", duration: "3.5 jam", frequency: "3 Keberangkatan / hari", priceNote: "Door-to-Door" },
      { city: "Bogor", duration: "1.5 jam", frequency: "Setiap 1.5 Jam", priceNote: "Door-to-Door" },
      { city: "Garut", duration: "4 jam", frequency: "3 Keberangkatan / hari", priceNote: "Door-to-Door" },
    ],
  },
  {
    id: "cianjur",
    name: "Cianjur",
    image: "/images/cities/cianjur.jpg",
    badge: "Jawa Barat",
    destinations: [
      { city: "Bandung", duration: "2 jam", frequency: "Setiap 2 Jam", priceNote: "Door-to-Door" },
      { city: "Jakarta", duration: "3 jam", frequency: "4 Keberangkatan / hari", priceNote: "Door-to-Door" },
      { city: "Sukabumi", duration: "1.5 jam", frequency: "Setiap 1.5 Jam", priceNote: "Door-to-Door" },
      { city: "Bogor", duration: "2 jam", frequency: "4 Keberangkatan / hari", priceNote: "Door-to-Door" },
      { city: "Bandara Soekarno Hatta", duration: "3.5 jam", frequency: "3 Keberangkatan / hari", priceNote: "Shuttle Direct" },
    ],
  },
  {
    id: "garut",
    name: "Garut",
    image: "/images/cities/sukabumi.jpg",
    badge: "Jawa Barat",
    destinations: [
      { city: "Bandung", duration: "2.5 jam", frequency: "4 Keberangkatan / hari", priceNote: "Door-to-Door" },
      { city: "Jakarta", duration: "4.5 jam", frequency: "3 Keberangkatan / hari", priceNote: "Executive" },
      { city: "Bekasi", duration: "4 jam", frequency: "3 Keberangkatan / hari", priceNote: "Door-to-Door" },
      { city: "Sukabumi", duration: "3.5 jam", frequency: "2 Keberangkatan / hari", priceNote: "Door-to-Door" },
    ],
  },
];

export default function RutePage() {
  const [selectedOrigin, setSelectedOrigin] = useState<CityOrigin | null>(null);

  const galleryItems = originCities.map((city) => ({
    id: city.id,
    image: city.image,
    text: city.name,
  }));

  const handleGalleryItemClick = (item: { text: string }) => {
    const found = originCities.find((c) => c.name.toLowerCase() === item.text.toLowerCase());
    if (found) {
      setSelectedOrigin(found);
    }
  };

  return (
    <div className="bg-warm-950 min-h-screen text-white pt-24 pb-12 flex flex-col justify-between overflow-x-hidden w-full">
      {/* Header Info */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-4 sm:pt-6 z-10">
        <span className="inline-flex items-center gap-1.5 sm:gap-2 bg-white/10 px-3 sm:px-3.5 py-1.5 rounded-full text-amber-400 text-[10px] sm:text-xs font-bold uppercase tracking-wide sm:tracking-widest border border-white/15 max-w-full">
          <span>🛣️</span>
          <span className="hidden sm:inline">KATALOG RUTE AKTIF SARAGA WISATA</span>
          <span className="sm:hidden">KATALOG RUTE SARAGA</span>
        </span>
        <h1 className="text-xl sm:text-5xl font-black text-white tracking-tight mt-3 sm:mt-4 px-2 leading-tight">
          Pilih Kota Asal Keberangkatan
        </h1>
        <p className="text-warm-300 text-xs sm:text-base max-w-xl mx-auto mt-2 leading-relaxed font-medium px-4 sm:px-2">
          Geser atau ketuk gambar kota asal untuk melihat rute tujuan.
        </p>

        {/* Quick Origin Selector Pills (Horizontal Scrollable on Mobile) */}
        <div className="mt-4 sm:mt-6 flex items-center justify-start sm:justify-center gap-2 w-full max-w-4xl mx-auto overflow-x-auto no-scrollbar px-4 py-2">
          {originCities.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedOrigin(c)}
              className="shrink-0 bg-white/10 hover:bg-amber-400 hover:text-sagara-950 border border-white/20 text-white font-extrabold text-xs px-3.5 py-2 rounded-full transition-all active:scale-95 cursor-pointer flex items-center gap-1.5"
            >
              <span>📍</span>
              <span>{c.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 3D Circular WebGL Gallery (Responsive Mobile & Desktop) */}
      <div className="w-full max-w-full h-[460px] sm:h-[600px] relative my-2 sm:my-4 overflow-hidden">
        <CircularGallery
          items={galleryItems}
          bend={3}
          textColor="#ffffff"
          borderRadius={0.05}
          scrollSpeed={2}
          scrollEase={0.05}
          fontUrl="https://fonts.googleapis.com/css2?family=Orbitron:wght@700&display=swap"
          font="bold 28px Orbitron"
          onItemClick={handleGalleryItemClick}
        />
      </div>

      {/* Bottom Action Footer */}
      <div className="max-w-4xl mx-auto px-4 text-center z-10 w-full mb-12">
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-4 sm:p-6 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
          <div className="text-center sm:text-left">
            <h3 className="font-extrabold text-white text-xs sm:text-base">Ketuk Kota Asal di Galeri untuk Pilih Tujuan</h3>
            <p className="text-warm-300 text-[11px] sm:text-xs mt-0.5">Sistem door-to-door menjemput Anda langsung dari rumah.</p>
          </div>
          <Link
            href="/#cari"
            className="w-full sm:w-auto bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-sagara-950 font-black text-xs px-6 py-3.5 rounded-xl shadow-lg shadow-amber-500/20 active:scale-95 transition-all text-center whitespace-nowrap"
          >
            🔍 Cari Jadwal &amp; Pesan Tiket
          </Link>
        </div>
      </div>

      {/* Switch on Hover Tabs Section on /rute */}
      <div className="w-full bg-warm-50 text-warm-900 py-12 rounded-t-3xl">
        <PopularRoutes />
      </div>

      {/* Modal Interactive Destination Overlay (Mobile Bottom Sheet / Desktop Modal) */}
      {selectedOrigin && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="bg-white text-warm-900 rounded-t-3xl sm:rounded-3xl max-w-2xl w-full p-5 sm:p-8 shadow-2xl border border-warm-200 relative overflow-hidden max-h-[85vh] sm:max-h-[90vh] flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-warm-100 pb-3 sm:pb-4 mb-4 sm:mb-6">
              <div>
                <span className="text-[10px] sm:text-xs font-black uppercase tracking-widest text-sagara-600">
                  Langkah 2: Pilih Kota Tujuan
                </span>
                <h2 className="text-lg sm:text-2xl font-black text-warm-900 mt-0.5 flex flex-wrap items-center gap-1.5">
                  <span>📍 Keberangkatan dari</span>
                  <span className="text-sagara-700 bg-sagara-50 px-2.5 py-0.5 rounded-xl border border-sagara-100 text-base sm:text-2xl">
                    {selectedOrigin.name}
                  </span>
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrigin(null)}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-warm-100 hover:bg-warm-200 text-warm-700 font-bold flex items-center justify-center text-base sm:text-lg transition-colors cursor-pointer shrink-0"
              >
                ✕
              </button>
            </div>

            {/* Destination Cities Grid */}
            <div className="overflow-y-auto pr-1 space-y-2.5 sm:space-y-3 flex-1">
              {selectedOrigin.destinations.map((dest) => (
                <Link
                  key={dest.city}
                  href={`/booking?origin=${encodeURIComponent(selectedOrigin.name)}&destination=${encodeURIComponent(dest.city)}`}
                  className="group bg-warm-50 hover:bg-sagara-600 hover:text-white border border-warm-200 hover:border-sagara-600 rounded-2xl p-3.5 sm:p-4 transition-all duration-300 flex items-center justify-between gap-3 shadow-sm hover:shadow-lg cursor-pointer"
                >
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white border border-warm-200 group-hover:bg-white/20 group-hover:border-white/30 flex items-center justify-center text-base sm:text-lg shrink-0">
                      📌
                    </div>
                    <div>
                      <h4 className="font-extrabold text-xs sm:text-sm text-warm-900 group-hover:text-white transition-colors">
                        Ke {dest.city}
                      </h4>
                      <div className="flex items-center gap-2 sm:gap-3 text-[10px] sm:text-[11px] text-warm-500 group-hover:text-sagara-100 mt-0.5 font-medium">
                        <span>⏱️ {dest.duration}</span>
                        <span>•</span>
                        <span>📅 {dest.frequency}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                    <span className="text-[9px] sm:text-[10px] font-extrabold px-2 sm:px-2.5 py-1 rounded-md bg-amber-100 text-amber-900 group-hover:bg-amber-400 group-hover:text-sagara-950 uppercase tracking-wider">
                      {dest.priceNote}
                    </span>
                    <span className="font-bold text-xs sm:text-sm text-sagara-600 group-hover:text-white group-hover:translate-x-1 transition-transform">
                      ➔
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            {/* Modal Footer Note */}
            <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-warm-100 flex items-center justify-between text-[11px] sm:text-xs text-warm-500">
              <span>💡 Klik kota tujuan untuk langsung pesan.</span>
              <button
                type="button"
                onClick={() => setSelectedOrigin(null)}
                className="font-bold text-sagara-700 hover:underline"
              >
                Ganti Kota Asal
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
