"use client";

import React from "react";

interface SeatPlanProps {
  passengers: number;
  selectedSeats: string[];
  onChange: (seats: string[]) => void;
}

// Fixed seat configuration for Toyota Hiace (13 passenger seats + 1 driver seat)
// Layout:
// [Driver]     [Seat 1]
// [Seat 2] [Seat 3] [Seat 4]
// [Seat 5] [Seat 6] [Seat 7]
// [Seat 8] [Seat 9] [Seat 10]
// [Seat 11] [Seat 12] [Seat 13] [Seat 14]

// Mock booked seats
const bookedSeats = ["3", "7", "10"];

export default function SeatPlan({ passengers, selectedSeats, onChange }: SeatPlanProps) {
  const handleSeatClick = (seatId: string) => {
    if (bookedSeats.includes(seatId)) return;

    if (selectedSeats.includes(seatId)) {
      // Remove seat
      onChange(selectedSeats.filter((id) => id !== seatId));
    } else {
      // Add seat (only if under passenger limit)
      if (selectedSeats.length < passengers) {
        onChange([...selectedSeats, seatId]);
      } else {
        // Swap first seat selected if limit reached
        if (passengers === 1) {
          onChange([seatId]);
        } else {
          // Alert user or ignore
          onChange([...selectedSeats.slice(1), seatId]);
        }
      }
    }
  };

  const getSeatClass = (seatId: string) => {
    if (bookedSeats.includes(seatId)) {
      return "bg-warm-200 border-warm-300 text-warm-400 cursor-not-allowed";
    }
    if (selectedSeats.includes(seatId)) {
      return "bg-amber-500 border-amber-600 text-sagara-950 font-bold scale-105 shadow-md shadow-amber-500/20";
    }
    return "bg-white border-warm-300 text-warm-700 hover:border-sagara-500 hover:text-sagara-700";
  };

  return (
    <div className="w-full max-w-sm mx-auto bg-warm-50 p-6 rounded-2xl border border-warm-200">
      <div className="text-center mb-6">
        <span className="text-xs font-bold text-warm-500 uppercase tracking-widest block">Toyota Hiace Commuter</span>
        <span className="text-xs text-sagara-600 font-semibold mt-1 block">
          Pilih {passengers} Kursi (Terpilih: {selectedSeats.length}/{passengers})
        </span>
      </div>

      {/* Visual Cabin Layout */}
      <div className="border-4 border-warm-300 rounded-3xl p-4 bg-white relative">
        {/* Windshield indicator */}
        <div className="w-1/2 h-1 bg-warm-300 mx-auto rounded-full mb-6" />

        {/* Row 1 (Driver and Seat 1) */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-warm-800 text-white rounded-lg p-3 text-center text-xs font-bold flex items-center justify-center gap-1.5 opacity-60">
            <span>☸️</span> Supir
          </div>
          <div className="invisible" />
          <button
            type="button"
            onClick={() => handleSeatClick("1")}
            className={`border rounded-lg p-3 text-center text-xs font-bold transition-all ${getSeatClass("1")}`}
            disabled={bookedSeats.includes("1")}
          >
            Kursi 1
          </button>
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          {["2", "3", "4"].map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => handleSeatClick(id)}
              className={`border rounded-lg p-3 text-center text-xs font-bold transition-all ${getSeatClass(id)}`}
              disabled={bookedSeats.includes(id)}
            >
              Kursi {id}
            </button>
          ))}
        </div>

        {/* Row 3 */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          {["5", "6", "7"].map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => handleSeatClick(id)}
              className={`border rounded-lg p-3 text-center text-xs font-bold transition-all ${getSeatClass(id)}`}
              disabled={bookedSeats.includes(id)}
            >
              Kursi {id}
            </button>
          ))}
        </div>

        {/* Row 4 */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          {["8", "9", "10"].map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => handleSeatClick(id)}
              className={`border rounded-lg p-3 text-center text-xs font-bold transition-all ${getSeatClass(id)}`}
              disabled={bookedSeats.includes(id)}
            >
              Kursi {id}
            </button>
          ))}
        </div>

        {/* Row 5 (Last row: 4 seats) */}
        <div className="grid grid-cols-4 gap-2 mb-2">
          {["11", "12", "13", "14"].map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => handleSeatClick(id)}
              className={`border rounded-lg py-3 px-1 text-center text-xs font-bold transition-all ${getSeatClass(id)}`}
              disabled={bookedSeats.includes(id)}
            >
              Kursi {id}
            </button>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex justify-center gap-6 mt-6 text-xs font-medium text-warm-500">
        <span className="flex items-center gap-1.5">
          <span className="w-3.5 h-3.5 rounded bg-white border border-warm-300 block" />
          Kosong
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3.5 h-3.5 rounded bg-amber-500 block" />
          Dipilih
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3.5 h-3.5 rounded bg-warm-200 border border-warm-300 block" />
          Terisi
        </span>
      </div>
    </div>
  );
}
