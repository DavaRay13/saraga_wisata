"use client";

import React, { useState } from "react";
import WhatsAppTicketModal from "@/components/WhatsAppTicketModal";
import CalendarDatePicker from "@/components/ui/CalendarDatePicker";
import { TicketData } from "@/lib/whatsapp";

const fleetGalleryMap: Record<string, { image: string; badge: string; desc: string }> = {
  "Toyota Hiace Premio": {
    image: "/images/fleet/hiace-premio.png",
    badge: "Flagship Luxury Minibus",
    desc: "Kabin Luas Executive • Suspensi Empuk • Nyaman Luar Kota",
  },
  "Toyota Hiace Commuter": {
    image: "/images/fleet/hiace-commuter.png",
    badge: "Popular Microbus",
    desc: "Armada Handal • AC Louver Dingin • Cocok Rombongan",
  },
  "Isuzu Elf Long": {
    image: "/images/fleet/elf-long.png",
    badge: "Max Capacity Minibus",
    desc: "Kapasitas Rombongan Besar • Bagasi Ekstra Luas",
  },
  "Toyota Innova": {
    image: "/images/fleet/innova-reborn.png",
    badge: "Premium Executive MPV",
    desc: "Kenyamanan Kelas Atas • Kabin Senyap • Ideal Dinas",
  },
  "Toyota Avanza": {
    image: "/images/fleet/avanza.png",
    badge: "Family MPV",
    desc: "Irit & Lincah • Perjalanan Keluarga & Dalam Kota",
  },
  "Toyota Calya": {
    image: "/images/fleet/calya.png",
    badge: "Economic MPV",
    desc: "Hemat & Praktis • Perjalanan Singkat & Luar Kota",
  },
  "Suzuki XL7": {
    image: "/images/fleet/xl7.png",
    badge: "Crossover SUV",
    desc: "SUV Modern • Ground Clearance Tinggi • Tangguh",
  },
  "Mitsubishi Xpander": {
    image: "/images/fleet/xpander.png",
    badge: "Modern MPV",
    desc: "Desain Dynamic Shield • Kabin Senyap • Suspensi Nyaman",
  },
};

const fleetOptions = Object.keys(fleetGalleryMap);

export default function LayananCarterDriverPage() {
  const [city, setCity] = useState("Bandung & Sekitarnya");
  const [durationDays, setDurationDays] = useState(1);
  const [startDate, setStartDate] = useState("");
  const [vehicle, setVehicle] = useState("Toyota Hiace Premio");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const [isWAModalOpen, setIsWAModalOpen] = useState(false);
  const [ticketData, setTicketData] = useState<TicketData | null>(null);

  const today = new Date().toISOString().split("T")[0];

  const isFormValid =
    name.trim() !== "" &&
    phone.trim() !== "" &&
    city.trim() !== "" &&
    startDate.trim() !== "";

  const activeFleet = fleetGalleryMap[vehicle] || fleetGalleryMap["Toyota Hiace Premio"];

  const prepareTicketData = (): TicketData => ({
    serviceType: "carter_driver",
    origin: city,
    destination: `Area Perjalanan ${durationDays} Hari`,
    date: startDate || today,
    passengers: 1,
    operator: "Sagara Charter & Tour",
    vehicle,
    durationDays,
    name,
    phone,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;
    setTicketData(prepareTicketData());
    setIsWAModalOpen(true);
  };

  return (
    <div className="bg-warm-50 min-h-screen">
      {/* Immersive Side-Form Hero Section */}
      <section className="relative pt-24 pb-16 sm:pt-32 sm:pb-24 bg-gradient-to-b from-warm-950 via-rose-950 to-warm-950 text-white overflow-hidden">
        {/* Ambient Glow & Radial Mesh */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-1/3 w-[600px] h-[600px] rounded-full bg-rose-500/10 blur-[140px]" />
          <div className="absolute bottom-0 left-10 w-[450px] h-[450px] rounded-full bg-sagara-500/15 blur-[120px]" />
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.03]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            
            {/* LEFT COLUMN: Compact Side Form (Takes 5/12 columns on desktop) */}
            <div className="lg:col-span-5 xl:col-span-5 order-2 lg:order-1">
              <div className="bg-white/10 backdrop-blur-xl border border-rose-400/30 rounded-3xl p-5 sm:p-6 shadow-2xl space-y-4">
                <div className="flex items-center justify-between border-b border-white/15 pb-3">
                  <div>
                    <span className="text-[10px] font-black text-rose-300 uppercase tracking-widest flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      RESERVASI MOBIL + DRIVER
                    </span>
                    <h3 className="text-base font-extrabold text-white mt-0.5">
                      Pesan Sewa Harian
                    </h3>
                  </div>
                  <span className="text-xs bg-rose-500/20 text-rose-300 border border-rose-400/40 px-2.5 py-1 rounded-full font-extrabold">
                    Driver Included
                  </span>
                </div>

                <form onSubmit={handleSubmit} className="space-y-2.5">
                  <div>
                    <label className="block text-[10px] font-bold text-warm-300 uppercase tracking-wider mb-1">
                      Nama Pemesan *
                    </label>
                    <input
                      type="text"
                      placeholder="Nama Lengkap Anda"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-white/15 border border-white/20 rounded-xl px-3 py-2 text-xs font-medium text-white placeholder-warm-400 focus:outline-none focus:border-rose-400 transition-all"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-warm-300 uppercase tracking-wider mb-1">
                      No. WhatsApp *
                    </label>
                    <input
                      type="tel"
                      placeholder="0812xxxxxxx"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-white/15 border border-white/20 rounded-xl px-3 py-2 text-xs font-medium text-white placeholder-warm-400 focus:outline-none focus:border-rose-400 transition-all"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-warm-300 uppercase tracking-wider mb-1">
                      Kota / Area Penjemputan *
                    </label>
                    <input
                      type="text"
                      placeholder="Contoh: Bandung, Jakarta, Sukabumi"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full bg-white/15 border border-white/20 rounded-xl px-3 py-2 text-xs font-medium text-white placeholder-warm-400 focus:outline-none focus:border-rose-400 transition-all"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-bold text-warm-300 uppercase tracking-wider mb-1">
                        Durasi Sewa Harian
                      </label>
                      <select
                        value={durationDays}
                        onChange={(e) => setDurationDays(Number(e.target.value))}
                        className="w-full bg-warm-900 border border-white/20 rounded-xl px-3 py-2 text-xs font-bold text-rose-300 focus:outline-none focus:border-rose-400 cursor-pointer"
                      >
                        {[1, 2, 3, 4, 5, 7, 10, 14].map((d) => (
                          <option key={d} value={d} className="bg-warm-950 text-white">
                            {d} Hari Sewa
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-warm-300 uppercase tracking-wider mb-1">
                        Tanggal Mulai *
                      </label>
                      <input
                        type="date"
                        value={startDate}
                        min={today}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="w-full bg-white/15 border border-white/20 rounded-xl px-3 py-2 text-xs font-medium text-white focus:outline-none focus:border-rose-400 transition-all"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-warm-300 uppercase tracking-wider mb-1">
                      Pilihan Armada *
                    </label>
                    <select
                      value={vehicle}
                      onChange={(e) => setVehicle(e.target.value)}
                      className="w-full bg-warm-900 border border-white/20 rounded-xl px-3 py-2 text-xs font-bold text-amber-300 focus:outline-none focus:border-rose-400 cursor-pointer"
                    >
                      {fleetOptions.map((f) => (
                        <option key={f} value={f} className="bg-warm-950 text-white">
                          {f}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={!isFormValid}
                    className={`w-full mt-2 font-extrabold text-xs py-3.5 px-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 ${
                      isFormValid
                        ? "bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white cursor-pointer active:scale-95 shadow-rose-600/20"
                        : "bg-white/20 text-white/50 cursor-not-allowed"
                    }`}
                  >
                    <span>💬</span>
                    <span>Kirim Tiket via WA Admin</span>
                  </button>
                </form>
              </div>
            </div>

            {/* RIGHT COLUMN: DOMINANT Visual Showcase (Takes 7 columns on desktop) */}
            <div className="lg:col-span-7 xl:col-span-7 order-1 lg:order-2 space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full text-rose-300 border border-white/15 text-[11px] font-extrabold uppercase tracking-widest mb-3">
                  <span>🚘</span> LAYANAN 03 • CARTER MOBIL + DRIVER
                </div>
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1]">
                  Sewa Mobil + Driver <br className="hidden sm:block" />
                  <span className="bg-gradient-to-r from-rose-300 via-rose-400 to-rose-500 bg-clip-text text-transparent">
                    Wisata &amp; Perjalanan Dinas
                  </span>
                </h1>
                <p className="text-warm-200 text-sm sm:text-base max-w-xl mt-3 leading-relaxed font-medium">
                  Sewa armada harian lengkap dengan pengemudi berpengalaman. Bebas tentukan rute objek wisata, kunjungan kerja kantor, maupun agenda keliling luar kota Anda.
                </p>
              </div>

              {/* DOMINANT Showcase Image Banner */}
              <div className="relative rounded-[32px] overflow-hidden border border-rose-400/30 bg-gradient-to-b from-white/15 to-white/5 backdrop-blur-xl p-3 shadow-2xl group">
                <div className="relative h-72 sm:h-96 md:h-[420px] w-full rounded-[24px] overflow-hidden bg-warm-900">
                  <img
                    src={activeFleet.image}
                    alt={vehicle}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-warm-950 via-transparent to-black/20" />
                  
                  {/* Top Overlay Badge */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="bg-sagara-950/90 backdrop-blur-md text-rose-300 border border-rose-400/40 text-[11px] font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow">
                      ★ {activeFleet.badge}
                    </span>
                  </div>

                  {/* Floating Right Overlay Badge */}
                  <div className="absolute top-4 right-4 hidden sm:flex items-center gap-1.5 bg-black/60 backdrop-blur-md border border-white/20 text-white text-xs font-bold px-3 py-1.5 rounded-full">
                    <span>👨‍✈️ Driver Professional</span>
                  </div>

                  {/* Bottom Image Caption Overlay */}
                  <div className="absolute bottom-5 left-5 right-5 flex flex-col sm:flex-row sm:items-end justify-between gap-3 text-white">
                    <div>
                      <span className="text-[10px] text-rose-300 font-extrabold uppercase tracking-widest block">
                        ARMADA CARTER TERPILIH:
                      </span>
                      <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                        {vehicle}
                      </h3>
                      <p className="text-xs text-warm-200 font-medium mt-0.5">
                        {activeFleet.desc}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Benefits Highlights Section */}
      <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-warm-200 shadow-sm">
            <span className="text-3xl mb-2 block">👨‍✈️</span>
            <h3 className="font-extrabold text-warm-900 text-base">Pengemudi Berpengalaman</h3>
            <p className="text-warm-500 text-xs mt-2 leading-relaxed">
              Pengemudi yang paham rute wisata &amp; luar kota, ramah, dan mengutamakan keselamatan penumpang.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-warm-200 shadow-sm">
            <span className="text-3xl mb-2 block">🗺️</span>
            <h3 className="font-extrabold text-warm-900 text-base">Rute Fleksibel Kustom</h3>
            <p className="text-warm-500 text-xs mt-2 leading-relaxed">
              Bebas menentukan objek wisata, restoran, atau destinasi dinas sesuai rencana acara Anda.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-warm-200 shadow-sm">
            <span className="text-3xl mb-2 block">🚌</span>
            <h3 className="font-extrabold text-warm-900 text-base">Kondisi Armada Prima</h3>
            <p className="text-warm-500 text-xs mt-2 leading-relaxed">
              Armada selalu bersih, diservis rutin, dingin, dan siap menempuh rute jarak jauh dengan nyaman.
            </p>
          </div>
        </div>
      </section>

      {ticketData && (
        <WhatsAppTicketModal
          isOpen={isWAModalOpen}
          onClose={() => setIsWAModalOpen(false)}
          data={ticketData}
        />
      )}
    </div>
  );
}
