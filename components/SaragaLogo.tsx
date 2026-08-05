"use client";

import React from "react";

interface SaragaLogoProps {
  className?: string;
  variant?: "full" | "icon";
  isDarkBg?: boolean;
}

export default function SaragaLogo({ className = "", variant = "full", isDarkBg = false }: SaragaLogoProps) {
  const navyColor = isDarkBg ? "#FFFFFF" : "#0F2942";
  const orangeColor = "#F37023";

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      {/* SVG Icon: S-Route Pin + House */}
      <svg
        width="42"
        height="42"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="sRouteGrad" x1="20" y1="80" x2="80" y2="20" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0F2942" />
            <stop offset="60%" stopColor="#D9531E" />
            <stop offset="100%" stopColor="#F37023" />
          </linearGradient>
        </defs>

        {/* House Icon (Bottom-Left) */}
        <path
          d="M 16 55 L 32 40 L 48 55 V 75 H 16 Z"
          fill={navyColor}
        />
        <path
          d="M 28 62 H 36 V 75 H 28 Z"
          fill={isDarkBg ? "#0F2942" : "#FFFFFF"}
        />
        {/* Roof Chimney */}
        <rect x="38" y="42" width="4" height="8" fill={navyColor} />

        {/* S-Ribbon Road Curve */}
        <path
          d="M 32 72 C 60 72, 65 52, 45 45 C 30 39, 32 24, 62 24"
          stroke="url(#sRouteGrad)"
          strokeWidth="10"
          strokeLinecap="round"
          fill="none"
        />

        {/* Location Pin Icon (Top-Right) */}
        <path
          d="M 68 12 C 60 12, 54 18, 54 26 C 54 36, 68 48, 68 48 C 68 48, 82 36, 82 26 C 82 18, 76 12, 68 12 Z"
          fill={orangeColor}
        />
        {/* Inner White Dot in Pin */}
        <circle cx="68" cy="24" r="4.5" fill="#FFFFFF" />
      </svg>

      {/* Brand Typography */}
      {variant === "full" && (
        <div className="flex flex-col justify-center">
          <div className="flex flex-col leading-none">
            <span
              className="font-black tracking-tight text-base sm:text-lg"
              style={{ color: navyColor, fontFamily: "system-ui, sans-serif" }}
            >
              SARAGA
            </span>
            <span
              className="font-bold tracking-wider text-xs sm:text-sm -mt-0.5"
              style={{ color: navyColor, fontFamily: "system-ui, sans-serif" }}
            >
              WISATA
            </span>
          </div>
          {/* Orange Underline Divider */}
          <div className="h-[2px] w-full my-0.5 rounded-full" style={{ backgroundColor: orangeColor }} />
          <span
            className="text-[9px] font-semibold tracking-wide"
            style={{ color: isDarkBg ? "#CBD5E1" : "#0F2942" }}
          >
            Door to Door Travel
          </span>
        </div>
      )}
    </div>
  );
}
