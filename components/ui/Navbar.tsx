"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import SaragaLogo from "@/components/SaragaLogo";
import { usePathname } from "next/navigation";
import { InteractiveMenu, type InteractiveMenuItem } from "@/components/ui/modern-mobile-menu";
import { Home, Compass, Car, Package, Calendar } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Beranda", href: "/" },
    { label: "Rute", href: "/rute" },
    { label: "Perjalanan Reguler", href: "/layanan/reguler" },
    { label: "Carter Drop Privat", href: "/layanan/carter-drop" },
    { label: "Carter Mobil + Driver", href: "/layanan/carter-driver" },
    { label: "Titip Paket Kilat", href: "/layanan/paket-kilat" },
  ];

  const mobileMenuItems: InteractiveMenuItem[] = [
    { label: "Beranda", icon: Home, href: "/" },
    { label: "Rute", icon: Compass, href: "/rute" },
    { label: "Reguler", icon: Calendar, href: "/layanan/reguler" },
    { label: "Carter", icon: Car, href: "/layanan/carter-drop" },
    { label: "Paket", icon: Package, href: "/layanan/paket-kilat" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "glass shadow-lg shadow-sagara-900/5 py-2.5 sm:py-3"
            : "bg-transparent py-4 sm:py-5"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center group shrink-0">
            <SaragaLogo isDarkBg={!scrolled} />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`text-xs xl:text-sm font-semibold transition-colors hover:text-amber-500 relative py-1 whitespace-nowrap ${
                    isActive
                      ? scrolled
                        ? "text-sagara-600 font-bold"
                        : "text-amber-300 font-bold"
                      : scrolled
                        ? "text-warm-700"
                        : "text-white/90"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      className={`absolute bottom-0 left-0 right-0 h-0.5 rounded-full ${
                        scrolled ? "bg-sagara-600" : "bg-amber-300"
                      }`}
                    />
                  )}
                </Link>
              );
            })}
            <Link
              href="/#cari"
              className="bg-gradient-to-r from-amber-400 to-amber-500 text-sagara-900 text-xs xl:text-sm font-extrabold px-5 py-2.5 rounded-full shadow-lg shadow-amber-500/30 hover:shadow-amber-500/50 hover:from-amber-500 hover:to-amber-600 transition-all active:scale-95 whitespace-nowrap"
            >
              Pesan Tiket
            </Link>
          </div>

          {/* Medium Screen Nav (md to lg) */}
          <div className="hidden md:flex lg:hidden items-center gap-4">
            <Link
              href="/rute"
              className={`text-xs font-semibold ${scrolled ? "text-warm-700" : "text-white/90"}`}
            >
              Rute
            </Link>
            <button
              onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
              className="text-xs font-bold text-amber-400 bg-white/10 px-3 py-1.5 rounded-full border border-white/20"
            >
              Layanan ▾
            </button>
            <Link
              href="/#cari"
              className="bg-gradient-to-r from-amber-400 to-amber-500 text-sagara-900 text-xs font-extrabold px-4 py-2 rounded-full shadow-md"
            >
              Pesan Tiket
            </Link>
          </div>

          {/* Small Mobile Top Action Button */}
          <div className="md:hidden flex items-center gap-2">
            <Link
              href="/#cari"
              className="bg-gradient-to-r from-amber-400 to-amber-500 text-sagara-950 font-extrabold text-[11px] px-3.5 py-1.5 rounded-full shadow-md active:scale-95 transition-all"
            >
              Pesan Tiket
            </Link>
          </div>
        </nav>

        {/* Medium Screen Dropdown Menu */}
        {isMobileServicesOpen && (
          <div className="hidden md:block lg:hidden absolute top-full left-0 right-0 bg-warm-950/95 border-b border-warm-800 p-4 shadow-xl backdrop-blur-xl">
            <div className="max-w-md mx-auto grid grid-cols-2 gap-2">
              <Link
                href="/layanan/reguler"
                onClick={() => setIsMobileServicesOpen(false)}
                className="p-3 bg-white/5 hover:bg-white/10 rounded-xl text-white text-xs font-bold border border-white/10 flex items-center gap-2"
              >
                <span>🚐</span> Perjalanan Reguler
              </Link>
              <Link
                href="/layanan/carter-drop"
                onClick={() => setIsMobileServicesOpen(false)}
                className="p-3 bg-white/5 hover:bg-white/10 rounded-xl text-white text-xs font-bold border border-white/10 flex items-center gap-2"
              >
                <span>🚖</span> Carter Drop Privat
              </Link>
              <Link
                href="/layanan/carter-driver"
                onClick={() => setIsMobileServicesOpen(false)}
                className="p-3 bg-white/5 hover:bg-white/10 rounded-xl text-white text-xs font-bold border border-white/10 flex items-center gap-2"
              >
                <span>🚘</span> Carter Mobil + Driver
              </Link>
              <Link
                href="/layanan/paket-kilat"
                onClick={() => setIsMobileServicesOpen(false)}
                className="p-3 bg-white/5 hover:bg-white/10 rounded-xl text-white text-xs font-bold border border-white/10 flex items-center gap-2"
              >
                <span>📦</span> Titip Paket Kilat
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Floating Bottom Mobile Navigation */}
      <div className="fixed bottom-4 left-3 right-3 z-40 md:hidden flex justify-center pointer-events-none">
        <div className="w-full max-w-sm pointer-events-auto">
          <InteractiveMenu items={mobileMenuItems} accentColor="var(--color-sagara-600)" />
        </div>
      </div>
    </>
  );
}
