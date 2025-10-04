"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";

export default function Header() {
  const { count } = useCart();
  return (
    <header className="sticky top-0 z-40 bg-background/80 backdrop-blur border-b">
      <div className="mx-auto max-w-6xl px-3 sm:px-4 py-3 flex items-center justify-between">
        {/* Brand Section - Logo + Text */}
        <Link href="/" className="flex items-center gap-2 sm:gap-3 font-semibold hover:opacity-80 transition-opacity min-w-0">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 via-red-500 to-blue-600 rounded-lg transform rotate-12 opacity-80"></div>
            <div className="relative bg-white rounded-lg p-2 shadow-lg border-2 border-black transform -rotate-3 hover:rotate-0 transition-transform duration-300">
              <span className="text-xs font-black text-black tracking-wider">UG</span>
            </div>
          </div>
          <span className="text-lg sm:text-xl md:text-2xl font-black bg-gradient-to-r from-red-600 via-yellow-500 to-blue-600 bg-clip-text text-transparent tracking-tight whitespace-nowrap comic-title">
            UGReader
          </span>
        </Link>
        
        {/* Navigation Section */}
        <nav className="flex items-center gap-2 sm:gap-3 md:gap-4 text-sm flex-shrink-0">
          <Link href="/comics" className="comic-nav-link hover:bg-yellow-300 hover:text-black px-2 py-1 rounded transform hover:scale-105 transition-all duration-200 whitespace-nowrap font-bold border border-transparent hover:border-black">Comics</Link>
          <Link href="/library" className="comic-nav-link hover:bg-blue-300 hover:text-black px-2 py-1 rounded transform hover:scale-105 transition-all duration-200 whitespace-nowrap font-bold border border-transparent hover:border-black">My Library</Link>
          <Link href="/cart" className="relative comic-nav-link hover:bg-red-300 hover:text-black px-2 py-1 rounded transform hover:scale-105 transition-all duration-200 whitespace-nowrap font-bold border border-transparent hover:border-black">
            Collection
            <span className="ml-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 text-white px-1 text-xs font-black border border-black shadow-sm">{count}</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}