"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import WhatsAppTicketModal from "@/components/WhatsAppTicketModal";
import CalendarDatePicker from "@/components/ui/CalendarDatePicker";
import { TicketData } from "@/lib/whatsapp";

const cities = ["Jakarta", "Bandung", "Sukabumi", "Tangerang", "Bekasi", "Bogor", "Surabaya", "Cirebon", "Garut", "Tasikmalaya", "Lainnya (Ketik Custom)"];

const popularRoutes = [
  { origin: "Jakarta", destination: "Bandung" },
  { origin: "Bandung", destination: "Jakarta" },
  { origin: "Tangerang", destination: "Bandung" },
  { origin: "Jakarta", destination: "Cirebon" },
  { origin: "Bandung", destination: "Tasikmalaya" },
];

const departureSessions = [
  {
    id: "pagi",
    name: "Sesi Pagi",
    time: "06:00 - 12:00 WIB",
    icon: "🌅",
    badge: "Paling Populer",
    desc: "Penjemputan pagi hari, tiba di kota tujuan menjelang siang.",
  },
  {
    id: "siang",
    name: "Sesi Siang",
    time: "12:00 - 17:00 WIB",
    icon: "☀️",
    badge: "Fleksibel",
    desc: "Perjalanan siang santai cocok untuk acara sore atau urusan dinas.",
  },
  {
    id: "malam",
    name: "Sesi Malam",
    time: "18:00 - 23:00 WIB",
    icon: "🌙",
    badge: "Bebas Macet",
    desc: "Perjalanan malam yang tenang, lebih cepat sampai di tujuan.",
  },
  {
    id: "midnight",
    name: "Sesi Midnight",
    time: "23:00 - 05:00 WIB",
    icon: "🌌",
    badge: "Express",
    desc: "Tiba subuh hari di lokasi tujuan, siap untuk aktivitas pagi.",
  },
];

export default function LayananRegulerPage() {
  const router = useRouter();
  const [origin, setOrigin] = useState("Jakarta");
  const [customOrigin, setCustomOrigin] = useState("");
  const [destination, setDestination] = useState("Bandung");
  const [customDestination, setCustomDestination] = useState("");
  const [date, setDate] = useState("");
  const [passengers, setPassengers] = useState(1);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedSession, setSelectedSession] = useState("Sesi Pagi");

  const [isWAModalOpen, setIsWAModalOpen] = useState(false);
  const [ticketData, setTicketData] = useState<TicketData | null>(null);

  const today = new Date().toISOString().split("T")[0];

  const effectiveOrigin = origin === "Lainnya (Ketik Custom)" ? customOrigin : origin;
  const effectiveDestination = destination === "Lainnya (Ketik Custom)" ? customDestination : destination;

  const isFormValid =
    effectiveOrigin.trim() !== "" &&
    effectiveDestination.trim() !== "" &&
    date.trim() !== "";

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;
    setTicketData(prepareTicketData());
    setIsWAModalOpen(true);
  };

  const handleSwapCities = () => {
    const temp = origin;
    setOrigin(destination);
    setDestination(temp);
  };

  const prepareTicketData = (): TicketData => ({
    serviceType: "reguler",
    origin: effectiveOrigin,
    destination: effectiveDestination,
    date: date || today,
    passengers,
    operator: "Saraga Executive Class",
    vehicle: "Toyota Hiace Premio",
    depTime: `${selectedSession} / Fleksibel WA`,
    name: name || "Pelanggan Travel",
    phone: phone || "-",
  });

  const handleOpenWA = () => {
    if (!isFormValid) return;
    setTicketData(prepareTicketData());
    setIsWAModalOpen(true);
  };

  const handleSelectPopularRoute = (orig: string, dest: string) => {
    setOrigin(orig);
    setDestination(dest);
  };

  return (
    <div className="bg-warm-50 min-h-screen">
      {/* Option 2: Split Destination Panorama Hero & Horizontal Glass Search Bar */}
      <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-20 bg-gradient-to-b from-warm-950 via-sagara-950 to-warm-900 text-white overflow-hidden">
        {/* Background Panorama Collage */}
        <div className="absolute inset-0 z-0 overflow-hidden opacity-35 pointer-events-none">
          <div className="grid grid-cols-2 h-full w-full">
            <div
              className="h-full w-full bg-cover bg-center"
              style={{ backgroundImage: `url('/images/cities/jakarta.jpg')` }}
            />
            <div
              className="h-full w-full bg-cover bg-center"
              style={{ backgroundImage: `url('/images/cities/bandung.jpg')` }}
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-warm-950 via-sagara-950/90 to-warm-950" />
        </div>

        {/* Ambient Radial Mesh Overlay */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-sagara-500/20 blur-[150px]" />
          <div className="absolute bottom-0 right-10 w-[500px] h-[500px] rounded-full bg-amber-500/15 blur-[140px]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Header Title */}
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-10">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-amber-300 border border-white/20 text-xs font-extrabold uppercase tracking-widest">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              SHUTTLE TRAVEL REGULER DOOR-TO-DOOR HARIAN
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.15]">
              Perjalanan Antar Kota <br className="hidden sm:block" />
              <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 bg-clip-text text-transparent">
                Dijemput &amp; Diantar Depan Rumah
              </span>
            </h1>

            <p className="text-warm-200 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-medium">
              Jadwal harian terpola rapi dari Sesi Pagi, Siang, Malam, hingga Midnight. Bebas repot ke terminal, pengemudi kami siap menjemput presisi di alamat Anda.
            </p>

            {/* Quick Service Highlights */}
            <div className="pt-2 flex flex-wrap justify-center gap-2">
              <span className="bg-white/10 backdrop-blur-sm border border-white/15 px-3 py-1.5 rounded-full text-xs font-extrabold text-warm-100 flex items-center gap-1.5">
                <span className="text-amber-400">🏡</span> 100% Door-to-Door
              </span>
              <span className="bg-white/10 backdrop-blur-sm border border-white/15 px-3 py-1.5 rounded-full text-xs font-extrabold text-warm-100 flex items-center gap-1.5">
                <span className="text-amber-400">⚡</span> Pasti Berangkat 4 Sesi
              </span>
              <span className="bg-white/10 backdrop-blur-sm border border-white/15 px-3 py-1.5 rounded-full text-xs font-extrabold text-warm-100 flex items-center gap-1.5">
                <span className="text-amber-400">✨</span> Hiace Premio Executive
              </span>
            </div>
          </div>

          {/* Image Showcase Banner Frame (Wider & More Spacious) */}
          <div className="max-w-6xl mx-auto mb-10">
            <div className="relative rounded-[36px] overflow-hidden border border-amber-400/30 bg-gradient-to-b from-white/15 to-white/5 backdrop-blur-xl p-3 sm:p-4 shadow-2xl group">
              <div className="relative h-80 sm:h-[440px] md:h-[500px] lg:h-[540px] w-full rounded-[28px] overflow-hidden bg-warm-900">
                <img
                  src="/images/services/travel-reguler.png"
                  alt="Saraga Travel Reguler Door-to-Door Pickup"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-warm-950 via-transparent to-black/20" />
                
                {/* Top Overlay Badge */}
                <div className="absolute top-5 left-5 flex items-center gap-2">
                  <span className="bg-sagara-950/90 backdrop-blur-md text-amber-300 border border-amber-400/40 text-xs font-black uppercase tracking-wider px-4 py-2 rounded-full shadow-lg">
                    ★ SHUTTLE TRAVEL DOOR-TO-DOOR
                  </span>
                </div>

                {/* Floating Right Overlay Badge */}
                <div className="absolute top-5 right-5 hidden sm:flex items-center gap-2 bg-black/60 backdrop-blur-md border border-white/20 text-white text-xs font-extrabold px-4 py-2 rounded-full shadow-lg">
                  <span>⭐ 4.8/5 Rating Trip Success</span>
                </div>

                {/* Bottom Image Caption Overlay */}
                <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white">
                  <div>
                    <span className="text-[11px] text-amber-300 font-black uppercase tracking-widest block">
                      LAYANAN SHUTTLE ANTA KOTA:
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-0.5">
                      Penjemputan Presisi di Depan Rumah Anda
                    </h3>
                    <p className="text-xs sm:text-sm text-warm-200 font-medium mt-1">
                      Armada Toyota Hiace Premio Executive • Driver Ramah &amp; Berpengalaman
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Horizontal Glass Floating Search Bar (Airport Terminal Style Bar) */}
          <div className="max-w-5xl mx-auto">
            <div className="bg-white/15 backdrop-blur-2xl border border-amber-400/30 rounded-3xl p-5 sm:p-7 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-white/15 pb-3">
                <div className="flex items-center gap-2">
                  <span className="text-base">🚐</span>
                  <h3 className="text-sm font-extrabold text-white">
                    Form Cari &amp; Pesan Tiket Reguler
                  </h3>
                </div>
                <span className="text-[11px] text-amber-300 font-extrabold uppercase tracking-wider">
                  Direct Booking
                </span>
              </div>

              <form onSubmit={handleSearch} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
                  {/* Kota Asal */}
                  <div className="md:col-span-3">
                    <label className="block text-[10px] font-bold text-warm-300 uppercase tracking-wider mb-1">
                      📍 Kota Asal Penjemputan
                    </label>
                    <select
                      value={origin}
                      onChange={(e) => setOrigin(e.target.value)}
                      className="w-full bg-warm-900 border border-white/20 rounded-xl px-3 py-2.5 text-xs font-bold text-amber-300 focus:outline-none focus:border-amber-400 cursor-pointer shadow-sm"
                    >
                      {cities.map((c) => (
                        <option key={c} value={c} className="bg-warm-950 text-white">
                          {c}
                        </option>
                      ))}
                    </select>
                    {origin === "Lainnya (Ketik Custom)" && (
                      <input
                        type="text"
                        placeholder="Ketik Kota Asal Custom..."
                        value={customOrigin}
                        onChange={(e) => setCustomOrigin(e.target.value)}
                        className="w-full mt-2 px-3 py-2 bg-warm-900 border border-amber-400/50 rounded-xl text-xs font-bold text-amber-300 placeholder-warm-400 focus:outline-none focus:border-amber-400"
                        required
                      />
                    )}
                  </div>

                  {/* Swap Button */}
                  <div className="md:col-span-1 flex justify-center pb-0.5">
                    <button
                      type="button"
                      onClick={handleSwapCities}
                      title="Tukar Kota Asal & Tujuan"
                      className="w-9 h-9 rounded-xl bg-white/15 hover:bg-amber-400 hover:text-sagara-950 text-white border border-white/20 flex items-center justify-center font-bold text-sm transition-all cursor-pointer active:scale-90"
                    >
                      ⇄
                    </button>
                  </div>

                  {/* Kota Tujuan */}
                  <div className="md:col-span-3">
                    <label className="block text-[10px] font-bold text-warm-300 uppercase tracking-wider mb-1">
                      📌 Kota Tujuan Pengantaran
                    </label>
                    <select
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      className="w-full bg-warm-900 border border-white/20 rounded-xl px-3 py-2.5 text-xs font-bold text-amber-300 focus:outline-none focus:border-amber-400 cursor-pointer shadow-sm"
                    >
                      {cities.map((c) => (
                        <option key={c} value={c} className="bg-warm-950 text-white">
                          {c}
                        </option>
                      ))}
                    </select>
                    {destination === "Lainnya (Ketik Custom)" && (
                      <input
                        type="text"
                        placeholder="Ketik Kota Tujuan Custom..."
                        value={customDestination}
                        onChange={(e) => setCustomDestination(e.target.value)}
                        className="w-full mt-2 px-3 py-2 bg-warm-900 border border-amber-400/50 rounded-xl text-xs font-bold text-amber-300 placeholder-warm-400 focus:outline-none focus:border-amber-400"
                        required
                      />
                    )}
                  </div>

                  {/* Tanggal Pergi */}
                  <div className="md:col-span-3">
                    <label className="block text-[10px] font-bold text-warm-300 uppercase tracking-wider mb-1">
                      📅 Tanggal Pergi
                    </label>
                    <input
                      type="date"
                      value={date}
                      min={today}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full bg-white/15 border border-white/20 rounded-xl px-3 py-2 text-xs font-medium text-white focus:outline-none focus:border-amber-400 transition-all shadow-sm"
                      required
                    />
                  </div>

                  {/* Jumlah Seat */}
                  <div className="md:col-span-2">
                    <label className="block text-[10px] font-bold text-warm-300 uppercase tracking-wider mb-1">
                      👥 Seat
                    </label>
                    <select
                      value={passengers}
                      onChange={(e) => setPassengers(Number(e.target.value))}
                      className="w-full bg-warm-900 border border-white/20 rounded-xl px-3 py-2.5 text-xs font-bold text-amber-300 focus:outline-none focus:border-amber-400 cursor-pointer shadow-sm"
                    >
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n} value={n} className="bg-warm-950 text-white">
                          {n} Seat
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Optional Name & WA Row for Instant Booking */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-white/10">
                  <div>
                    <input
                      type="text"
                      placeholder="Nama Pemesan (Opsional)"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-white/10 border border-white/15 rounded-xl px-3 py-2 text-xs font-medium text-white placeholder-warm-400 focus:outline-none focus:border-amber-400"
                    />
                  </div>
                  <div>
                    <input
                      type="tel"
                      placeholder="No. WhatsApp (Opsional)"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-white/10 border border-white/15 rounded-xl px-3 py-2 text-xs font-medium text-white placeholder-warm-400 focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                {/* Submit Action Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={!isFormValid}
                    className={`w-full font-black text-xs sm:text-sm py-4 px-6 rounded-2xl shadow-xl transition-all flex items-center justify-center gap-2 ${
                      isFormValid
                        ? "bg-gradient-to-r from-emerald-500 via-amber-400 to-amber-500 hover:from-emerald-600 hover:to-amber-600 text-sagara-950 cursor-pointer active:scale-95 shadow-amber-500/20"
                        : "bg-white/20 text-white/50 cursor-not-allowed"
                    }`}
                  >
                    <span>💬</span>
                    <span>Cari &amp; Pesan Tiket via WhatsApp</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Popular Routes Pills Bar */}
      <section className="bg-white border-b border-warm-200 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-lg">🔥</span>
              <span className="text-xs font-black text-warm-900 uppercase tracking-widest">
                Rute Favorit Paling Sering Dipesan:
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {popularRoutes.map((r, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleSelectPopularRoute(r.origin, r.destination)}
                  className={`text-xs font-extrabold px-3.5 py-2 rounded-xl border transition-all cursor-pointer ${
                    origin === r.origin && destination === r.destination
                      ? "bg-sagara-600 text-white border-sagara-600 shadow-md shadow-sagara-600/20"
                      : "bg-warm-50 text-warm-700 border-warm-200 hover:bg-sagara-50 hover:border-sagara-300"
                  }`}
                >
                  {r.origin} ➔ {r.destination}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4 Daily Departure Sessions Cards */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-black text-sagara-600 uppercase tracking-widest block mb-1">
            JADWAL REGULER HARIAN
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-warm-900 tracking-tight">
            Pilih Sesi Keberangkatan Anda
          </h2>
          <p className="text-warm-500 text-xs sm:text-sm mt-2">
            Nikmati fleksibilitas jadwal 4 sesi harian dari pagi hingga malam hari sesuai kenyamanan Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {departureSessions.map((session) => (
            <div
              key={session.id}
              onClick={() => setSelectedSession(session.name)}
              className={`bg-white rounded-3xl p-6 border transition-all duration-300 cursor-pointer flex flex-col justify-between group ${
                selectedSession === session.name
                  ? "border-sagara-600 shadow-xl ring-2 ring-sagara-600/30 translate-y-[-4px]"
                  : "border-warm-200 hover:border-sagara-300 hover:shadow-lg"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-3xl group-hover:scale-110 transition-transform">
                    {session.icon}
                  </span>
                  <span className="text-[10px] bg-amber-100 text-amber-900 font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider">
                    {session.badge}
                  </span>
                </div>

                <h3 className="font-black text-warm-900 text-lg group-hover:text-sagara-700 transition-colors">
                  {session.name}
                </h3>
                <span className="text-xs font-extrabold text-sagara-600 block mt-0.5">
                  {session.time}
                </span>

                <p className="text-warm-500 text-xs mt-3 leading-relaxed">
                  {session.desc}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-warm-100 flex items-center justify-between text-xs font-bold">
                <span className={selectedSession === session.name ? "text-sagara-700 font-extrabold" : "text-warm-400"}>
                  {selectedSession === session.name ? "✓ Sesi Terpilih" : "Pilih Sesi Ini"}
                </span>
                <span className="text-amber-500 font-extrabold">➔</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Highlights Features Grid */}
      <section className="pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-warm-200 shadow-sm">
            <span className="text-3xl mb-2 block">🏡</span>
            <h3 className="font-extrabold text-warm-900 text-base">Jemput-Antar Sampai Alamat</h3>
            <p className="text-warm-500 text-xs mt-2 leading-relaxed">
              Pengemudi berpengalaman kami menjemput tepat di depan rumah Anda dan mengantar hingga depan titik lokasi tujuan.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-warm-200 shadow-sm">
            <span className="text-3xl mb-2 block">⏰</span>
            <h3 className="font-extrabold text-warm-900 text-base">Keberangkatan Tepat Waktu</h3>
            <p className="text-warm-500 text-xs mt-2 leading-relaxed">
              Jadwal harian terpola rapi dari sesi pagi hingga malam dengan jaminan pasti berangkat.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-warm-200 shadow-sm">
            <span className="text-3xl mb-2 block">✨</span>
            <h3 className="font-extrabold text-warm-900 text-base">Armada Hiace Premio</h3>
            <p className="text-warm-500 text-xs mt-2 leading-relaxed">
              Kendaraan executive lengkap dengan AC double blower, colokan USB, reclining seat, dan air minum gratis.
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
