"use client";

import React, { useState, useRef, useEffect } from "react";

interface InteractiveMapProps {
  onLocationUpdate: (data: {
    pickupAddr: string;
    pickupPatokan: string;
    dropoffAddr: string;
    dropoffPatokan: string;
    pickupCoords: string;
    dropoffCoords: string;
  }) => void;
}

export default function InteractiveMap({ onLocationUpdate }: InteractiveMapProps) {
  const [pickupAddr, setPickupAddr] = useState("");
  const [pickupPatokan, setPickupPatokan] = useState("");
  const [dropoffAddr, setDropoffAddr] = useState("");
  const [dropoffPatokan, setDropoffPatokan] = useState("");

  const [activePinType, setActivePinType] = useState<"pickup" | "dropoff">("pickup");
  const [pickupPin, setPickupPin] = useState<{ x: number; y: number } | null>(null);
  const [dropoffPin, setDropoffPin] = useState<{ x: number; y: number } | null>(null);

  const mapRef = useRef<HTMLDivElement>(null);
  const mapCenter = { x: 200, y: 150 };

  // Handle click on map canvas to set pins
  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!mapRef.current) return;
    const rect = mapRef.current.getBoundingClientRect();
    const x = Math.round(e.clientX - rect.left);
    const y = Math.round(e.clientY - rect.top);

    if (activePinType === "pickup") {
      setPickupPin({ x, y });
      if (!pickupAddr) {
        setPickupAddr(`Titik Penjemputan Area (${x}, ${y})`);
      }
      setActivePinType("dropoff"); // auto toggle to next pin type
    } else {
      setDropoffPin({ x, y });
      if (!dropoffAddr) {
        setDropoffAddr(`Titik Pengantaran Area (${x}, ${y})`);
      }
    }
  };

  // Push updates to parent
  useEffect(() => {
    onLocationUpdate({
      pickupAddr,
      pickupPatokan,
      dropoffAddr,
      dropoffPatokan,
      pickupCoords: pickupPin ? `${pickupPin.x},${pickupPin.y}` : "",
      dropoffCoords: dropoffPin ? `${dropoffPin.x},${dropoffPin.y}` : "",
    });
  }, [pickupAddr, pickupPatokan, dropoffAddr, dropoffPatokan, pickupPin, dropoffPin, onLocationUpdate]);

  return (
    <div className="space-y-6">
      {/* Map selection UI */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-bold text-warm-500 uppercase tracking-wider">
            Penanda Peta Lokasi (Door-to-Door)
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setActivePinType("pickup")}
              className={`text-xs px-3.5 py-1.5 rounded-full font-bold transition-all ${
                activePinType === "pickup"
                  ? "bg-sagara-600 text-white shadow-sm"
                  : "bg-warm-100 text-warm-600 hover:bg-warm-200"
              }`}
            >
              📍 Set Titik Jemput
            </button>
            <button
              type="button"
              onClick={() => setActivePinType("dropoff")}
              className={`text-xs px-3.5 py-1.5 rounded-full font-bold transition-all ${
                activePinType === "dropoff"
                  ? "bg-amber-500 text-sagara-950 shadow-sm"
                  : "bg-warm-100 text-warm-600 hover:bg-warm-200"
              }`}
            >
              📍 Set Titik Antar
            </button>
          </div>
        </div>

        {/* Map Canvas Container */}
        <div
          ref={mapRef}
          onClick={handleMapClick}
          className="relative w-full h-[280px] rounded-2xl border-2 border-warm-200 bg-emerald-50/40 cursor-crosshair overflow-hidden select-none shadow-inner"
        >
          {/* Simulated Roads Grid */}
          <div className="absolute inset-0 bg-[radial-gradient(#d4d4ce_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />

          {/* Mock Roads */}
          <div className="absolute inset-x-0 top-1/2 h-8 bg-warm-200/60 -translate-y-1/2" />
          <div className="absolute inset-y-0 left-1/2 w-8 bg-warm-200/60 -translate-x-1/2" />
          <div className="absolute left-1/4 top-1/4 w-full h-4 bg-warm-200/40 -rotate-12 transform origin-top-left" />

          {/* Central Office Icon */}
          <div
            className="absolute w-6 h-6 rounded-full bg-sagara-800 border-4 border-white shadow-md flex items-center justify-center -translate-x-1/2 -translate-y-1/2 z-10"
            style={{ left: mapCenter.x, top: mapCenter.y }}
            title="Pool Keberangkatan Sagara"
          >
            <span className="text-[8px] text-white">🏢</span>
          </div>

          {/* Connectors (Dashed Line between pins) */}
          {pickupPin && (
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              <line
                x1={mapCenter.x}
                y1={mapCenter.y}
                x2={pickupPin.x}
                y2={pickupPin.y}
                stroke="#0284c7"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
            </svg>
          )}
          {dropoffPin && (
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              <line
                x1={mapCenter.x}
                y1={mapCenter.y}
                x2={dropoffPin.x}
                y2={dropoffPin.y}
                stroke="#f5a623"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
            </svg>
          )}

          {/* Pickup Pin */}
          {pickupPin && (
            <div
              className="absolute w-8 h-8 flex flex-col items-center justify-center -translate-x-1/2 -translate-y-[85%] z-20 animate-bounce"
              style={{ left: pickupPin.x, top: pickupPin.y }}
            >
              <span className="text-2xl drop-shadow">📍</span>
              <span className="bg-sagara-600 text-white font-extrabold text-[8px] px-1.5 py-0.5 rounded-full shadow border border-white -mt-1 block">
                Jemput
              </span>
            </div>
          )}

          {/* Dropoff Pin */}
          {dropoffPin && (
            <div
              className="absolute w-8 h-8 flex flex-col items-center justify-center -translate-x-1/2 -translate-y-[85%] z-20 animate-bounce"
              style={{ left: dropoffPin.x, top: dropoffPin.y }}
            >
              <span className="text-2xl drop-shadow">📍</span>
              <span className="bg-amber-500 text-sagara-950 font-extrabold text-[8px] px-1.5 py-0.5 rounded-full shadow border border-white -mt-1 block">
                Antar
              </span>
            </div>
          )}

          {/* Prompt banner if no pin set yet */}
          {!pickupPin && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/10 backdrop-blur-[1px] pointer-events-none">
              <p className="bg-white/90 border border-warm-200 text-warm-800 text-xs font-bold px-4 py-2 rounded-xl shadow">
                Klik pada peta untuk menandai titik alamat penjemputan
              </p>
            </div>
          )}
        </div>
        <span className="text-[10px] text-warm-400 mt-1.5 block">
          *Klik area peta di atas untuk menandai koordinat penjemputan dan pengantaran door-to-door Anda.
        </span>
      </div>

      {/* Form Details */}
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-warm-500 uppercase tracking-wider mb-2">
            Detail Alamat Jemput &amp; Patokan Rumah
          </label>
          <input
            type="text"
            required
            placeholder="Contoh: Jl. Raya Dago No. 12"
            value={pickupAddr}
            onChange={(e) => setPickupAddr(e.target.value)}
            className="w-full px-4 py-3 bg-white border border-warm-200 rounded-xl text-sm font-medium text-warm-850 focus:outline-none focus:ring-2 focus:ring-sagara-400 focus:border-transparent transition-all mb-2"
          />
          <input
            type="text"
            required
            placeholder="Patokan: Depan Pos Kamling, Pagar Cokelat"
            value={pickupPatokan}
            onChange={(e) => setPickupPatokan(e.target.value)}
            className="w-full px-4 py-2.5 bg-white border border-warm-200 rounded-xl text-xs font-medium text-warm-500 focus:outline-none focus:ring-2 focus:ring-sagara-400 focus:border-transparent transition-all"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-warm-500 uppercase tracking-wider mb-2">
            Detail Alamat Antar &amp; Patokan Tujuan
          </label>
          <input
            type="text"
            required
            placeholder="Contoh: Jl. Dipatiukur No. 88"
            value={dropoffAddr}
            onChange={(e) => setDropoffAddr(e.target.value)}
            className="w-full px-4 py-3 bg-white border border-warm-200 rounded-xl text-sm font-medium text-warm-850 focus:outline-none focus:ring-2 focus:ring-sagara-400 focus:border-transparent transition-all mb-2"
          />
          <input
            type="text"
            required
            placeholder="Patokan: Samping Indomaret, Kost Sederhana"
            value={dropoffPatokan}
            onChange={(e) => setDropoffPatokan(e.target.value)}
            className="w-full px-4 py-2.5 bg-white border border-warm-200 rounded-xl text-xs font-medium text-warm-500 focus:outline-none focus:ring-2 focus:ring-sagara-400 focus:border-transparent transition-all"
          />
        </div>
      </div>
    </div>
  );
}
