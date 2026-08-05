"use client";

import React, { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import WhatsAppTicketModal from "@/components/WhatsAppTicketModal";
import { TicketData } from "@/lib/whatsapp";

const mockSchedules = [
  {
    id: "SCH-001",
    operator: "Saraga Executive Class",
    vehicle: "Toyota Hiace Commuter",
    depTime: "Sesi Pagi",
    timeNote: "06:00 - 12:00 (Jam Fleksibel)",
    arrTime: "Estimasi 3 jam",
    duration: "Door-to-Door",
    remainingSeats: 8,
    facilities: ["AC", "USB Charger", "Reclining Seat", "Air Minum"],
    rating: "4.8",
  },
  {
    id: "SCH-002",
    operator: "Sagara Royal Class",
    vehicle: "Toyota Hiace Premio",
    depTime: "Sesi Siang",
    timeNote: "12:00 - 17:00 (Jam Fleksibel)",
    arrTime: "Estimasi 3 jam",
    duration: "Door-to-Door",
    remainingSeats: 4,
    facilities: ["AC", "USB Charger", "Premium Reclining Seat", "Wifi", "Snack"],
    rating: "4.9",
  },
  {
    id: "SCH-003",
    operator: "Saraga Executive Class",
    vehicle: "Toyota Hiace Commuter",
    depTime: "Sesi Malam",
    timeNote: "18:00 - 23:00 (Jam Fleksibel)",
    arrTime: "Estimasi 3 jam",
    duration: "Door-to-Door",
    remainingSeats: 11,
    facilities: ["AC", "USB Charger", "Reclining Seat", "Air Minum"],
    rating: "4.8",
  },
  {
    id: "SCH-004",
    operator: "Sagara Royal VIP Class",
    vehicle: "Toyota Hiace Premio",
    depTime: "Full Fleksibel",
    timeNote: "Sesuai Permintaan Penumpang",
    arrTime: "Estimasi 3 jam",
    duration: "Door-to-Door Custom",
    remainingSeats: 6,
    facilities: ["AC", "USB Charger", "Premium Reclining Seat", "Wifi", "Snack"],
    rating: "5.0",
  },
];

function SearchResults() {
  const searchParams = useSearchParams();
  const origin = searchParams.get("origin") || "Jakarta";
  const destination = searchParams.get("destination") || "Bandung";
  const date = searchParams.get("date") || "";
  const passengers = Number(searchParams.get("passengers")) || 1;

  const [isWAModalOpen, setIsWAModalOpen] = useState(false);
  const [selectedTicketData, setSelectedTicketData] = useState<TicketData | null>(null);

  // Format Date to read nicely in ID
  const formatDate = (dateStr: string) => {
    if (!dateStr) return "Pilih Tanggal";
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "short",
        year: "numeric",
      });
    } catch {
      return dateStr;
    }
  };

  const handlePrintWA = (schedule?: typeof mockSchedules[0]) => {
    setSelectedTicketData({
      origin,
      destination,
      date,
      passengers,
      scheduleId: schedule?.id,
      operator: schedule?.operator,
      vehicle: schedule?.vehicle,
      depTime: schedule?.depTime,
      arrTime: schedule?.arrTime,
    });
    setIsWAModalOpen(true);
  };

  return (
    <div className="bg-warm-50 min-h-screen pt-24 pb-16">
      {/* Search info bar */}
      <div className="bg-sagara-800 text-white py-4 shadow-md sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-sm">
          <div className="flex items-center gap-3">
            <span className="font-bold text-base text-amber-300">{origin}</span>
            <svg
              className="w-4 h-4 text-warm-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={3}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
            <span className="font-bold text-base text-amber-300">{destination}</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-sagara-100">
            <span>📅 {formatDate(date)}</span>
            <span className="hidden sm:inline">|</span>
            <span>👤 {passengers} Penumpang</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handlePrintWA()}
              className="text-xs bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1 shadow-sm cursor-pointer"
            >
              💬 Order Tiket WA
            </button>
            <Link
              href="/#cari"
              className="text-xs bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold px-3 py-1.5 rounded-lg transition-colors text-center"
            >
              Ubah
            </Link>
          </div>
        </div>
      </div>

      {/* Main content grid */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {/* Info banner about flexible departure time & WA ordering */}
        <div className="mb-6 bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-start gap-3 text-xs text-emerald-900 shadow-sm">
          <span className="text-base">ℹ️</span>
          <div>
            <h4 className="font-extrabold text-emerald-950">Jam Keberangkatan Fleksibel (Door-to-Door)</h4>
            <p className="mt-0.5 text-emerald-800 leading-relaxed">
              Semua penentuan jam penjemputan dan reservasi tiket dilakukan langsung melalui chat **WhatsApp**. Pilih sesi perjalanan yang Anda inginkan di bawah ini.
            </p>
          </div>
        </div>

        <div className="mb-6 flex justify-between items-center">
          <h2 className="text-lg font-bold text-warm-900">Pilihan Sesi &amp; Armada</h2>
          <span className="text-xs text-warm-500 font-semibold bg-white border border-warm-200 shadow-sm px-3 py-1 rounded-full">
            {mockSchedules.length} Sesi Tersedia
          </span>
        </div>

        <div className="space-y-4">
          {mockSchedules.map((schedule) => {
            return (
              <div
                key={schedule.id}
                className="bg-white rounded-2xl p-5 sm:p-6 border border-warm-200 hover:border-sagara-300 hover:shadow-lg transition-all duration-300 flex flex-col md:flex-row justify-between gap-6"
              >
                {/* Operator info and timeline */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-bold text-sagara-600 bg-sagara-50 px-2.5 py-1 rounded-md">
                      {schedule.operator}
                    </span>
                    <span className="text-xs text-warm-400 font-medium">
                      🚐 {schedule.vehicle}
                    </span>
                    <span className="text-xs font-bold text-amber-500 ml-auto md:ml-0">
                      ★ {schedule.rating}
                    </span>
                  </div>

                  <div className="flex items-center gap-6 mt-4">
                    {/* Departure time */}
                    <div className="text-center md:text-left">
                      <span className="block text-xl font-black text-warm-900 leading-none">
                        {schedule.depTime}
                      </span>
                      <span className="text-[11px] text-emerald-700 font-bold mt-1 block">
                        {schedule.timeNote}
                      </span>
                      <span className="text-[10px] text-warm-400 font-bold uppercase tracking-wider mt-0.5 block">
                        {origin}
                      </span>
                    </div>

                    {/* Timeline connection */}
                    <div className="flex-1 flex flex-col items-center gap-1.5 px-2">
                      <span className="text-[10px] font-bold text-warm-400">{schedule.duration}</span>
                      <div className="w-full flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-sagara-400" />
                        <div className="flex-1 h-0.5 bg-dashed bg-warm-200" />
                        <div className="w-2 h-2 rounded-full bg-amber-500" />
                      </div>
                      <span className="text-[10px] text-amber-600 font-semibold">Layanan Door-to-Door</span>
                    </div>

                    {/* Arrival time */}
                    <div className="text-center md:text-right">
                      <span className="block text-sm font-bold text-warm-700 leading-none">
                        {schedule.arrTime}
                      </span>
                      <span className="text-[10px] text-warm-400 font-bold uppercase tracking-wider mt-1.5 block">
                        {destination}
                      </span>
                    </div>
                  </div>

                  {/* Facilities list */}
                  <div className="flex flex-wrap gap-1.5 mt-5 border-t border-warm-100 pt-4">
                    {schedule.facilities.map((facility) => (
                      <span
                        key={facility}
                        className="text-[10px] bg-warm-100 text-warm-500 font-medium px-2 py-0.5 rounded-md"
                      >
                        {facility}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Pricing & select action */}
                <div className="md:w-52 border-t md:border-t-0 md:border-l border-warm-100 pt-4 md:pt-0 md:pl-6 flex flex-row md:flex-col justify-between md:justify-center items-center md:text-center gap-3">
                  <div>
                    <span className="text-[10px] text-warm-400 block font-semibold">Tarif Tiket</span>
                    <span className="text-xs font-bold text-sagara-700 leading-tight block bg-sagara-50 border border-sagara-100 rounded-lg px-2.5 py-1 mt-0.5">
                      Dihitung via WA
                    </span>
                  </div>

                  <div className="w-full sm:w-auto md:w-full space-y-2">
                    <span className="text-[10px] text-red-500 font-bold block md:text-center">
                      Sisa {schedule.remainingSeats} Kursi!
                    </span>
                    <Link
                      href={`/booking?origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(
                        destination
                      )}&date=${encodeURIComponent(date)}&passengers=${passengers}&scheduleId=${
                        schedule.id
                      }&operator=${encodeURIComponent(schedule.operator)}&vehicle=${encodeURIComponent(
                        schedule.vehicle
                      )}&depTime=${schedule.depTime}`}
                      className="block text-center w-full bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-sagara-950 font-extrabold text-xs px-4 py-2.5 rounded-xl shadow-md shadow-amber-500/20 active:scale-95 transition-all"
                    >
                      Pilih Sesi &amp; Pesan
                    </Link>
                    <button
                      type="button"
                      onClick={() => handlePrintWA(schedule)}
                      className="w-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 font-bold text-[11px] px-3 py-2 rounded-xl transition-all flex items-center justify-center gap-1 active:scale-95 cursor-pointer"
                    >
                      💬 Form Tiket WA
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {selectedTicketData && (
        <WhatsAppTicketModal
          isOpen={isWAModalOpen}
          onClose={() => setIsWAModalOpen(false)}
          data={selectedTicketData}
        />
      )}
    </div>
  );
}

function SearchLoading() {
  return (
    <div className="min-h-screen bg-warm-50 flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-sagara-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-warm-500 font-medium">Mencari Jadwal Terbaik...</p>
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<SearchLoading />}>
      <SearchResults />
    </Suspense>
  );
}

