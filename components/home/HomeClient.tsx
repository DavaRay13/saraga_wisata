"use client";

import dynamic from "next/dynamic";
import Hero from "@/components/home/Hero";

// Lazy-load all below-fold sections to improve mobile LCP
const ValueProposition = dynamic(() => import("@/components/home/ValueProposition"), { ssr: false });
const HowItWorks = dynamic(() => import("@/components/home/HowItWorks"), { ssr: false });
const PopularRoutes = dynamic(() => import("@/components/home/PopularRoutes"), { ssr: false });
const AboutUsSection = dynamic(() => import("@/components/ui/about-us-section"), { ssr: false });
const CTASection = dynamic(() => import("@/components/home/CTASection"), { ssr: false });
const FlowingMenu = dynamic(() => import("@/components/FlowingMenu"), { ssr: false });
const ScrollReveal = dynamic(() => import("@/components/ui/ScrollReveal"), { ssr: false });

const menuItems = [
  {
    link: "#cari",
    text: "Jakarta",
    image: "/images/cities/jakarta.jpg"
  },
  {
    link: "#cari",
    text: "Bandung",
    image: "/images/cities/bandung.jpg"
  },
  {
    link: "#cari",
    text: "Sukabumi",
    image: "/images/cities/sukabumi.jpg"
  },
  {
    link: "#cari",
    text: "Tangerang",
    image: "/images/cities/tangerang.jpg"
  }
];

export default function HomeClient() {
  return (
    <>
      {/* 1. Hero Section & Integrated Search Card */}
      <Hero />

      {/* 2. Nilai-Nilai Utama Saraga (Prinsip Pelayanan) langsung di bawah Hero */}
      <section className="py-20 sm:py-24 bg-gradient-to-b from-warm-50 via-warm-100/50 to-warm-50 overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-sagara-600 text-xs font-extrabold uppercase tracking-widest block mb-2">
            Prinsip Pelayanan
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-warm-900 tracking-tight mb-8">
            Nilai-Nilai Utama Saraga
          </h2>

          <div className="bg-white/80 backdrop-blur-md p-8 sm:p-12 rounded-3xl border border-warm-200 shadow-xl shadow-sagara-950/5">
            <ScrollReveal
              baseOpacity={0.1}
              enableBlur={true}
              baseRotation={3}
              blurStrength={8}
              scrubValue={1.2}
              rotationEnd="bottom 85%"
              wordAnimationEnd="bottom 75%"
              textClassName="text-sagara-950 text-center font-extrabold"
            >
              Kenyamanan mutlak ketepatan waktu keberangkatan transparansi tarif tanpa biaya tersembunyi dan keamanan utama di setiap perjalanan door-to-door Saraga Wisata
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 3. Section Tentang Saraga Wisata */}
      <div id="tentang" className="scroll-mt-20">
        <AboutUsSection />
      </div>

      {/* 4. Keunggulan Utama */}
      <ValueProposition />

      {/* 5. Scroll-Based Velocity Marquee */}
      <HowItWorks />

      {/* 6. Rute Terpopuler */}
      <PopularRoutes />
      
      {/* 7. Interactive Destination Marquee */}
      <section className="py-20 bg-warm-950 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 text-center">
          <span className="text-amber-400 text-sm font-bold uppercase tracking-widest animate-fade-in">
            Jelajahi Kota
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3 tracking-tight">
            Destinasi Terpopuler
          </h2>
          <p className="text-warm-300 mt-3 max-w-lg mx-auto text-base leading-relaxed">
            Sorot nama kota untuk melihat sekilas pesona destinasi perjalanan Anda.
          </p>
        </div>
        <div className="h-auto min-h-[320px] md:h-[360px] border-y border-warm-800">
          <FlowingMenu
            items={menuItems}
            bgColor="transparent"
            textColor="#ffdfb5"
            marqueeBgColor="#ffdfb5"
            marqueeTextColor="#3a2c26"
            borderColor="#2e2e2e"
            speed={12}
          />
        </div>
      </section>

      {/* 8. CTA Final */}
      <CTASection />
    </>
  );
}
