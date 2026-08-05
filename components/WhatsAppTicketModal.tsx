"use client";

import React, { useState } from "react";
import { TicketData, formatTicketToWhatsAppMessage, getWhatsAppShareUrl } from "@/lib/whatsapp";

interface WhatsAppTicketModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: TicketData;
}

export default function WhatsAppTicketModal({ isOpen, onClose, data }: WhatsAppTicketModalProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const rawMessage = formatTicketToWhatsAppMessage(data);

  // Format message text with basic WhatsApp formatting (*bold*) for rendering in UI
  const renderFormattedPreview = (text: string) => {
    const lines = text.split("\n");
    return lines.map((line, idx) => {
      // Replace *word* with bold text
      const parts = line.split(/(\*[^*]+\*)/g);
      return (
        <React.Fragment key={idx}>
          {parts.map((part, pIdx) => {
            if (part.startsWith("*") && part.endsWith("*")) {
              return (
                <strong key={pIdx} className="font-extrabold text-emerald-950 dark:text-emerald-300">
                  {part.slice(1, -1)}
                </strong>
              );
            }
            return part;
          })}
          {idx < lines.length - 1 && <br />}
        </React.Fragment>
      );
    });
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(rawMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
    }
  };

  const handleSendWA = () => {
    const url = getWhatsAppShareUrl("6285126342343", rawMessage);
    window.open(url, "_blank");
  };

  const now = new Date();
  const timeStr = now.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-emerald-950 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl border border-emerald-800 flex flex-col max-h-[90vh]">
        {/* WhatsApp Chat Header */}
        <div className="bg-[#075e54] text-white p-4 flex items-center justify-between border-b border-emerald-900 shadow-md">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-400 text-sagara-950 font-black flex items-center justify-center text-sm shadow">
              SW
            </div>
            <div>
              <h3 className="font-bold text-sm leading-snug">CS Saraga Wisata Official</h3>
              <p className="text-[11px] text-emerald-200 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Online | Format Tiket WhatsApp
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white text-lg transition-colors cursor-pointer"
            aria-label="Tutup modal"
          >
            ✕
          </button>
        </div>

        {/* WhatsApp Wallpaper & Message Container */}
        <div
          className="flex-1 p-4 overflow-y-auto bg-[#efeae2] dark:bg-[#0b141a] space-y-4"
          style={{
            backgroundImage: `radial-gradient(circle, rgba(0,0,0,0.03) 1px, transparent 1px)`,
            backgroundSize: "16px 16px",
          }}
        >
          {/* Information badge */}
          <div className="text-center my-2">
            <span className="inline-block bg-white/80 dark:bg-zinc-800/80 backdrop-blur text-[11px] font-semibold text-warm-700 dark:text-zinc-300 px-3 py-1 rounded-lg shadow-sm border border-warm-200/50 dark:border-zinc-700">
              🔒 Tiket dibuat otomatis &amp; siap dikirim ke WA Admin.
            </span>
          </div>

          {/* Outgoing Message Bubble */}
          <div className="flex justify-end">
            <div className="max-w-[88%] sm:max-w-[82%] bg-[#dcf8c6] dark:bg-[#005c4b] text-zinc-900 dark:text-zinc-100 rounded-2xl rounded-tr-none p-3.5 shadow-md border border-emerald-200 dark:border-emerald-700/50 relative text-xs leading-relaxed font-sans">
              <div className="break-words select-text">{renderFormattedPreview(rawMessage)}</div>

              {/* Message metadata */}
              <div className="flex items-center justify-end gap-1 mt-2 text-[10px] text-zinc-500 dark:text-emerald-300/80 font-medium">
                <span>{timeStr}</span>
                <span className="text-emerald-600 dark:text-emerald-300 font-bold">✓✓</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="p-4 bg-white dark:bg-zinc-900 border-t border-warm-200 dark:border-zinc-800 flex gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="flex-1 py-3.5 px-4 rounded-xl border border-warm-200 dark:border-zinc-700 text-warm-800 dark:text-zinc-200 hover:bg-warm-100 dark:hover:bg-zinc-800 font-bold text-xs flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer"
          >
            {copied ? "✅ Tersalin!" : "📋 Salin Teks Tiket"}
          </button>
          <button
            type="button"
            onClick={handleSendWA}
            className="flex-1 py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer"
          >
            💬 Kirim Tiket Ke WA Admin
          </button>
        </div>
      </div>
    </div>
  );
}
