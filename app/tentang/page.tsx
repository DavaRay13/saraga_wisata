"use client";

import FlowingMenu from "@/components/FlowingMenu";
import AboutUsSection from "@/components/ui/about-us-section";

const valueItems = [
  {
    link: "#",
    text: "Kenyamanan",
    image: "/images/about/kenyamanan.jpg"
  },
  {
    link: "#",
    text: "Ketepatan",
    image: "/images/about/ketepatan.jpg"
  },
  {
    link: "#",
    text: "Transparansi",
    image: "/images/about/transparansi.jpg"
  },
  {
    link: "#",
    text: "Keamanan",
    image: "/images/about/keamanan.jpg"
  }
];

export default function TentangPage() {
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
            Mengenal Saraga Wisata
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold mt-6 tracking-tight">
            Tentang Saraga Wisata
          </h1>
          <p className="text-sagara-200/80 text-base sm:text-lg max-w-xl mx-auto mt-4 leading-relaxed">
            SARAGA WISATA hadir sebagai mitra perjalanan dari pintu ke pintu yang tidak hanya mengantar penumpang, tetapi juga menjaga kenyamanan raga dan ketenangan pikiran sepanjang jalan.
          </p>
        </div>
      </section>

      <AboutUsSection />

      <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Nilai Utama Kami */}
        <div className="border-t border-warm-200 pt-16 pb-10">
          <div className="text-center mb-12">
            <span className="text-sagara-600 text-xs font-bold uppercase tracking-widest block">Prinsip Pelayanan</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-warm-900 tracking-tight mt-2">Nilai-Nilai Utama Sagara</h2>
            <p className="text-warm-500 text-sm max-w-md mx-auto mt-2">Sorot nilai-nilai pelayanan kami untuk melihat sekilas komitmen kami.</p>
          </div>

          <div className="h-auto min-h-[360px] md:h-[600px] rounded-3xl overflow-hidden relative border border-warm-800">
            <FlowingMenu
              items={valueItems}
              speed={15}
              bgColor="#120F17"
              textColor="#ffffff"
              marqueeBgColor="#ffffff"
              marqueeTextColor="#120F17"
              borderColor="#ffffff"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
