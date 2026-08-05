"use client";

import React, { useState } from "react";
import WhatsAppTicketModal from "@/components/WhatsAppTicketModal";
import { TicketData } from "@/lib/whatsapp";

interface Vehicle {
  id: string;
  name: string;
  category: string;
  image: string;
  badge: string;
  features: string[];
  description: string;
}

const fleets: Vehicle[] = [
  {
    id: "hiace-premio",
    name: "Toyota Hiace Premio",
    category: "Executive Shuttle",
    image: "/images/fleet/hiace-premio.png",
    badge: "Kelas Utama",
    features: ["Kabin Mewah & Senyap", "AC Double Blower", "Reclining Executive Seat", "USB Port Charger"],
    description: "Armada flagship kelas eksekutif dengan kenyamanan maksimal untuk perjalanan antar kota.",
  },
  {
    id: "hiace-commuter",
    name: "Toyota Hiace Commuter",
    category: "Standard Shuttle",
    image: "/images/fleet/hiace-commuter.png",
    badge: "Terfavorit",
    features: ["Kabin Luas", "Full AC Cold", "Reclining Seat", "Bagasi Barang Stabilitas Tinggi"],
    description: "Pilihan utama shuttle travel reguler harian yang tangguh, aman, dan sangat nyaman.",
  },
  {
    id: "innova-reborn",
    name: "Toyota Innova Reborn",
    category: "Luxury MPV",
    image: "/images/fleet/innova-reborn.png",
    badge: "Privat Class",
    features: ["Suspensi Empuk", "Kabin Full AC", "Captain Seat Felt", "Audio Entertainment"],
    description: "Mobil MPV premium favorit untuk carter privat drop & sewa harian antar kota.",
  },
  {
    id: "xpander",
    name: "Mitsubishi Xpander",
    category: "Modern Family MPV",
    image: "/images/fleet/xpander.png",
    badge: "Modern Comfort",
    features: ["Kabin Senyap & Modern", "Full AC Cold", "Suspensi Nyaman", "Interior Clean"],
    description: "MPV bergaya modern dan sporty dengan tingkat kenyamanan berkendara yang tinggi.",
  },
  {
    id: "xl7",
    name: "Suzuki XL7",
    category: "Crossover SUV MPV",
    image: "/images/fleet/xl7.png",
    badge: "Tangguh & Safe",
    features: ["Ground Clearance Tinggi", "Full AC Double Blower", "Kursi Empuk", "Bagasi Luas"],
    description: "Kendaraan tangguh dan stabil untuk perjalanan antar kota dengan medan bervariasi.",
  },
  {
    id: "avanza",
    name: "Toyota Avanza",
    category: "Family MPV",
    image: "/images/fleet/avanza.png",
    badge: "Ekonomis",
    features: ["Full AC Double Blower", "Interior Clean & Fragrant", "Bagasi Fleksibel", "Perjalanan Halus"],
    description: "Kendaraan MPV keluarga terlaris yang efisien dan nyaman untuk carter privat.",
  },
  {
    id: "calya",
    name: "Toyota Calya",
    category: "Compact MPV",
    image: "/images/fleet/calya.png",
    badge: "Hemat",
    features: ["Full AC", "Hemat & Efisien", "Interior Bersih", "Bagasi Praktis"],
    description: "Pilihan fleksibel dan ekonomis untuk perjalanan jarak dekat maupun menengah.",
  },
  {
    id: "elf-long",
    name: "Isuzu Elf Long",
    category: "Microbus Rombongan",
    image: "/images/fleet/elf-long.png",
    badge: "Kapasitas Besar",
    features: ["Kabin Sangat Luas", "AC Ducting Tiap Baris", "Reclining Seat", "Bagasi Belakang Khusus"],
    description: "Solusi utama perjalanan rombongan besar, acara keluarga, dan wisata luar kota.",
  },
];

export default function FleetShowcase() {
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [isWAModalOpen, setIsWAModalOpen] = useState(false);
  const [ticketData, setTicketData] = useState<TicketData | null>(null);

  const today = new Date().toISOString().split("T")[0];

  const handleOrderVehicle = (vehicle: Vehicle) => {
    setSelectedVehicle(vehicle);
    setTicketData({
      serviceType: "carter_driver",
      origin: "Jakarta",
      destination: "Bandung",
      date: today,
      passengers: 1,
      operator: "Saraga Private Class",
      vehicle: vehicle.name,
    });
    setIsWAModalOpen(true);
  };

  return (
    <section id="armada" className="py-20 sm:py-28 bg-white border-y border-warm-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-black text-sagara-600 uppercase tracking-widest block mb-2">
            PILIHAN KENDARAAN PRIMA
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-warm-900 tracking-tight">
            Armada Pilihan Saraga Wisata
          </h2>
          <p className="text-warm-500 text-sm sm:text-base mt-3 leading-relaxed">
            Seluruh unit dirawat secara berkala, selalu dalam kondisi bersih, harum, dan siap mengantar perjalanan Anda dengan nyaman.
          </p>
        </div>

        {/* Fleet Grid Showcase */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {fleets.map((car) => (
            <div
              key={car.id}
              className="bg-warm-50/80 rounded-3xl border border-warm-200/90 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:border-sagara-400"
            >
              <div>
                {/* Vehicle Image Banner */}
                <div className="relative h-48 sm:h-52 w-full bg-gradient-to-b from-warm-200/40 to-warm-100/20 p-4 flex items-center justify-center overflow-hidden">
                  <img
                    src={car.image}
                    alt={car.name}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500 drop-shadow-md"
                  />
                  <span className="absolute top-3 right-3 bg-sagara-950 text-amber-300 border border-amber-400/30 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
                    {car.badge}
                  </span>
                </div>

                {/* Content Details */}
                <div className="p-5">
                  <span className="text-[10px] font-extrabold text-sagara-600 uppercase tracking-wider block">
                    {car.category}
                  </span>
                  <h3 className="text-lg font-black text-warm-900 mt-0.5 group-hover:text-sagara-700 transition-colors">
                    {car.name}
                  </h3>
                  <p className="text-warm-500 text-xs mt-2 leading-relaxed line-clamp-2">
                    {car.description}
                  </p>

                  {/* Feature Tags */}
                  <div className="mt-4 pt-3 border-t border-warm-200/60 flex flex-wrap gap-1.5">
                    {car.features.map((feat, idx) => (
                      <span
                        key={idx}
                        className="bg-white text-warm-700 border border-warm-200 text-[10px] font-bold px-2 py-0.5 rounded-md"
                      >
                        ✓ {feat}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-5 pt-0">
                <button
                  type="button"
                  onClick={() => handleOrderVehicle(car)}
                  className="w-full bg-sagara-600 hover:bg-sagara-500 text-white font-extrabold text-xs py-3 px-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
                >
                  <span>💬</span>
                  <span>Pesan Armada Ini via WA</span>
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {ticketData && (
        <WhatsAppTicketModal
          isOpen={isWAModalOpen}
          onClose={() => setIsWAModalOpen(false)}
          data={ticketData}
        />
      )}
    </section>
  );
}
