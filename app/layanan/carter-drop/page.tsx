"use client";

import React, { useState } from "react";
import WhatsAppTicketModal from "@/components/WhatsAppTicketModal";
import CalendarDatePicker from "@/components/ui/CalendarDatePicker";
import AccordionGallery, { AccordionGalleryItem } from "@/components/ui/AccordionGallery";
import { TicketData } from "@/lib/whatsapp";
import { Sparkles, CheckCircle2, Car } from "lucide-react";

const fleetOptions = [
  "Toyota Hiace Premio",
  "Toyota Hiace Commuter",
  "Isuzu Elf Long",
  "Toyota Innova",
  "Toyota Avanza",
  "Toyota Calya",
  "Suzuki XL7",
  "Mitsubishi Xpander",
];

const fleetGalleryItems: (AccordionGalleryItem & { id: string; badge: string; desc: string })[] = [
  {
    id: "Toyota Hiace Premio",
    image: "/images/fleet/hiace-premio.png",
    label: "Toyota Hiace Premio",
    alt: "Toyota Hiace Premio",
    badge: "Executive Class",
    desc: "Armada Eksekutif • Interior Mewah • AC Double Blower",
  },
  {
    id: "Toyota Hiace Commuter",
    image: "/images/fleet/hiace-commuter.png",
    label: "Toyota Hiace Commuter",
    alt: "Toyota Hiace Commuter",
    badge: "Standard Class",
    desc: "Armada Reguler • Nyaman & Lapang • Rombongan Medium",
  },
  {
    id: "Isuzu Elf Long",
    image: "/images/fleet/elf-long.png",
    label: "Isuzu Elf Long",
    alt: "Isuzu Elf Long",
    badge: "Big Group",
    desc: "Armada Besar • Bagasi Luas • Perjalanan Rombongan",
  },
  {
    id: "Toyota Innova",
    image: "/images/fleet/innova-reborn.png",
    label: "Toyota Innova",
    alt: "Toyota Innova",
    badge: "VVIP Private",
    desc: "Privat Eksekutif • Nyaman & Senyap • Keluarga & Bisnis",
  },
  {
    id: "Toyota Avanza",
    image: "/images/fleet/avanza.png",
    label: "Toyota Avanza",
    alt: "Toyota Avanza",
    badge: "Family MPV",
    desc: "Keluarga & Hemat • Bebas Ganjil Genap • Door-to-Door",
  },
  {
    id: "Toyota Calya",
    image: "/images/fleet/calya.png",
    label: "Toyota Calya",
    alt: "Toyota Calya",
    badge: "Economic MPV",
    desc: "Hemat & Praktis • Perjalanan Singkat & Luar Kota",
  },
  {
    id: "Suzuki XL7",
    image: "/images/fleet/xl7.png",
    label: "Suzuki XL7",
    alt: "Suzuki XL7",
    badge: "Crossover SUV",
    desc: "SUV Modern • Ground Clearance Tinggi • Tangguh & Nyaman",
  },
  {
    id: "Mitsubishi Xpander",
    image: "/images/fleet/xpander.png",
    label: "Mitsubishi Xpander",
    alt: "Mitsubishi Xpander",
    badge: "Modern MPV",
    desc: "Desain Dynamic Shield • Kabin Senyap • Suspensi Nyaman",
  },
];

export default function LayananCarterDropPage() {
  const [pickupAddr, setPickupAddr] = useState("");
  const [dropoffAddr, setDropoffAddr] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("08:00");
  const [vehicle, setVehicle] = useState("Toyota Hiace Premio");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const [isWAModalOpen, setIsWAModalOpen] = useState(false);
  const [isBarcodeModalOpen, setIsBarcodeModalOpen] = useState(false);
  const [ticketData, setTicketData] = useState<TicketData | null>(null);

  const today = new Date().toISOString().split("T")[0];

  const selectedFleetIndex = Math.max(
    0,
    fleetGalleryItems.findIndex((f) => f.id === vehicle)
  );
  const activeFleetInfo = fleetGalleryItems[selectedFleetIndex] || fleetGalleryItems[0];

  const isFormValid =
    name.trim() !== "" &&
    phone.trim() !== "" &&
    pickupAddr.trim() !== "" &&
    dropoffAddr.trim() !== "" &&
    date.trim() !== "";

  const prepareTicketData = (): TicketData => ({
    serviceType: "carter_drop",
    origin: pickupAddr || "Alamat Jemput",
    destination: dropoffAddr || "Alamat Antar",
    date: date || today,
    passengers: 1,
    operator: "Sagara Charter Private Class",
    vehicle,
    depTime: time,
    name,
    phone,
    pickupAddr,
    dropoffAddr,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;
    setTicketData(prepareTicketData());
    setIsWAModalOpen(true);
  };

  const handleOpenBarcode = () => {
    if (!isFormValid) return;
    setTicketData(prepareTicketData());
    setIsBarcodeModalOpen(true);
  };

  const handleSelectVehicle = (item: AccordionGalleryItem, idx: number) => {
    const foundId = (item as any).id || item.label || fleetOptions[idx];
    if (foundId) {
      setVehicle(foundId);
    }
  };

  return (
    <div className="bg-warm-50 min-h-screen">
      {/* Immersive Side-Form Hero Section */}
      <section className="relative pt-24 pb-16 sm:pt-32 sm:pb-24 bg-gradient-to-b from-warm-950 via-sagara-950 to-warm-950 text-white overflow-hidden">
        {/* Ambient Glow & Radial Mesh */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-1/3 w-[600px] h-[600px] rounded-full bg-amber-500/10 blur-[140px]" />
          <div className="absolute bottom-0 left-10 w-[450px] h-[450px] rounded-full bg-sagara-500/15 blur-[120px]" />
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.03]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            
            {/* LEFT COLUMN: Compact Side Form (Takes 5/12 columns on desktop) */}
            <div className="lg:col-span-5 xl:col-span-5 order-2 lg:order-1">
              <div className="bg-white/10 backdrop-blur-xl border border-amber-400/30 rounded-3xl p-5 sm:p-6 shadow-2xl space-y-4">
                <div className="flex items-center justify-between border-b border-white/15 pb-3">
                  <div>
                    <span className="text-[10px] font-black text-amber-300 uppercase tracking-widest flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      RESERVASI QUICK DROP
                    </span>
                    <h3 className="text-base font-extrabold text-white mt-0.5">
                      Pesan Carter Privat
                    </h3>
                  </div>
                  <span className="text-xs bg-amber-400/20 text-amber-300 border border-amber-400/40 px-2.5 py-1 rounded-full font-extrabold">
                    All-In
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
                      className="w-full bg-white/15 border border-white/20 rounded-xl px-3 py-2 text-xs font-medium text-white placeholder-warm-400 focus:outline-none focus:border-amber-400 transition-all"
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
                      className="w-full bg-white/15 border border-white/20 rounded-xl px-3 py-2 text-xs font-medium text-white placeholder-warm-400 focus:outline-none focus:border-amber-400 transition-all"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-bold text-warm-300 uppercase tracking-wider mb-1">
                        Alamat/Kota Jemput *
                      </label>
                      <input
                        type="text"
                        placeholder="Alamat Jemput"
                        value={pickupAddr}
                        onChange={(e) => setPickupAddr(e.target.value)}
                        className="w-full bg-white/15 border border-white/20 rounded-xl px-3 py-2 text-xs font-medium text-white placeholder-warm-400 focus:outline-none focus:border-amber-400 transition-all"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-warm-300 uppercase tracking-wider mb-1">
                        Alamat/Kota Antar *
                      </label>
                      <input
                        type="text"
                        placeholder="Alamat Tujuan"
                        value={dropoffAddr}
                        onChange={(e) => setDropoffAddr(e.target.value)}
                        className="w-full bg-white/15 border border-white/20 rounded-xl px-3 py-2 text-xs font-medium text-white placeholder-warm-400 focus:outline-none focus:border-amber-400 transition-all"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-bold text-warm-300 uppercase tracking-wider mb-1">
                        Tanggal Pergi *
                      </label>
                      <input
                        type="date"
                        value={date}
                        min={today}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full bg-white/15 border border-white/20 rounded-xl px-3 py-2 text-xs font-medium text-white focus:outline-none focus:border-amber-400 transition-all"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-warm-300 uppercase tracking-wider mb-1">
                        Jam Penjemputan
                      </label>
                      <input
                        type="time"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="w-full bg-white/15 border border-white/20 rounded-xl px-3 py-2 text-xs font-medium text-white focus:outline-none focus:border-amber-400 transition-all"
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
                      className="w-full bg-warm-900 border border-white/20 rounded-xl px-3 py-2 text-xs font-bold text-amber-300 focus:outline-none focus:border-amber-400 cursor-pointer"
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
                        ? "bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-sagara-950 cursor-pointer active:scale-95 shadow-amber-500/20"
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
                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full text-amber-300 border border-white/15 text-[11px] font-extrabold uppercase tracking-widest mb-3">
                  <span>🚖</span> LAYANAN EXCLUSIVE CARTER DROP PRIVAT
                </div>
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1]">
                  Perjalanan Privat <br className="hidden sm:block" />
                  <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 bg-clip-text text-transparent">
                    Eksklusif &amp; Bebas Oper
                  </span>
                </h1>
                <p className="text-warm-200 text-sm sm:text-base max-w-xl mt-3 leading-relaxed font-medium">
                  Nikmati keleluasaan armada pribadi untuk rombongan keluarga atau dinas Anda. Penjemputan presisi di depan pintu rumah &amp; waktu berangkat seratus persen sesuai permintaan Anda.
                </p>
              </div>

              {/* DOMINANT Showcase Image Banner */}
              <div className="relative rounded-[32px] overflow-hidden border border-amber-400/30 bg-gradient-to-b from-white/15 to-white/5 backdrop-blur-xl p-3 shadow-2xl group">
                <div className="relative h-72 sm:h-96 md:h-[420px] w-full rounded-[24px] overflow-hidden bg-warm-900">
                  <img
                    src={activeFleetInfo.image}
                    alt={activeFleetInfo.label}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-warm-950 via-transparent to-black/20" />
                  
                  {/* Top Overlay Badge */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="bg-sagara-950/90 backdrop-blur-md text-amber-300 border border-amber-400/40 text-[11px] font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow">
                      ★ {activeFleetInfo.badge}
                    </span>
                  </div>

                  {/* Floating Right Overlay Badge */}
                  <div className="absolute top-4 right-4 hidden sm:flex items-center gap-1.5 bg-black/60 backdrop-blur-md border border-white/20 text-white text-xs font-bold px-3 py-1.5 rounded-full">
                    <span>⭐ 4.9/5 Rating</span>
                  </div>

                  {/* Bottom Image Caption Overlay */}
                  <div className="absolute bottom-5 left-5 right-5 flex flex-col sm:flex-row sm:items-end justify-between gap-3 text-white">
                    <div>
                      <span className="text-[10px] text-amber-300 font-extrabold uppercase tracking-widest block">
                        ARMADA PILIHAN ANDA:
                      </span>
                      <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                        {activeFleetInfo.label}
                      </h3>
                      <p className="text-xs text-warm-200 font-medium mt-0.5">
                        {activeFleetInfo.desc}
                      </p>
                    </div>

                    <a
                      href="#pilih-mobil"
                      className="inline-flex items-center gap-1.5 bg-amber-400 hover:bg-amber-500 text-sagara-950 text-xs font-extrabold px-4 py-2.5 rounded-xl shadow transition-all shrink-0 cursor-pointer"
                    >
                      <span>🚗</span>
                      <span>Ganti Armada</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Main Reservation Section */}
      <section className="py-12 sm:py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8" id="pilih-mobil">
        
        {/* Accordion Gallery Car Selector Section */}
        <div className="bg-warm-950 text-white rounded-3xl p-6 sm:p-8 border border-warm-800 shadow-2xl mb-10 overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-3">
            <div>
              <span className="text-[11px] font-black uppercase tracking-widest text-amber-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                PILIHAN ARMADA CARTER EXCLUSIVE
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white mt-1 tracking-tight">
                Pilih Mobil Carter Drop Anda
              </h2>
            </div>
            <p className="text-warm-300 text-xs max-w-xs font-medium leading-relaxed">
              Ketuk atau geser foto armada di bawah ini untuk memilih tipe kendaraan reservasi Anda.
            </p>
          </div>

          {/* Interactive Accordion Gallery */}
          <div className="w-full my-4">
            <AccordionGallery
              items={fleetGalleryItems}
              defaultIndex={selectedFleetIndex}
              accentColor="#f5a623"
              overlayColor="#0d0d0c"
              textColor="#ffffff"
              height={420}
              gap={12}
              radius={20}
              expandRatio={0.55}
              trigger="click"
              onSelect={handleSelectVehicle}
            />
          </div>

          {/* Active Car Selection Confirmation Bar */}
          <div className="mt-6 p-4 sm:p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-amber-400/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-400 text-sagara-950 flex items-center justify-center font-black text-lg shrink-0 shadow">
                <Car className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-300 block">
                  Armada Terpilih:
                </span>
                <h4 className="font-extrabold text-sm sm:text-base text-white flex items-center gap-2">
                  <span>{activeFleetInfo.id}</span>
                  <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-amber-400 text-sagara-950 font-black uppercase">
                    {activeFleetInfo.badge}
                  </span>
                </h4>
                <p className="text-xs text-warm-300 mt-0.5 font-medium">
                  {activeFleetInfo.desc}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-300 bg-sagara-900/90 border border-amber-400/40 px-3.5 py-2 rounded-xl">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                Siap Diorder
              </span>
            </div>
          </div>
        </div>



        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-warm-200 shadow-sm">
            <span className="text-3xl mb-2 block">🔒</span>
            <h3 className="font-extrabold text-warm-900 text-base">Privat &amp; Eksklusif</h3>
            <p className="text-warm-500 text-xs mt-2 leading-relaxed">
              Layanan perjalanan privat yang menjamin kenyamanan penuh serta keleluasaan armada sepanjang rute tujuan Anda.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-warm-200 shadow-sm">
            <span className="text-3xl mb-2 block">🕒</span>
            <h3 className="font-extrabold text-warm-900 text-base">Bebas Atur Jam</h3>
            <p className="text-warm-500 text-xs mt-2 leading-relaxed">
              Anda menentukan sendiri jam penjemputan sesuai kebutuhan jadwal acara atau penerbangan Anda.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-warm-200 shadow-sm">
            <span className="text-3xl mb-2 block">💼</span>
            <h3 className="font-extrabold text-warm-900 text-base">Termasuk Driver &amp; BBM</h3>
            <p className="text-warm-500 text-xs mt-2 leading-relaxed">
              Tarif carter drop sudah termasuk armada prima, pengemudi profesional, dan BBM untuk rute Anda.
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
