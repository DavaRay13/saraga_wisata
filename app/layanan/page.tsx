"use client";

import Link from "next/link";

const mainServices = [
  {
    id: "reguler",
    title: "Perjalanan Reguler Door-to-Door",
    badge: "Paling Populer",
    badgeBg: "bg-sagara-100 text-sagara-800 border-sagara-200",
    icon: "🚐",
    accentColor: "from-sagara-600 to-sagara-800",
    description: "Shuttle travel jadwal reguler harian antar kota. Dijemput tepat di depan alamat Anda dan diantar langsung sampai tujuan.",
    href: "/layanan/reguler",
    cta: "Pesan Tiket Reguler",
  },
  {
    id: "carter-drop",
    title: "Carter Drop Privat 1-Arah",
    badge: "Privat & Eksklusif",
    badgeBg: "bg-amber-100 text-amber-900 border-amber-300",
    icon: "🚖",
    accentColor: "from-amber-400 to-amber-600",
    description: "Sewa mobil privat 1 jalan khusus perjalanan Anda. Bebas tentukan titik jemput dan jam keberangkatan.",
    href: "/layanan/carter-drop",
    cta: "Reservasi Carter Drop",
  },
  {
    id: "carter-driver",
    title: "Carter Mobil + Driver Harian",
    badge: "Harian & Wisata",
    badgeBg: "bg-rose-100 text-rose-800 border-rose-200",
    icon: "🚘",
    accentColor: "from-rose-500 to-rose-700",
    description: "Sewa armada executive harian + pengemudi berpengalaman untuk keperluan perjalanan wisata, dinas kantor, maupun acara keluarga.",
    href: "/layanan/carter-driver",
    cta: "Pesan Mobil + Driver",
  },
  {
    id: "paket-kilat",
    title: "Titip Paket Kilat Same-Day",
    badge: "Same-Day 1 Hari Sampai",
    badgeBg: "bg-emerald-100 text-emerald-800 border-emerald-200",
    icon: "📦",
    accentColor: "from-emerald-500 to-emerald-700",
    description: "Pengiriman barang, dokumen penting, dan makanan kilat antar kota via armada travel. Paket dijamin sampai pada hari yang sama.",
    href: "/layanan/paket-kilat",
    cta: "Kirim Paket Kilat",
  },
];

const vehicles = [
  {
    name: "Toyota Hiace Executive",
    seats: "14 Kursi",
    features: ["AC Double Blower", "Colokan USB (Tiap Kursi)", "Reclining Seat", "Air Minum Gratis", "Bagasi Luas"],
    description: "Armada premium dengan tingkat kenyamanan tertinggi, suspensi empuk, dan kabin lapang.",
    emoji: "🚐",
  },
  {
    name: "Isuzu Elf Royal Class",
    seats: "19 Kursi",
    features: ["AC Central", "Port Charger", "Reclining Seat", "Air Minum", "Audio & Karaoke"],
    description: "Sempurna untuk perjalanan rombongan dengan kapasitas lebih besar tanpa mengorbankan kenyamanan.",
    emoji: "🚌",
  },
];

export default function LayananPage() {
  return (
    <div className="bg-warm-50 min-h-screen">
      {/* Header Banner */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-sagara-800 via-sagara-700 to-sagara-950 text-white overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-sagara-600/20 blur-3xl" />
          <div className="absolute -bottom-48 -left-24 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-amber-400 text-xs font-bold uppercase tracking-widest bg-white/10 px-4 py-1.5 rounded-full">
            Layanan Utama Saraga Wisata
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold mt-6 tracking-tight">
            Pilih Layanan Perjalanan Anda
          </h1>
          <p className="text-sagara-200/80 text-base sm:text-lg max-w-xl mx-auto mt-4 leading-relaxed">
            Menyediakan 4 pilihan layanan transportasi door-to-door dan ekspedisi kilat sesuai kebutuhan perjalanan Anda.
          </p>
        </div>
      </section>

      {/* 4 Main Services Grid */}
      <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-sagara-600 text-xs font-bold uppercase tracking-widest block">Solusi Transportasi</span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-warm-900 tracking-tight mt-1">4 Layanan Unggulan Kami</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {mainServices.map((s) => (
            <div
              key={s.id}
              className="bg-white rounded-3xl p-8 border border-warm-200 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between relative overflow-hidden group"
            >
              <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${s.accentColor}`} />
              
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-warm-50 border border-warm-200 flex items-center justify-center text-3xl shadow-sm">
                    {s.icon}
                  </div>
                  <span className={`text-[10px] font-extrabold px-3 py-1 rounded-full border ${s.badgeBg} uppercase tracking-wider`}>
                    {s.badge}
                  </span>
                </div>

                <h3 className="text-xl font-black text-warm-900 group-hover:text-sagara-600 transition-colors">
                  {s.title}
                </h3>
                <p className="text-warm-500 text-sm leading-relaxed mt-2">
                  {s.description}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-warm-100">
                <Link
                  href={s.href}
                  className="bg-sagara-950 hover:bg-sagara-800 text-white font-extrabold text-xs px-5 py-3 rounded-xl inline-flex items-center gap-2 shadow-md transition-all active:scale-95"
                >
                  <span>{s.cta}</span>
                  <span>➔</span>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Fleet Details */}
        <div className="border-t border-warm-200 pt-16">
          <div className="text-center mb-12">
            <span className="text-sagara-600 text-xs font-bold uppercase tracking-widest block">Armada Perjalanan</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-warm-900 tracking-tight mt-2">Pilihan Kendaraan Sagara</h2>
            <p className="text-warm-500 text-sm max-w-md mx-auto mt-2">Semua kendaraan kami dirawat berkala untuk menjamin keselamatan dan kenyamanan perjalanan.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {vehicles.map((v) => (
              <div key={v.name} className="bg-white rounded-2xl p-8 border border-warm-200 hover:shadow-lg transition-all duration-300">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-2xl bg-sagara-50 flex items-center justify-center text-3xl">
                    {v.emoji}
                  </div>
                  <div>
                    <h3 className="font-bold text-warm-900 text-lg">{v.name}</h3>
                    <span className="text-xs bg-amber-100 text-amber-800 font-bold px-2.5 py-1 rounded-full mt-1 inline-block">
                      Kapasitas {v.seats}
                    </span>
                  </div>
                </div>
                <p className="text-warm-500 text-sm leading-relaxed mb-6">{v.description}</p>
                <div className="border-t border-warm-100 pt-4">
                  <h5 className="text-xs font-bold text-warm-700 uppercase tracking-wider mb-2">Fasilitas Kelas:</h5>
                  <div className="flex flex-wrap gap-2">
                    {v.features.map((f) => (
                      <span key={f} className="text-[11px] bg-warm-100 text-warm-600 font-medium px-2.5 py-1 rounded-md">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
