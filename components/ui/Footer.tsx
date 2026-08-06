"use client";

import Link from "next/link";
import SaragaLogo from "@/components/SaragaLogo";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-warm-950 text-white overflow-hidden border-t border-warm-800">
      {/* Subtle Ambient Radial Glow */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] rounded-full bg-sagara-500/10 blur-[140px]" />
        <div className="absolute bottom-0 left-10 w-[400px] h-[400px] rounded-full bg-amber-500/10 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 mb-12">

          {/* Brand & Overview (4 Cols) */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block">
              <SaragaLogo isDarkBg={true} />
            </Link>

            <p className="text-warm-300 text-xs sm:text-sm leading-relaxed max-w-sm">
              Layanan profesional shuttle travel harian, carter privat drop 1-arah, sewa mobil + driver, dan pengiriman paket kilat sama-day door-to-door antar kota.
            </p>

            <div className="pt-2 flex flex-wrap gap-2">
              <span className="bg-white/10 border border-white/15 px-3 py-1 rounded-full text-[10px] font-extrabold text-amber-300">
                🏡 100% Door-to-Door
              </span>
              <span className="bg-white/10 border border-white/15 px-3 py-1 rounded-full text-[10px] font-extrabold text-amber-300">
                ⚡ Garansi Pasti Berangkat
              </span>
            </div>
          </div>

          {/* Layanan Utama (3 Cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-black text-amber-400 uppercase tracking-widest mb-4">
              Layanan Utama
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: "🚐 Travel Reguler Harian", href: "/layanan/reguler" },
                { label: "🚖 Carter Drop Privat 1-Arah", href: "/layanan/carter-drop" },
                { label: "🚘 Carter Mobil + Driver", href: "/layanan/carter-driver" },
                { label: "📦 Titip Paket Kilat Same-Day", href: "/layanan/paket-kilat" },
                { label: "🗺️ Rute & Destinasi Lengkap", href: "/rute" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-warm-300 text-xs sm:text-sm hover:text-amber-300 transition-colors font-medium flex items-center gap-1"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Rute Populer (2 Cols) */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-black text-amber-400 uppercase tracking-widest mb-4">
              Rute Favorit
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: "Jakarta — Bandung", href: "/layanan/reguler" },
                { label: "Bandung — Sukabumi", href: "/layanan/reguler" },
                { label: "Jakarta — Sukabumi", href: "/layanan/reguler" },
                { label: "Tangerang — Bandung", href: "/layanan/reguler" },
                { label: "Bandung — Cirebon", href: "/layanan/reguler" },
              ].map((route) => (
                <li key={route.label}>
                  <Link
                    href={route.href}
                    className="text-warm-300 text-xs hover:text-amber-300 transition-colors"
                  >
                    {route.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kontak Admin CS (3 Cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-black text-amber-400 uppercase tracking-widest mb-4">
              Pemesanan &amp; CS Admin
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://wa.me/6285126342343"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-600/90 hover:bg-emerald-500 text-white font-extrabold text-xs px-4 py-2.5 rounded-xl border border-emerald-400/40 inline-flex items-center gap-2 transition-all shadow-lg shadow-emerald-600/20"
                >
                  <span>💬</span>
                  <span>WhatsApp CS: +62 851-2634-2343</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 pt-1 text-xs text-warm-300">
                <span className="text-amber-400">✉️</span>
                <a href="mailto:saragawisata@gmail.com" className="hover:text-amber-300 transition-colors">saragawisata@gmail.com</a>
              </li>
              <li className="flex items-start gap-2.5 text-xs text-warm-300">
                <span className="text-amber-400">📍</span>
                <span>Kantor Layanan Agency &amp; Carter Door-to-Door Antar Kota</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright Divider */}
        <div className="border-t border-warm-800/80 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-warm-400 text-xs text-center sm:text-left">
            &copy; {currentYear} Saraga Wisata — Door to Door Travel. Semua hak dilindungi.
          </p>
          <div className="flex items-center gap-4 text-xs text-warm-400 font-medium">
            <Link href="/" className="hover:text-amber-300 transition-colors">
              Beranda
            </Link>
            <span>•</span>
            <Link href="/#tentang" className="hover:text-amber-300 transition-colors">
              Tentang Kami
            </Link>
            <span>•</span>
            <Link href="/cara-booking" className="hover:text-amber-300 transition-colors">
              Cara Booking
            </Link>
            <span>•</span>
            <Link href="/rute" className="hover:text-amber-300 transition-colors">
              Rute
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
