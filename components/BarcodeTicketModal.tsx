"use client";

import React, { useState } from "react";
import { TicketData, formatDateIndonesian, getWhatsAppShareUrl } from "@/lib/whatsapp";

interface BarcodeTicketModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: TicketData;
}

export default function BarcodeTicketModal({ isOpen, onClose, data }: BarcodeTicketModalProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const type = data.serviceType || "reguler";
  let badgeLabel = "OFFICIAL E-TICKET";
  let serviceName = "Perjalanan Travel Reguler";

  if (type === "carter_drop") {
    badgeLabel = "TIKET CARTER DROP PRIVAT";
    serviceName = "Carter Drop 1-Arah (Door-to-Door)";
  } else if (type === "carter_driver") {
    badgeLabel = "TIKET CARTER + DRIVER";
    serviceName = `Carter Mobil + Driver (${data.durationDays || 1} Hari)`;
  } else if (type === "paket_kilat") {
    badgeLabel = "RESI PAKET KILAT";
    serviceName = `Pengiriman Paket Kilat (${data.packageType || "Same-Day"})`;
  }

  // Generate deterministic/consistent ticket code from origin, destination & date
  const ticketCode = `SGR-${data.origin ? data.origin.substring(0, 3).toUpperCase() : "JKT"}${data.destination
    ? data.destination.substring(0, 3).toUpperCase()
    : "BDG"}-${data.date ? data.date.replace(/-/g, "").slice(2) : "2026"}-${data.passengers || 1}78`;

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(ticketCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleSendWA = () => {
    const message = `Halo CS Saraga Wisata, ini kode E-Tiket Barcode saya:\n\n*KODE TIKET: ${ticketCode}*\n• Layanan: ${serviceName}\n• Rute: ${data.origin} ➤ ${data.destination}\n• Tanggal: ${formatDateIndonesian(data.date)}\n\nMohon dikonfirmasi penjemputannya. Terima kasih!`;
    const url = getWhatsAppShareUrl("6285126342343", message);
    window.open(url, "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in print:p-0 print:bg-white print:static">
      {/* Print Styles Injection */}
      <style jsx global>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #printable-e-ticket, #printable-e-ticket * {
            visibility: visible;
          }
          #printable-e-ticket {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            margin: 0;
            padding: 20px;
            box-shadow: none;
            border: 2px solid #000;
          }
        }
      `}</style>

      <div className="bg-warm-900 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl border border-warm-700 flex flex-col max-h-[92vh] print:max-h-none print:w-full print:border-0">
        {/* Header */}
        <div className="bg-sagara-950 text-white p-4 px-6 flex items-center justify-between border-b border-warm-800 print:hidden">
          <div className="flex items-center gap-2">
            <span className="text-amber-400 text-lg font-black">🎫</span>
            <h3 className="font-extrabold text-sm text-white">E-Tiket &amp; Barcode Saraga Wisata</h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white text-sm transition-colors"
            aria-label="Tutup modal"
          >
            ✕
          </button>
        </div>

        {/* Printable Ticket Area */}
        <div className="p-6 overflow-y-auto bg-warm-900 text-white space-y-6" id="printable-e-ticket">
          {/* Ticket Card Wrapper */}
          <div className="bg-gradient-to-b from-sagara-900 to-warm-950 rounded-2xl border border-amber-500/30 p-6 shadow-xl relative overflow-hidden">
            {/* Corner Decorative Badge */}
            <div className="absolute top-0 right-0 bg-amber-400 text-sagara-950 font-black text-[9px] px-3 py-1 rounded-bl-xl uppercase tracking-widest">
              {badgeLabel}
            </div>

            {/* Header info */}
            <div className="border-b border-white/10 pb-4 mb-4">
              <span className="text-amber-300 font-extrabold text-lg tracking-tight block">
                SARAGA WISATA
              </span>
              <span className="text-[11px] text-warm-300 font-bold block">
                {serviceName}
              </span>
            </div>

            {/* Ticket Code Display */}
            <div className="bg-black/40 rounded-xl p-3 border border-white/10 text-center mb-5">
              <span className="text-[10px] text-warm-400 font-bold uppercase tracking-wider block">
                Nomor Kode Tiket (Booking ID)
              </span>
              <span className="text-xl sm:text-2xl font-black text-amber-400 font-mono tracking-widest mt-0.5 block">
                {ticketCode}
              </span>
            </div>

            {/* SVG 1D Barcode Rendering */}
            <div className="bg-white p-3.5 rounded-xl shadow-md text-center my-4">
              <svg className="w-full h-16 max-h-16 mx-auto" viewBox="0 0 300 60" preserveAspectRatio="none">
                {/* SVG Vertical Barcode simulation */}
                <rect x="10" y="5" width="4" height="40" fill="#000" />
                <rect x="16" y="5" width="2" height="40" fill="#000" />
                <rect x="22" y="5" width="6" height="40" fill="#000" />
                <rect x="32" y="5" width="2" height="40" fill="#000" />
                <rect x="38" y="5" width="4" height="40" fill="#000" />
                <rect x="46" y="5" width="8" height="40" fill="#000" />
                <rect x="58" y="5" width="3" height="40" fill="#000" />
                <rect x="64" y="5" width="5" height="40" fill="#000" />
                <rect x="73" y="5" width="2" height="40" fill="#000" />
                <rect x="78" y="5" width="6" height="40" fill="#000" />
                <rect x="88" y="5" width="4" height="40" fill="#000" />
                <rect x="96" y="5" width="2" height="40" fill="#000" />
                <rect x="102" y="5" width="7" height="40" fill="#000" />
                <rect x="112" y="5" width="3" height="40" fill="#000" />
                <rect x="118" y="5" width="5" height="40" fill="#000" />
                <rect x="126" y="5" width="2" height="40" fill="#000" />
                <rect x="132" y="5" width="6" height="40" fill="#000" />
                <rect x="142" y="5" width="4" height="40" fill="#000" />
                <rect x="150" y="5" width="2" height="40" fill="#000" />
                <rect x="156" y="5" width="8" height="40" fill="#000" />
                <rect x="168" y="5" width="3" height="40" fill="#000" />
                <rect x="174" y="5" width="5" height="40" fill="#000" />
                <rect x="182" y="5" width="2" height="40" fill="#000" />
                <rect x="188" y="5" width="6" height="40" fill="#000" />
                <rect x="198" y="5" width="4" height="40" fill="#000" />
                <rect x="206" y="5" width="2" height="40" fill="#000" />
                <rect x="212" y="5" width="7" height="40" fill="#000" />
                <rect x="222" y="5" width="3" height="40" fill="#000" />
                <rect x="228" y="5" width="5" height="40" fill="#000" />
                <rect x="236" y="5" width="2" height="40" fill="#000" />
                <rect x="242" y="5" width="6" height="40" fill="#000" />
                <rect x="252" y="5" width="4" height="40" fill="#000" />
                <rect x="260" y="5" width="2" height="40" fill="#000" />
                <rect x="266" y="5" width="8" height="40" fill="#000" />
                <rect x="278" y="5" width="4" height="40" fill="#000" />
                <rect x="286" y="5" width="2" height="40" fill="#000" />
              </svg>
              <span className="text-[11px] font-mono font-bold text-zinc-800 block tracking-widest mt-1">
                *{ticketCode}*
              </span>
            </div>

            {/* Main Ticket Grid */}
            <div className="grid grid-cols-2 gap-4 text-xs mt-4 pt-2 border-t border-white/10">
              <div>
                <span className="text-warm-400 font-semibold block text-[10px] uppercase">Rute Perjalanan</span>
                <span className="font-bold text-white text-sm block mt-0.5">
                  {data.origin} ➔ {data.destination}
                </span>
              </div>
              <div>
                <span className="text-warm-400 font-semibold block text-[10px] uppercase">Tanggal</span>
                <span className="font-bold text-amber-300 text-xs block mt-0.5">
                  {formatDateIndonesian(data.date)}
                </span>
              </div>
              <div>
                <span className="text-warm-400 font-semibold block text-[10px] uppercase">Jam Keberangkatan</span>
                <span className="font-bold text-emerald-400 text-xs block mt-0.5">
                  {data.depTime ? `${data.depTime} (WA Fleksibel)` : "Fleksibel via WA"}
                </span>
              </div>
              <div>
                <span className="text-warm-400 font-semibold block text-[10px] uppercase">Jumlah Penumpang</span>
                <span className="font-bold text-white text-xs block mt-0.5">
                  {data.passengers} Seat ({data.seats && data.seats.length > 0 ? data.seats.join(", ") : "Kursi WA"})
                </span>
              </div>
            </div>

            {/* Passenger & Address Details */}
            {data.name && (
              <div className="mt-4 pt-3 border-t border-white/10 text-xs">
                <span className="text-warm-400 font-semibold block text-[10px] uppercase">Pemesan</span>
                <span className="font-bold text-white block">{data.name} {data.phone ? `(${data.phone})` : ""}</span>
              </div>
            )}

            {(data.pickupAddr || data.dropoffAddr) && (
              <div className="mt-3 pt-3 border-t border-white/10 text-[11px] space-y-1.5">
                {data.pickupAddr && (
                  <div>
                    <span className="text-warm-400 font-bold block text-[9px] uppercase">Alamat Jemput Door-to-Door</span>
                    <span className="text-warm-100 font-medium block">{data.pickupAddr}</span>
                  </div>
                )}
                {data.dropoffAddr && (
                  <div>
                    <span className="text-warm-400 font-bold block text-[9px] uppercase">Alamat Antar Tujuan</span>
                    <span className="text-warm-100 font-medium block">{data.dropoffAddr}</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Action Controls */}
        <div className="p-4 bg-sagara-950 border-t border-warm-800 space-y-2 print:hidden">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="flex-1 py-3 px-4 rounded-xl bg-amber-400 hover:bg-amber-500 text-sagara-950 font-extrabold text-xs shadow-lg shadow-amber-400/20 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
            >
              🖨️ Cetak Barcode Tiket
            </button>
            <button
              type="button"
              onClick={handleCopyCode}
              className="py-3 px-4 rounded-xl border border-warm-700 hover:bg-warm-800 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all"
            >
              {copied ? "✅ Tersalin!" : "📋 Salin Kode"}
            </button>
          </div>
          <button
            type="button"
            onClick={handleSendWA}
            className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all"
          >
            💬 Kirim Kode Tiket ke WhatsApp CS
          </button>
        </div>
      </div>
    </div>
  );
}
