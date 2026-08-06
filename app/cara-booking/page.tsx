import Link from "next/link";
import { CheckCircle2, ArrowRight, MessageCircle } from "lucide-react";

const bookingSteps = [
  {
    step: "01",
    icon: "📋",
    title: "Pilih Layanan",
    desc: "Pilih layanan yang sesuai: Perjalanan Reguler, Carter Drop Privat, Carter Mobil + Driver, atau Paket Kilat Same-Day.",
  },
  {
    step: "02",
    icon: "✍️",
    title: "Lengkapi Form Reservasi",
    desc: "Isi data pemesan, titik jemput & antar, tanggal, jam keberangkatan, hingga pilihan armada pada halaman layanan.",
  },
  {
    step: "03",
    icon: "💬",
    title: "Kirim Tiket via WhatsApp",
    desc: "Sistem menyusun tiket secara otomatis lalu mengirimkannya langsung ke WhatsApp admin untuk diproses.",
  },
  {
    step: "04",
    icon: "💳",
    title: "Konfirmasi & Pembayaran",
    desc: "CS admin mengonfirmasi ketersediaan armada dan metode pembayaran melalui transfer bank atau e-wallet.",
  },
  {
    step: "05",
    icon: "🎉",
    title: "Tiket Final & Berangkat",
    desc: "Tiket terverifikasi dikirim kembali ke WhatsApp Anda, armada siap menjemput tepat di lokasi sesuai jadwal.",
  },
];

const ketentuanItems = [
  "Nama lengkap dan nomor WhatsApp aktif wajib diisi dengan data yang benar.",
  "Tiket hanya sah setelah dikonfirmasi dan disetujui oleh admin operator.",
  "Pembayaran dilakukan via transfer bank / e-wallet dan terverifikasi sebelum keberangkatan.",
  "Penjemputan dilakukan di lokasi sesuai isi form; toleransi menunggu maksimal 15 menit dari jadwal.",
  "Ajukan perubahan jadwal, rute, atau armada minimal H-1 via WhatsApp admin.",
  "Pembatalan wajib dikomunikasikan via WhatsApp dan mengikuti kebijakan yang berlaku.",
  "Barang bawaan menjadi tanggung jawab penumpang; kelebihan muatan ditentukan oleh armada.",
  "Pengiriman paket kilat wajib sesuai kategori berat dan jenis barang yang ditetapkan.",
  "Biaya tambahan tol, parkir, atau rute khusus di luar paket disepakati bersama admin.",
  "Penumpang dihimbau hadir tepat waktu agar perjalanan semua penumpang tetap aman dan nyaman.",
];

export default function CaraBookingPage() {
  return (
    <div className="bg-warm-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-sagara-800 via-sagara-700 to-sagara-950 text-white overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-sagara-600/20 blur-3xl" />
          <div className="absolute -bottom-48 -left-24 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-widest bg-white/10 px-4 py-1.5 rounded-full">
              📘 Panduan Pemesanan Saraga Wisata
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold mt-6 tracking-tight leading-[1.15]">
              Cara Booking &amp; Ketentuan
              <br className="hidden sm:block" />
              <span className="bg-gradient-to-r from-amber-300 to-amber-400 bg-clip-text text-transparent">
                Perjalanan Anda
              </span>
            </h1>
            <p className="text-sagara-200/80 text-sm sm:text-base max-w-xl mt-4 leading-relaxed font-medium">
              Berikut langkah mudah memesan tiket travel door-to-door — dari memilih layanan
              hingga tiket terkirim di layanan WhatsApp. Simak juga ketentuan agar perjalanan
              Anda aman dan nyaman.
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-6">
              <Link
                href="/layanan"
                className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-500 text-sagara-950 text-sm font-extrabold px-6 py-3 rounded-xl shadow-lg shadow-amber-500/20 transition-all active:scale-95"
              >
                Mulai Booking Sekarang
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="https://wa.me/6281399923755?text=Halo%20Saraga%20Wisata%2C%20saya%20ingin%20bertanya%20tentang%20cara%20booking"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/25 text-white text-sm font-extrabold px-6 py-3 rounded-xl transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                Tanya lewat WA Admin
              </a>
            </div>
          </div>

          {/* Quick Reference Card */}
          <div className="lg:col-span-5 hidden lg:block">
            <div className="bg-white/10 backdrop-blur-xl border border-white/15 rounded-3xl p-6 shadow-2xl">
              <span className="text-[10px] font-black uppercase tracking-widest text-amber-300">
                ALUR PENDEK
              </span>
              <div className="mt-4 space-y-3">
                {bookingSteps.map((s, i) => (
                  <div key={s.step} className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-amber-400 text-sagara-950 flex items-center justify-center text-sm font-black shrink-0">
                      {s.step}
                    </div>
                    <div>
                      <p className="text-sm font-extrabold text-white">{s.title}</p>
                      {i < bookingSteps.length - 1 && (
                        <span className="block w-px h-2 mx-auto bg-white/20 mt-1" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cara Booking Section */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-widest text-sagara-700">
            <span className="w-1.5 h-1.5 rounded-full bg-sagara-600 animate-pulse" />
            PANDUAN LANGKAH DEMI LANGKAH
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-warm-950 mt-3 tracking-tight">
            Cara Booking
          </h2>
          <p className="text-warm-500 text-sm mt-3 leading-relaxed font-medium">
            Ikuti 5 langkah sederhana berikut untuk memesan tiket perjalanan Saraga Wisata.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {bookingSteps.map((s, i) => (
            <div
              key={s.step}
              className="relative bg-white rounded-2xl border border-warm-200 shadow-sm p-6 h-full flex flex-col transition-all hover:shadow-lg hover:-translate-y-1"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="w-11 h-11 rounded-2xl bg-sagara-50 border border-sagara-200 text-sagara-700 flex items-center justify-center text-xl">
                  {s.icon}
                </span>
                <span className="text-3xl font-black text-warm-100">{s.step}</span>
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest text-sagara-600 mb-1">
                Langkah {i + 1}
              </span>
              <h3 className="font-extrabold text-warm-900 text-base leading-snug">{s.title}</h3>
              <p className="text-warm-500 text-xs mt-2 leading-relaxed font-medium">{s.desc}</p>

              {i < bookingSteps.length - 1 && (
                <ArrowRight className="hidden lg:block absolute top-1/2 -right-5 translate-y-1/2 z-10 w-5 h-5 text-sagara-300" />
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 bg-sagara-50 border border-sagara-200 rounded-2xl p-4 flex items-center gap-3">
          <span className="text-xl">💡</span>
          <p className="text-xs text-sagara-800 font-medium leading-relaxed">
            Butuh bantuan memilih jadwal atau layanan? Hubungi CS admin via WhatsApp di
            0813-9992-3755 untuk dibantu langsung.
          </p>
        </div>
      </section>

      {/* Ketentuan Section */}
      <section className="pb-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-warm-950 text-white rounded-3xl p-6 sm:p-10 border border-warm-800 shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-3">
            <div>
              <span className="text-[11px] font-black uppercase tracking-widest text-amber-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                SYARAT &amp; KETENTUAN
              </span>
              <h2 className="text-2xl sm:text-3xl font-black mt-2 tracking-tight">
                Ketentuan Pemesanan Tiket
              </h2>
            </div>
            <p className="text-warm-300 text-xs max-w-xs font-medium leading-relaxed">
              Mohon baca ketentuan berikut sebelum melakukan pemesanan tiket Saraga Wisata.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {ketentuanItems.map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-3 bg-white/5 border border-white/15 rounded-2xl p-4 transition-all hover:bg-white/10"
              >
                <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <p className="text-xs text-warm-200 font-medium leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="pb-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-amber-400 to-amber-600 text-sagara-950 rounded-3xl p-8 sm:p-12 text-center shadow-2xl shadow-amber-500/20">
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
            Siap Berangkat Bareng Saraga Wisata?
          </h2>
          <p className="text-sm font-semibold text-sagara-900/70 mt-2 max-w-lg mx-auto leading-relaxed">
            Pilih layanan favorit Anda dan nikmati perjalanan door-to-door yang nyaman,
            tepat waktu, dan harga transparan.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            <Link
              href="/layanan"
              className="inline-flex items-center gap-2 bg-sagara-950 hover:bg-sagara-900 text-white text-sm font-extrabold px-7 py-3.5 rounded-xl transition-all active:scale-95"
            >
              Lihat Semua Layanan
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="https://wa.me/6281399923755"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white hover:bg-warm-100 text-sagara-950 text-sm font-extrabold px-7 py-3.5 rounded-xl transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              Hubungi Admin
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}