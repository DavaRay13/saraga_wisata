"use client";

import React, { useState, useMemo } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Home, Compass, Calendar, Shield, Briefcase } from "lucide-react";

type IconComponentType = React.ElementType<{ className?: string }>;
export interface InteractiveMenuItem {
  label: string;
  icon: IconComponentType;
  href?: string;
}

export interface InteractiveMenuProps {
  items?: InteractiveMenuItem[];
  accentColor?: string;
}

const defaultItems: InteractiveMenuItem[] = [
  { label: "Beranda", icon: Home, href: "/" },
  { label: "Rute", icon: Compass, href: "/rute" },
  { label: "Pesan", icon: Calendar, href: "/#cari" },
  { label: "Layanan", icon: Briefcase, href: "/layanan" },
  { label: "Tentang", icon: Shield, href: "/tentang" },
];

const InteractiveMenu: React.FC<InteractiveMenuProps> = ({ items }) => {
  const pathname = usePathname();

  const finalItems = useMemo(() => {
    const isValid = items && Array.isArray(items) && items.length >= 2 && items.length <= 5;
    if (!isValid) {
      return defaultItems;
    }
    return items;
  }, [items]);

  // Determine active index based on pathname
  const matchedIndex = useMemo(() => {
    const index = finalItems.findIndex((item) => item.href === pathname);
    return index !== -1 ? index : 0;
  }, [pathname, finalItems]);

  const [activeIndex, setActiveIndex] = useState(matchedIndex);

  const [prevMatchedIndex, setPrevMatchedIndex] = useState(matchedIndex);
  if (matchedIndex !== prevMatchedIndex) {
    setActiveIndex(matchedIndex);
    setPrevMatchedIndex(matchedIndex);
  }

  if (activeIndex >= finalItems.length) {
    setActiveIndex(0);
  }

  const handleItemClick = (index: number) => {
    setActiveIndex(index);
  };

  return (
    <nav className="flex flex-row justify-around items-center bg-white/95 dark:bg-zinc-950/95 border border-zinc-200/50 dark:border-zinc-800/50 rounded-full py-3 px-4 shadow-xl backdrop-blur-md w-full max-w-sm mx-auto pointer-events-auto">
      {finalItems.map((item, index) => {
        const isActive = index === activeIndex;
        const IconComponent = item.icon;

        return (
          <Link
            key={item.label}
            href={item.href || "#"}
            className="relative flex flex-col items-center justify-center p-2 cursor-pointer flex-1 group text-decoration-none"
            onClick={() => handleItemClick(index)}
          >
            <div className="relative flex flex-col items-center justify-center">
              <div
                className={`transition-all duration-300 ${
                  isActive
                    ? "text-sagara-600 dark:text-amber-300 -translate-y-1 scale-115"
                    : "text-zinc-400 dark:text-zinc-500 hover:text-zinc-600 dark:hover:text-zinc-400 hover:scale-105"
                }`}
              >
                <IconComponent className="w-6 h-6 stroke-[2.2]" />
              </div>
              <span
                className={`absolute -bottom-2.5 w-1.5 h-1.5 rounded-full bg-sagara-600 dark:bg-amber-300 transition-all duration-300 ${
                  isActive ? "scale-100 opacity-100" : "scale-0 opacity-0"
                }`}
              />
            </div>
          </Link>
        );
      })}
    </nav>
  );
};

export { InteractiveMenu };
