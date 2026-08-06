"use client";

import React, { useState } from "react";
import WhatsAppTicketModal from "@/components/WhatsAppTicketModal";
import CalendarDatePicker from "@/components/ui/CalendarDatePicker";
import { TicketData } from "@/lib/whatsapp";

const packageTypes = [
  "📄 Dokumen Penting (Same-Day Express)",
  "📦 Paket Makanan / Kuliner (<5 kg)",
  "📦 Paket Elektronik & Barang (<10 kg)",
  "🚚 Paket Besar / Koli (>15 kg)",
  "✨ Lain-lain",
];

export default function LayananPaketKilatPage() {
  const [senderCity, setSenderCity] = useState("Jakarta");
  const [receiverCity, setReceiverCity] = useState("Bandung");
  const [date, setDate] = useState("");
  const [pkgType, setPkgType] = useState("📄 Dokumen Penting (Same-Day Express)");
  const [senderName, setSenderName] = useState("");
  const [phone, setPhone] = useState("");
  const [pickupAddr, setPickupAddr] = useState("");
  const [dropoffAddr, setDropoffAddr] = useState("");
  const [packageDesc, setPackageDesc] = useState("");

  const [isWAModalOpen, setIsWAModalOpen] = useState(false);
  const [ticketData, setTicketData] = useState<TicketData | null>(null);

  const today = new Date().toISOString().split("T")[0];

  const isFormValid =
    senderName.trim() !== "" &&
    phone.trim() !== "" &&
    senderCity.trim() !== "" &&
    receiverCity.trim() !== "" &&
    date.trim() !== "" &&
    packageDesc.trim() !== "";

  const prepareTicketData = (): TicketData => ({
    serviceType: "paket_kilat",
    origin: senderCity,
    destination: receiverCity,
    date: date || today,
    passengers: 1,
    operator: "Sagara Express Parcel",
    vehicle: "Travel Shuttle Same-Day",
    packageType: `${pkgType} (${packageDesc})`,
    name: senderName,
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

  return (
    <div className="bg-warm-50 min-h-screen">
      {/* Immersive Side-Form Hero Section */}
      <section className="relative pt-24 pb-16 sm:pt-32 sm:pb-24 bg-gradient-to-b from-warm-950 via-emerald-950 to-warm-950 text-white overflow-hidden">
        {/* Ambient Glow & Radial Mesh */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-1/3 w-[600px] h-[600px] rounded-full bg-emerald-500/15 blur-[140px]" />
          <div className="absolute bottom-0 left-10 w-[450px] h-[450px] rounded-full bg-sagara-500/15 blur-[120px]" />
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.03]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">

            {/* LEFT COLUMN: Compact Side Resi Form (5/12 columns) */}
            <div className="lg:col-span-5 xl:col-span-5 order-2 lg:order-1">
              <div className="bg-white/10 backdrop-blur-xl border border-emerald-400/30 rounded-3xl p-5 sm:p-6 shadow-2xl space-y-4">
                <div className="flex items-center justify-between border-b border-white/15 pb-3">
                  <div>
                    <span className="text-[10px] font-black text-emerald-300 uppercase tracking-widest flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      FORM RESI PAKET KILAT
                    </span>
                    <h3 className="text-base font-extrabold text-white mt-0.5">
                      Kirim Paket Express
                    </h3>
                  </div>
                  <span className="text-xs bg-emerald-500/30 text-emerald-300 border border-emerald-400/40 px-2.5 py-1 rounded-full font-extrabold">
                    Same-Day
                  </span>
                </div>

                <form onSubmit={handleSubmit} className="space-y-2.5">
                  <div>
                    <label className="block text-[10px] font-bold text-warm-300 uppercase tracking-wider mb-1">
                      Nama Pengirim *
                    </label>
                    <input
                      type="text"
                      placeholder="Nama Pengirim Paket"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      className="w-full bg-white/15 border border-white/20 rounded-xl px-3 py-2 text-xs font-medium text-white placeholder-warm-400 focus:outline-none focus:border-emerald-400 transition-all"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-warm-300 uppercase tracking-wider mb-1">
                      No. WhatsApp Pengirim *
                    </label>
                    <input
                      type="tel"
                      placeholder="0812xxxxxxx"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-white/15 border border-white/20 rounded-xl px-3 py-2 text-xs font-medium text-white placeholder-warm-400 focus:outline-none focus:border-emerald-400 transition-all"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-bold text-warm-300 uppercase tracking-wider mb-1">
                        Kota Asal *
                      </label>
                      <input
                        type="text"
                        placeholder="Contoh: Jakarta"
                        value={senderCity}
                        onChange={(e) => setSenderCity(e.target.value)}
                        className="w-full bg-white/15 border border-white/20 rounded-xl px-3 py-2 text-xs font-medium text-white placeholder-warm-400 focus:outline-none focus:border-emerald-400 transition-all"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-warm-300 uppercase tracking-wider mb-1">
                        Kota Tujuan *
                      </label>
                      <input
                        type="text"
                        placeholder="Contoh: Bandung"
                        value={receiverCity}
                        onChange={(e) => setReceiverCity(e.target.value)}
                        className="w-full bg-white/15 border border-white/20 rounded-xl px-3 py-2 text-xs font-medium text-white placeholder-warm-400 focus:outline-none focus:border-emerald-400 transition-all"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-bold text-warm-300 uppercase tracking-wider mb-1">
                        Alamat Jemput Paket
                      </label>
                      <input
                        type="text"
                        placeholder="Alamat Pengambilan"
                        value={pickupAddr}
                        onChange={(e) => setPickupAddr(e.target.value)}
                        className="w-full bg-white/15 border border-white/20 rounded-xl px-3 py-2 text-xs font-medium text-white placeholder-warm-400 focus:outline-none focus:border-emerald-400 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-warm-300 uppercase tracking-wider mb-1">
                        Alamat Antar Paket
                      </label>
                      <input
                        type="text"
                        placeholder="Alamat Penerima"
                        value={dropoffAddr}
                        onChange={(e) => setDropoffAddr(e.target.value)}
                        className="w-full bg-white/15 border border-white/20 rounded-xl px-3 py-2 text-xs font-medium text-white placeholder-warm-400 focus:outline-none focus:border-emerald-400 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-bold text-warm-300 uppercase tracking-wider mb-1">
                        Tanggal Pengiriman *
                      </label>
                      <input
                        type="date"
                        value={date}
                        min={today}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full bg-white/15 border border-white/20 rounded-xl px-3 py-2 text-xs font-medium text-white focus:outline-none focus:border-emerald-400 transition-all"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-warm-300 uppercase tracking-wider mb-1">
                        Kategori Paket
                      </label>
                      <select
                        value={pkgType}
                        onChange={(e) => setPkgType(e.target.value)}
                        className="w-full bg-warm-900 border border-white/20 rounded-xl px-3 py-2 text-xs font-bold text-emerald-300 focus:outline-none focus:border-emerald-400 cursor-pointer"
                      >
                        {packageTypes.map((pt) => (
                          <option key={pt} value={pt} className="bg-warm-950 text-white">
                            {pt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5 transition-all duration-300">
                    <label className="block text-[10px] font-bold text-amber-300 uppercase tracking-wider">
                      Deskripsi Detail Barang *
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Sebutkan isi paket secara detail (cth: Kemeja Batik, Ijazah Asli, Laptop ASUS, Sambal Goreng, dll.)"
                      value={packageDesc}
                      onChange={(e) => setPackageDesc(e.target.value)}
                      className="w-full bg-white/15 border border-amber-400/50 rounded-xl px-3 py-2 text-xs font-medium text-white placeholder-warm-400 focus:outline-none focus:border-amber-450 focus:ring-1 focus:ring-amber-400 transition-all"
                      required
                    />
                    <span className="text-[9.5px] text-amber-300 font-semibold leading-normal block">
                      ⚠️ Dilarang keras mengirim barang ilegal, narkoba, benda mudah meledak/terbakar, senjata, hewan, atau barang curian.
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={!isFormValid}
                    className={`w-full mt-2 font-extrabold text-xs py-3.5 px-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 ${isFormValid
                        ? "bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white cursor-pointer active:scale-95 shadow-emerald-600/20"
                        : "bg-white/20 text-white/50 cursor-not-allowed"
                      }`}
                  >
                    <span>💬</span>
                    <span>Kirim Resi via WA Admin</span>
                  </button>
                </form>
              </div>
            </div>

            {/* RIGHT COLUMN: DOMINANT Visual Cargo Showcase (Takes 7 columns on desktop) */}
            <div className="lg:col-span-7 xl:col-span-7 order-1 lg:order-2 space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full text-emerald-300 border border-white/15 text-[11px] font-extrabold uppercase tracking-widest mb-3">
                  <span>📦</span> LAYANAN UTAMA 04 • PAKET KILAT SAME-DAY
                </div>
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1]">
                  Titip Paket Kilat <br className="hidden sm:block" />
                  <span className="bg-gradient-to-r from-emerald-300 via-emerald-400 to-emerald-500 bg-clip-text text-transparent">
                    1 Hari Sampai (Same-Day)
                  </span>
                </h1>
                <p className="text-warm-200 text-sm sm:text-base max-w-xl mt-3 leading-relaxed font-medium">
                  Pengiriman dokumen penting, kuliner makanan, dan paket barang kilat antar kota dikirim langsung via armada travel harian. Tiba di kota tujuan pada hari yang sama.
                </p>
              </div>

              {/* DOMINANT Showcase Image Banner */}
              <div className="relative rounded-[32px] overflow-hidden border border-emerald-400/30 bg-gradient-to-b from-white/15 to-white/5 backdrop-blur-xl p-3 shadow-2xl group">
                <div className="relative h-72 sm:h-96 md:h-[420px] w-full rounded-[24px] overflow-hidden bg-warm-900">
                  <img
                    src="/images/services/paket-kilat.png"
                    alt="Sagara Express Same-Day Cargo Delivery"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-warm-950 via-transparent to-black/20" />

                  {/* Top Overlay Badge */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="bg-sagara-950/90 backdrop-blur-md text-emerald-300 border border-emerald-400/40 text-[11px] font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow">
                      ★ SARAGA EXPRESS PARCEL
                    </span>
                  </div>

                  {/* Floating Right Overlay Badge */}
                  <div className="absolute top-4 right-4 hidden sm:flex items-center gap-1.5 bg-black/60 backdrop-blur-md border border-white/20 text-white text-xs font-bold px-3 py-1.5 rounded-full">
                    <span>⚡ Hitungan Jam Sampai</span>
                  </div>

                  {/* Bottom Image Caption Overlay */}
                  <div className="absolute bottom-5 left-5 right-5 flex flex-col sm:flex-row sm:items-end justify-between gap-3 text-white">
                    <div>
                      <span className="text-[10px] text-emerald-300 font-extrabold uppercase tracking-widest block">
                        JAMINAN LAYANAN PAKET:
                      </span>
                      <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                        Same-Day Direct Travel Delivery
                      </h3>
                      <p className="text-xs text-warm-200 font-medium mt-0.5">
                        Bagasi Khusus Tertutup • Bebas Hujan &amp; Panas • Resi Digital WA
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Info Highlights */}
      <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-warm-200 shadow-sm">
            <span className="text-3xl mb-2 block">⚡</span>
            <h3 className="font-extrabold text-warm-900 text-base">Same-Day 1 Hari Sampai</h3>
            <p className="text-warm-500 text-xs mt-2 leading-relaxed">
              Dikirim langsung menggunakan jadwal perjalanan shuttle travel pada hari yang sama tanpa inap di gudang.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-warm-200 shadow-sm">
            <span className="text-3xl mb-2 block">🏷️</span>
            <h3 className="font-extrabold text-warm-900 text-base">Resi Digital WhatsApp</h3>
            <p className="text-warm-500 text-xs mt-2 leading-relaxed">
              Dilengkapi resi digital unik yang langsung terkirim ke WhatsApp untuk pelacakan barang secara presisi.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-warm-200 shadow-sm">
            <span className="text-3xl mb-2 block">📦</span>
            <h3 className="font-extrabold text-warm-900 text-base">Aman &amp; Terjaga</h3>
            <p className="text-warm-500 text-xs mt-2 leading-relaxed">
              Paket diletakkan di bagasi mobil yang tertutup aman dari panas dan hujan.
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
