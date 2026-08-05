"use client";

import { VelocityScroll } from "@/components/ui/scroll-based-velocity";

export default function HowItWorks() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-warm-950 via-sagara-950 to-warm-950 overflow-hidden relative">
      {/* Top Gradient Divider Line */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-amber-400/50 to-transparent absolute top-0 left-0" />

      {/* Decorative Glow Orbs */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-sagara-500/15 rounded-full blur-[120px] pointer-events-none" />

      {/* Header Label */}
      <div className="text-center mb-8 relative z-10">
        <span className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 px-4 py-1.5 rounded-full text-amber-400 text-xs font-extrabold uppercase tracking-widest shadow-lg shadow-amber-500/10">
          ✨ SARAGA WISATA DOOR-TO-DOOR
        </span>
      </div>

      {/* Middle Divider with Center Ornament */}
      <div className="relative z-10 max-w-xl mx-auto mb-6 flex items-center justify-center gap-4 px-4">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-amber-400/30 to-amber-400/40" />
        <div className="w-2 h-2 rounded-full bg-amber-400 rotate-45 animate-pulse" />
        <div className="flex-1 h-px bg-gradient-to-l from-transparent via-amber-400/30 to-amber-400/40" />
      </div>

      {/* Velocity Scroll Section */}
      <div className="w-full relative z-10 space-y-2">
        <VelocityScroll
          text="SARAGA WISATA • TRAVEL ANTAR KOTA • "
          default_velocity={3}
          numRows={2}
          className="font-black text-center text-4xl sm:text-6xl md:text-8xl tracking-tight bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500 bg-clip-text text-transparent drop-shadow-[0_4px_20px_rgba(245,166,35,0.3)] select-none py-2"
        />
      </div>

      {/* Bottom Divider with Center Ornament */}
      <div className="relative z-10 max-w-xl mx-auto mt-6 flex items-center justify-center gap-4 px-4">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-amber-400/30 to-amber-400/40" />
        <div className="w-2 h-2 rounded-full bg-amber-400 rotate-45 animate-pulse" />
        <div className="flex-1 h-px bg-gradient-to-l from-transparent via-amber-400/30 to-amber-400/40" />
      </div>

      {/* Bottom Gradient Divider Line */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-amber-400/50 to-transparent absolute bottom-0 left-0" />
    </section>
  );
}
