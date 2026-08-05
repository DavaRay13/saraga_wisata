"use client";

import React, { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import WhatsAppTicketModal from "@/components/WhatsAppTicketModal";
import { TicketData, formatTicketToWhatsAppMessage, getWhatsAppShareUrl } from "@/lib/whatsapp";

function BookingWizard() {
  const searchParams = useSearchParams();
  const origin = searchParams.get("origin") || "Jakarta";
  const destination = searchParams.get("destination") || "Bandung";
  const date = searchParams.get("date") || "";
  const passengers = Number(searchParams.get("passengers")) || 1;
  const operator = searchParams.get("operator") || "Saraga Executive Class";
  const vehicle = searchParams.get("vehicle") || "Toyota Hiace Premio";
  const depTime = searchParams.get("depTime") || "07:30";

  const [step, setStep] = useState(1);

  // Form states
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [isWAModalOpen, setIsWAModalOpen] = useState(false);
  
  // Manual Address states
  const [pickupAddr, setPickupAddr] = useState("");
  const [pickupPatokan, setPickupPatokan] = useState("");
  const [dropoffAddr, setDropoffAddr] = useState("");
  const [dropoffPatokan, setDropoffPatokan] = useState("");

  const isStep1Valid = name.trim() !== "" && phone.trim() !== "";
  const isFormComplete = isStep1Valid && pickupAddr.trim() !== "" && dropoffAddr.trim() !== "";

  const currentTicketData: TicketData = {
    serviceType: "reguler",
    origin,
    destination,
    date,
    passengers,
    operator,
    vehicle,
    depTime,
    seats: [`${passengers} Seat`],
    name,
    phone,
    pickupAddr,
    pickupPatokan,
    dropoffAddr,
    dropoffPatokan,
  };

  const handleNextStep = () => {
    if (step === 1) {
      if (!isStep1Valid) {
        alert("Harap lengkapi Nama Lengkap dan Nomor WhatsApp Anda!");
        return;
      }
      setStep(2);
    }
  };

  const handlePrevStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormComplete) {
      alert("Harap lengkapi semua data kontak dan alamat penjemputan & pengantaran!");
      return;
    }

    const whatsappMessage = formatTicketToWhatsAppMessage(currentTicketData);
    const waLink = getWhatsAppShareUrl("6281399923755", whatsappMessage);
    
    // Redirect to WhatsApp
    window.open(waLink, "_blank");
  };

  return (
    <div className="bg-warm-50 min-h-screen pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Step Indicator Progress Bar */}
        <div className="mb-8 bg-white p-6 rounded-2xl border border-warm-200 shadow-sm">
          <div className="flex items-center justify-between">
            {[
              { id: 1, label: "Kontak Pemesan" },
              { id: 2, label: "Jemput & Antar" },
            ].map((s) => (
              <div key={s.id} className="flex items-center flex-1 last:flex-none">
                <div className="flex items-center gap-2">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                      step >= s.id
                        ? "bg-sagara-600 text-white shadow-sm"
                        : "bg-warm-100 text-warm-500"
                    }`}
                  >
                    {s.id}
                  </div>
                  <span
                    className={`text-xs font-bold transition-all ${
                      step >= s.id ? "text-warm-900" : "text-warm-450"
                    }`}
                  >
                    {s.label}
                  </span>
                </div>
                {s.id < 2 && (
                  <div
                    className={`h-0.5 flex-1 mx-4 transition-all ${
                      step > s.id ? "bg-sagara-500" : "bg-warm-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form Content */}
          <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-warm-200 shadow-xl shadow-sagara-950/5">
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-warm-900">Informasi Kontak Pemesan</h2>
                  <p className="text-xs text-warm-500 mt-1">
                    Silakan isi data kontak pemesan untuk kepentingan reservasi dan notifikasi tiket.
                  </p>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-warm-500 uppercase tracking-wider mb-2">
                      Nama Lengkap *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Dava Fauzan"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3.5 bg-warm-50 border border-warm-200 rounded-xl text-sm font-medium text-warm-800 focus:outline-none focus:ring-2 focus:ring-sagara-400 focus:border-transparent transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-warm-500 uppercase tracking-wider mb-2">
                      Nomor HP / WhatsApp (Aktif) *
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-warm-500">
                        +62
                      </span>
                      <input
                        type="tel"
                        required
                        placeholder="81234567890"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, ""))}
                        className="w-full pl-14 pr-4 py-3.5 bg-warm-50 border border-warm-200 rounded-xl text-sm font-medium text-warm-800 focus:outline-none focus:ring-2 focus:ring-sagara-400 focus:border-transparent transition-all"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-warm-900">Alamat Penjemputan &amp; Pengantaran</h2>
                  <p className="text-xs text-warm-500 mt-1">
                    Silakan ketik manual alamat penjemputan di {origin} dan alamat pengantaran di {destination}.
                  </p>
                </div>

                <div className="space-y-5">
                  {/* Penjemputan */}
                  <div className="bg-warm-50 p-5 rounded-2xl border border-warm-200 space-y-3">
                    <span className="text-xs font-black text-sagara-700 uppercase tracking-wider block">
                      📍 Lokasi Penjemputan (Kota: {origin})
                    </span>
                    <div>
                      <label className="block text-[11px] font-bold text-warm-500 uppercase tracking-wider mb-1">
                        Alamat Lengkap Penjemputan *
                      </label>
                      <textarea
                        rows={2}
                        required
                        placeholder={`Alamat rumah, jalan, RT/RW di ${origin}`}
                        value={pickupAddr}
                        onChange={(e) => setPickupAddr(e.target.value)}
                        className="w-full p-3 bg-white border border-warm-200 rounded-xl text-sm font-medium text-warm-800 focus:outline-none focus:ring-2 focus:ring-sagara-400"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-warm-500 uppercase tracking-wider mb-1">
                        Patokan Lokasi Penjemputan (Opsional)
                      </label>
                      <input
                        type="text"
                        placeholder="Contoh: Depan Masjid Agung / Samping Minimarket"
                        value={pickupPatokan}
                        onChange={(e) => setPickupPatokan(e.target.value)}
                        className="w-full p-3 bg-white border border-warm-200 rounded-xl text-sm font-medium text-warm-800 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Pengantaran */}
                  <div className="bg-warm-50 p-5 rounded-2xl border border-warm-200 space-y-3">
                    <span className="text-xs font-black text-amber-700 uppercase tracking-wider block">
                      📌 Lokasi Pengantaran (Kota: {destination})
                    </span>
                    <div>
                      <label className="block text-[11px] font-bold text-warm-500 uppercase tracking-wider mb-1">
                        Alamat Lengkap Pengantaran *
                      </label>
                      <textarea
                        rows={2}
                        required
                        placeholder={`Alamat rumah, kantor, jalan tujuan di ${destination}`}
                        value={dropoffAddr}
                        onChange={(e) => setDropoffAddr(e.target.value)}
                        className="w-full p-3 bg-white border border-warm-200 rounded-xl text-sm font-medium text-warm-800 focus:outline-none focus:ring-2 focus:ring-sagara-400"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-warm-500 uppercase tracking-wider mb-1">
                        Patokan Lokasi Pengantaran (Opsional)
                      </label>
                      <input
                        type="text"
                        placeholder="Contoh: Belakang Mall / Dekat Pos Satpam"
                        value={dropoffPatokan}
                        onChange={(e) => setDropoffPatokan(e.target.value)}
                        className="w-full p-3 bg-white border border-warm-200 rounded-xl text-sm font-medium text-warm-800 focus:outline-none"
                      />
                    </div>
                  </div>

                  {!isFormComplete && (
                    <div className="p-3 bg-amber-50 border border-amber-200 text-amber-900 rounded-xl text-xs font-semibold flex items-center gap-2">
                      <span>⚠️</span>
                      <span>Harap isi alamat penjemputan &amp; pengantaran untuk mengaktifkan opsi pemesanan via WA.</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Navigation buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap justify-between items-stretch sm:items-center gap-3 mt-10 pt-6 border-t border-warm-100">
              <button
                type="button"
                onClick={handlePrevStep}
                disabled={step === 1}
                className={`text-xs font-bold px-5 py-3 rounded-xl border border-warm-200 transition-all ${
                  step === 1
                    ? "opacity-50 cursor-not-allowed text-warm-400"
                    : "text-warm-700 bg-white hover:bg-warm-50"
                }`}
              >
                Kembali
              </button>

              {step < 2 ? (
                <button
                  type="button"
                  onClick={handleNextStep}
                  disabled={!isStep1Valid}
                  className={`font-extrabold text-xs px-6 py-3 rounded-xl shadow-md transition-all active:scale-[0.98] ${
                    isStep1Valid
                      ? "bg-sagara-600 hover:bg-sagara-700 text-white shadow-sagara-500/10"
                      : "bg-warm-200 text-warm-400 cursor-not-allowed"
                  }`}
                >
                  Lanjut Ke Lokasi Jemput/Antar
                </button>
              ) : (
                <div className="flex flex-col sm:flex-row flex-wrap gap-2 w-full sm:w-auto">
                  <button
                    type="button"
                    disabled={!isFormComplete}
                    onClick={() => setIsWAModalOpen(true)}
                    className={`w-full sm:w-auto font-bold text-xs px-4 py-3.5 rounded-xl transition-all ${
                      isFormComplete
                        ? "bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300 active:scale-[0.98]"
                        : "bg-warm-100 text-warm-400 border border-warm-200 cursor-not-allowed opacity-60"
                    }`}
                  >
                    🔍 Preview Tiket WhatsApp
                  </button>
                  <button
                    type="button"
                    disabled={!isFormComplete}
                    onClick={handleSubmitBooking}
                    className={`w-full sm:w-auto font-extrabold text-xs px-7 py-3.5 rounded-xl shadow-lg transition-all ${
                      isFormComplete
                        ? "bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-sagara-950 shadow-amber-500/20 active:scale-[0.98]"
                        : "bg-warm-200 text-warm-400 cursor-not-allowed opacity-60"
                    }`}
                  >
                    💬 Kirim &amp; Pesan Tiket via WhatsApp Admin
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right sidebar: Booking summary */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-warm-200 shadow-lg">
              <h3 className="font-bold text-warm-900 border-b border-warm-100 pb-3 text-sm">
                Detail Keberangkatan
              </h3>
              <div className="mt-4 space-y-3">
                <div className="flex justify-between text-xs">
                  <span className="text-warm-500 font-semibold">Operator</span>
                  <span className="font-bold text-sagara-800 text-right">{operator}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-warm-500 font-semibold">Armada</span>
                  <span className="font-medium text-warm-700 text-right">{vehicle}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-warm-500 font-semibold">Rute</span>
                  <span className="font-bold text-warm-800 text-right">
                    {origin} ➔ {destination}
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-warm-500 font-semibold">Jadwal</span>
                  <span className="font-bold text-warm-850 text-right">{depTime} WIB</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-warm-500 font-semibold">Jumlah Penumpang</span>
                  <span className="font-bold text-sagara-600 text-right">{passengers} Orang</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-warm-500 font-semibold">Tanggal</span>
                  <span className="font-medium text-warm-700 text-right">{date}</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-warm-200 shadow-lg">
              <h3 className="font-bold text-warm-900 border-b border-warm-100 pb-3 text-sm">
                Informasi Pembayaran
              </h3>
              <div className="mt-4 space-y-3">
                <p className="text-xs text-warm-500 leading-relaxed">
                  Semua transaksi pembayaran dan konfirmasi tiket Saraga Wisata dilakukan langsung oleh CS operator via WhatsApp.
                </p>
                <div className="border-t border-warm-100 pt-3 mt-4">
                  <span className="text-[10px] text-sagara-600 font-bold uppercase tracking-wider block">
                    Metode Pembayaran
                  </span>
                  <span className="text-xs font-bold text-warm-700 mt-1 block">
                    Transfer Bank &amp; Digital Wallet (E-Wallet)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <WhatsAppTicketModal
        isOpen={isWAModalOpen}
        onClose={() => setIsWAModalOpen(false)}
        data={currentTicketData}
      />
    </div>
  );
}

function BookingLoading() {
  return (
    <div className="min-h-screen bg-warm-50 flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-sagara-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-warm-500 font-medium">Memuat Halaman Pemesanan...</p>
      </div>
    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={<BookingLoading />}>
      <BookingWizard />
    </Suspense>
  );
}
