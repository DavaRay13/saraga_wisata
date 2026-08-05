"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import WhatsAppTicketModal from "@/components/WhatsAppTicketModal";
import { TicketData } from "@/lib/whatsapp";

const cities = [
  "Jakarta",
  "Bandung",
  "Bekasi",
  "Bogor",
  "Sukabumi",
  "Cianjur",
  "Bandara Soekarno Hatta",
  "Tangerang",
  "Garut",
  "Solo",
  "Surabaya",
  "Semarang",
  "Cirebon",
  "Tasikmalaya",
  "Purwokerto",
  "Lainnya (Ketik Custom)",
];

export default function SearchBox() {
  const [origin, setOrigin] = useState("");
  const [customOrigin, setCustomOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [customDestination, setCustomDestination] = useState("");
  const [date, setDate] = useState("");
  const [passengers, setPassengers] = useState(1);
  const [isWAModalOpen, setIsWAModalOpen] = useState(false);
  const [ticketData, setTicketData] = useState<TicketData | null>(null);
  const router = useRouter();

  // Get today's date for min attribute
  const today = new Date().toISOString().split("T")[0];

  const effectiveOrigin = origin === "Lainnya (Ketik Custom)" ? customOrigin : origin;
  const effectiveDestination = destination === "Lainnya (Ketik Custom)" ? customDestination : destination;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!effectiveOrigin || !effectiveDestination || !date) {
      alert("Harap lengkapi Kota Asal, Kota Tujuan, dan Tanggal terlebih dahulu!");
      return;
    }
    setTicketData({
      serviceType: "reguler",
      origin: effectiveOrigin,
      destination: effectiveDestination,
      date,
      passengers,
      operator: "Saraga Executive Class",
      vehicle: "Toyota Hiace Premio",
    });
    setIsWAModalOpen(true);
  };

  const swapCities = () => {
    setOrigin(destination);
    setDestination(origin);
  };

  return (
    <>
      <section id="cari" className="relative z-20 -mt-28 pb-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-3xl shadow-2xl shadow-sagara-900/10 p-6 sm:p-8 border border-warm-200">
            {/* Tab header */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center gap-2 bg-sagara-50 text-sagara-700 font-semibold text-sm px-4 py-2 rounded-full">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
                  />
                </svg>
                Sekali Jalan
              </div>
              <div className="text-warm-400 text-sm font-medium px-4 py-2 rounded-full cursor-pointer hover:bg-warm-50 transition-colors">
                Pulang Pergi
              </div>
            </div>

            <form onSubmit={handleSearch}>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                {/* Origin */}
                <div className="md:col-span-3">
                  <label className="block text-xs font-semibold text-warm-500 uppercase tracking-wider mb-2">
                    Kota Asal
                  </label>
                  <div className="relative">
                    <svg
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-sagara-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <circle cx="12" cy="12" r="3" />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 2v4m0 12v4m10-10h-4M6 12H2m15.07-5.07l-2.83 2.83M9.76 14.24l-2.83 2.83m11.14 0l-2.83-2.83M9.76 9.76L6.93 6.93"
                      />
                    </svg>
                    <select
                      id="search-origin"
                      value={origin}
                      onChange={(e) => setOrigin(e.target.value)}
                      className="w-full pl-11 pr-4 py-3.5 bg-warm-50 border border-warm-200 rounded-xl text-sm font-medium text-warm-800 focus:outline-none focus:ring-2 focus:ring-sagara-400 focus:border-transparent transition-all appearance-none cursor-pointer"
                      required
                    >
                      <option value="">Pilih kota asal</option>
                      {cities.map((city) => (
                        <option key={city} value={city}>
                          {city}
                        </option>
                      ))}
                    </select>
                  </div>
                  {origin === "Lainnya (Ketik Custom)" && (
                    <input
                      type="text"
                      placeholder="Ketik Kota Asal Custom..."
                      value={customOrigin}
                      onChange={(e) => setCustomOrigin(e.target.value)}
                      className="w-full mt-2 px-3 py-2 bg-amber-50 border border-amber-300 rounded-xl text-xs font-bold text-warm-900 focus:outline-none focus:ring-2 focus:ring-sagara-400"
                      required
                    />
                  )}
                </div>

                {/* Swap button */}
                <div className="md:col-span-1 flex items-center justify-center">
                  <button
                    type="button"
                    onClick={swapCities}
                    className="w-10 h-10 rounded-full bg-sagara-50 border-2 border-sagara-100 flex items-center justify-center text-sagara-500 hover:bg-sagara-100 hover:border-sagara-200 transition-all active:scale-90 -my-2 md:my-0"
                    aria-label="Tukar kota"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
                      />
                    </svg>
                  </button>
                </div>

                {/* Destination */}
                <div className="md:col-span-3">
                  <label className="block text-xs font-semibold text-warm-500 uppercase tracking-wider mb-2">
                    Kota Tujuan
                  </label>
                  <div className="relative">
                    <svg
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-amber-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    <select
                      id="search-destination"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      className="w-full pl-11 pr-4 py-3.5 bg-warm-50 border border-warm-200 rounded-xl text-sm font-medium text-warm-800 focus:outline-none focus:ring-2 focus:ring-sagara-400 focus:border-transparent transition-all appearance-none cursor-pointer"
                      required
                    >
                      <option value="">Pilih kota tujuan</option>
                      {cities.map((city) => (
                        <option key={city} value={city}>
                          {city}
                        </option>
                      ))}
                    </select>
                  </div>
                  {destination === "Lainnya (Ketik Custom)" && (
                    <input
                      type="text"
                      placeholder="Ketik Kota Tujuan Custom..."
                      value={customDestination}
                      onChange={(e) => setCustomDestination(e.target.value)}
                      className="w-full mt-2 px-3 py-2 bg-amber-50 border border-amber-300 rounded-xl text-xs font-bold text-warm-900 focus:outline-none focus:ring-2 focus:ring-sagara-400"
                      required
                    />
                  )}
                </div>

                {/* Date */}
                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-warm-500 uppercase tracking-wider mb-2">
                    Tanggal
                  </label>
                  <div className="relative">
                    <svg
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-warm-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    <input
                      id="search-date"
                      type="date"
                      value={date}
                      min={today}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full pl-11 pr-4 py-3.5 bg-warm-50 border border-warm-200 rounded-xl text-sm font-medium text-warm-800 focus:outline-none focus:ring-2 focus:ring-sagara-400 focus:border-transparent transition-all cursor-pointer"
                      required
                    />
                  </div>
                </div>

                {/* Passengers */}
                <div className="md:col-span-1">
                  <label className="block text-xs font-semibold text-warm-500 uppercase tracking-wider mb-2">
                    Seat
                  </label>
                  <div className="relative">
                    <svg
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-warm-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                    <select
                      id="search-passengers"
                      value={passengers}
                      onChange={(e) => setPassengers(Number(e.target.value))}
                      className="w-full pl-11 pr-4 py-3.5 bg-warm-50 border border-warm-200 rounded-xl text-sm font-medium text-warm-800 focus:outline-none focus:ring-2 focus:ring-sagara-400 focus:border-transparent transition-all appearance-none cursor-pointer"
                    >
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Submit WhatsApp Button */}
                <div className="md:col-span-2 flex items-end">
                  <button
                    id="search-submit"
                    type="submit"
                    className="w-full bg-gradient-to-r from-emerald-500 via-emerald-600 to-sagara-600 hover:from-emerald-600 hover:to-sagara-700 text-white font-black py-3.5 px-4 rounded-xl shadow-lg shadow-emerald-600/20 transition-all active:scale-[0.98] text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>💬</span>
                    <span>Cari Tiket via WA</span>
                  </button>
                </div>
              </div>
            </form>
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
    </>
  );
}
