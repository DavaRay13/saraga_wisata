"use client";

import React, { useState, useEffect, useRef } from "react";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from "lucide-react";

interface CalendarDatePickerProps {
  value: string; // YYYY-MM-DD
  onChange: (dateStr: string) => void;
  label?: string;
  minDate?: string; // YYYY-MM-DD
  placeholder?: string;
}

const MONTH_NAMES = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

const DAY_NAMES = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];

export default function CalendarDatePicker({
  value,
  onChange,
  label,
  minDate,
  placeholder = "Pilih Tanggal Keberangkatan",
}: CalendarDatePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Initialize view date month & year
  const initialDate = value ? new Date(value) : new Date();
  const [viewDate, setViewDate] = useState<Date>(
    isNaN(initialDate.getTime()) ? new Date() : initialDate
  );

  // Close calendar popover on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const todayStr = new Date().toISOString().split("T")[0];
  const effectiveMinDate = minDate || todayStr;

  // Format Date for display
  const formatDisplayDate = (dateStr: string) => {
    if (!dateStr) return placeholder;
    try {
      const d = new Date(dateStr);
      if (isNaN(d.getTime())) return dateStr;
      return d.toLocaleDateString("id-ID", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
      });
    } catch {
      return dateStr;
    }
  };

  // Date helper formatting YYYY-MM-DD
  const toYYYYMMDD = (d: Date) => {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  // Month navigation
  const handlePrevMonth = () => {
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1));
  };

  // Shortcuts
  const handleShortcut = (daysToAdd: number) => {
    const target = new Date();
    target.setDate(target.getDate() + daysToAdd);
    const dateStr = toYYYYMMDD(target);
    onChange(dateStr);
    setViewDate(target);
    setIsOpen(false);
  };

  // Calculate calendar grid days
  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  // First day of month (0 = Sun, 1 = Mon, ..., 6 = Sat)
  const firstDayIndex = new Date(year, month, 1).getDay();
  // Adjust so Monday is 0
  const adjustedFirstDay = firstDayIndex === 0 ? 6 : firstDayIndex - 1;

  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const handleSelectDay = (day: number) => {
    const selected = new Date(year, month, day);
    const dateStr = toYYYYMMDD(selected);
    onChange(dateStr);
    setIsOpen(false);
  };

  return (
    <div className="relative w-full" ref={containerRef}>
      {label && (
        <label className="block text-xs font-bold text-warm-500 uppercase tracking-wider mb-1">
          {label}
        </label>
      )}

      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full bg-warm-50 border ${
          isOpen ? "border-sagara-600 ring-2 ring-sagara-500/20" : "border-warm-200 hover:border-sagara-400"
        } rounded-xl p-3 flex items-center justify-between font-bold text-sm text-warm-900 transition-all cursor-pointer`}
      >
        <div className="flex items-center gap-2.5 truncate">
          <CalendarIcon className="w-4 h-4 text-sagara-600 shrink-0" />
          <span className={value ? "text-warm-900 font-bold" : "text-warm-400 font-medium"}>
            {formatDisplayDate(value)}
          </span>
        </div>
        <span className="text-xs text-sagara-600 font-bold ml-2 shrink-0">
          {isOpen ? "Tutup" : "Pilih"}
        </span>
      </button>

      {/* Interactive Popover Modal */}
      {isOpen && (
        <div className="absolute top-full left-0 mt-2 z-50 w-full sm:w-80 bg-white rounded-2xl border border-warm-200 shadow-2xl p-4 animate-fade-in">
          {/* Quick Shortcuts */}
          <div className="flex items-center justify-between gap-1 mb-4 pb-3 border-b border-warm-100 overflow-x-auto">
            <button
              type="button"
              onClick={() => handleShortcut(0)}
              className="text-[10px] font-bold px-2.5 py-1 rounded-lg bg-warm-100 hover:bg-sagara-100 text-warm-700 hover:text-sagara-800 transition-colors whitespace-nowrap"
            >
              Hari Ini
            </button>
            <button
              type="button"
              onClick={() => handleShortcut(1)}
              className="text-[10px] font-bold px-2.5 py-1 rounded-lg bg-warm-100 hover:bg-sagara-100 text-warm-700 hover:text-sagara-800 transition-colors whitespace-nowrap"
            >
              Besok
            </button>
            <button
              type="button"
              onClick={() => handleShortcut(2)}
              className="text-[10px] font-bold px-2.5 py-1 rounded-lg bg-warm-100 hover:bg-sagara-100 text-warm-700 hover:text-sagara-800 transition-colors whitespace-nowrap"
            >
              Lusa
            </button>
            <button
              type="button"
              onClick={() => handleShortcut(7)}
              className="text-[10px] font-bold px-2.5 py-1 rounded-lg bg-warm-100 hover:bg-sagara-100 text-warm-700 hover:text-sagara-800 transition-colors whitespace-nowrap"
            >
              +7 Hari
            </button>
          </div>

          {/* Month Header Navigation */}
          <div className="flex items-center justify-between mb-3 px-1">
            <h4 className="font-extrabold text-sm text-warm-900">
              {MONTH_NAMES[month]} {year}
            </h4>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handlePrevMonth}
                className="w-7 h-7 rounded-lg hover:bg-warm-100 flex items-center justify-center text-warm-700 transition-colors"
                title="Bulan Sebelumnya"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNextMonth}
                className="w-7 h-7 rounded-lg hover:bg-warm-100 flex items-center justify-center text-warm-700 transition-colors"
                title="Bulan Berikutnya"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Days of Week Header */}
          <div className="grid grid-cols-7 gap-1 text-center mb-1">
            {DAY_NAMES.map((d) => (
              <span key={d} className="text-[10px] font-bold text-warm-400 uppercase py-1">
                {d}
              </span>
            ))}
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-1 text-center">
            {/* Blank cells for offset */}
            {Array.from({ length: adjustedFirstDay }).map((_, idx) => (
              <div key={`blank-${idx}`} className="h-8" />
            ))}

            {/* Days of Month */}
            {Array.from({ length: daysInMonth }).map((_, idx) => {
              const dayNumber = idx + 1;
              const dateObj = new Date(year, month, dayNumber);
              const dateStr = toYYYYMMDD(dateObj);

              const isSelected = value === dateStr;
              const isToday = todayStr === dateStr;
              const isDisabled = effectiveMinDate ? dateStr < effectiveMinDate : false;

              return (
                <button
                  key={`day-${dayNumber}`}
                  type="button"
                  disabled={isDisabled}
                  onClick={() => handleSelectDay(dayNumber)}
                  className={`h-8 w-8 mx-auto rounded-xl flex items-center justify-center text-xs font-bold transition-all ${
                    isSelected
                      ? "bg-sagara-600 text-white shadow-md shadow-sagara-600/30 scale-105"
                      : isToday
                      ? "bg-amber-100 text-amber-900 border border-amber-400 font-extrabold"
                      : isDisabled
                      ? "text-warm-300 cursor-not-allowed line-through"
                      : "text-warm-800 hover:bg-sagara-50 hover:text-sagara-700"
                  }`}
                >
                  {dayNumber}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
