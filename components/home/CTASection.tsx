import TrueFocus from "@/components/ui/TrueFocus";

export default function CTASection() {
  return (
    <section className="py-24 bg-warm-50 relative overflow-hidden">
      {/* SVG Wave Divider (Transitions from dark warm-950 to light warm-50) */}
      <div className="absolute top-0 left-0 right-0 h-12 w-full overflow-hidden pointer-events-none z-10">
        <svg
          className="absolute top-0 w-full h-12 text-warm-950 fill-current"
          viewBox="0 0 1440 74"
          preserveAspectRatio="none"
        >
          <path d="M0,0 L1440,0 L1440,40 C1200,80 960,80 720,40 C480,0 240,0 0,40 Z" />
        </svg>
      </div>

      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] rounded-full bg-sagara-500/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-amber-500/10 blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="relative z-10 flex flex-col items-center justify-center space-y-6 text-center">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-black text-sagara-750 uppercase tracking-widest bg-sagara-50 px-4 py-1.5 rounded-full border border-sagara-200">
            ★ DOOR-TO-DOOR TRAVEL SERVICE
          </span>
          
          {/* Animated Title using TrueFocus (Enlarged) */}
          <div className="py-4">
            <TrueFocus 
              sentence="Saraga Wisata"
              manualMode={false}
              blurAmount={7}
              borderColor="#0284c7" // Sagara blue border
              glowColor="rgba(2, 132, 199, 0.3)" // Blue glow
              animationDuration={0.8}
              pauseBetweenAnimations={1.2}
            />
          </div>

          <h3 className="text-2xl sm:text-3xl font-black text-warm-900 tracking-tight leading-snug">
            Siap untuk Perjalanan Tanpa Ribet?
          </h3>

          <p className="text-warm-800 text-sm sm:text-base max-w-xl mx-auto leading-relaxed font-medium">
            Ribuan penumpang sudah mempercayakan perjalanan mereka bersama kami.
            Kini giliran Anda merasakan perjalanan travel door-to-door yang aman, nyaman, dan tepat waktu.
          </p>

          <div className="flex justify-center w-full pt-4">
            <a
              href="https://wa.me/6281399923755?text=Halo%20Saraga%20Wisata%2C%20saya%20ingin%20memesan%20tiket%20travel"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-emerald-600 hover:bg-emerald-700 text-white font-black py-4 px-10 rounded-2xl shadow-xl shadow-emerald-600/20 hover:shadow-emerald-600/40 transition-all active:scale-[0.98] text-xs uppercase tracking-wider"
            >
              <svg
                className="w-4.5 h-4.5 text-white fill-current"
                viewBox="0 0 24 24"
              >
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
              </svg>
              Pesan Tiket via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
