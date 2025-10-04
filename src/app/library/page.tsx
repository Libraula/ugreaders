"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { formatPrice } from "@/lib/data/comics";

interface LibraryItem {
  id: string;
  name: string;
  price: number;
  qty: number;
}

interface LibraryEntry {
  id: string;
  date: string;
  items: LibraryItem[];
  subtotal: number;
  customer?: any;
  status?: string;
}

export default function LibraryPage() {
  const [library, setLibrary] = useState<LibraryEntry[] | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("orders"); // Reusing orders storage for compatibility
      const parsed: LibraryEntry[] = raw ? JSON.parse(raw) : [];
      setLibrary(parsed);
    } catch {
      setLibrary([]);
    }
  }, []);

  if (library === null) {
    return (
      <main className="comic-page mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-4xl font-black comic-title text-black transform -rotate-1">📚 Your Comic Library</h1>
        <div className="mt-6 text-lg font-bold text-gray-600">Loading your collection…</div>
      </main>
    );
  }

  const hasLibrary = library.length > 0;

  return (
    <main className="comic-page mx-auto max-w-6xl px-4 py-10">
      <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-4xl font-black comic-title text-black transform -rotate-1 mb-2">
            📚 Your Comic Library
          </h1>
          <p className="text-lg font-bold text-gray-700">
            All your purchased comics in one place!
          </p>
        </div>
        <Link 
          href="/comics" 
          className="comic-button bg-blue-500 hover:bg-blue-600 text-white font-black px-6 py-3 rounded-lg border-4 border-black shadow-lg transform hover:scale-105 transition-all duration-200"
        >
          DISCOVER MORE COMICS →
        </Link>
      </div>

      {!hasLibrary ? (
        <div className="comic-speech-bubble bg-white border-4 border-black rounded-3xl p-8 text-center transform rotate-1 shadow-2xl">
          <div className="text-6xl mb-4">📖</div>
          <h3 className="text-2xl font-black comic-title text-black mb-4">Your Library is Empty!</h3>
          <p className="text-lg font-bold text-gray-700 mb-6">
            Start building your amazing comic collection today! Browse our huge selection of comics, graphic novels, and manga.
          </p>
          <Link 
            href="/comics" 
            className="comic-button bg-red-500 hover:bg-red-600 text-white font-black px-8 py-4 rounded-lg border-4 border-black shadow-lg transform hover:scale-105 transition-all duration-200 inline-block"
          >
            START READING NOW! 🚀
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {library.map((entry, index) => (
            <div 
              key={entry.id} 
              className={`comic-panel p-6 transform ${index % 2 === 0 ? 'rotate-1' : '-rotate-1'} hover:rotate-0 transition-transform`}
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
                <div>
                  <div className="text-xl font-black comic-title text-black">
                    Purchase #{entry.id.slice(0, 8).toUpperCase()}
                  </div>
                  <div className="text-sm font-bold text-gray-600">
                    📅 Added on {new Date(entry.date).toLocaleDateString()}
                    {entry.status && (
                      <span className="ml-2 bg-green-400 text-black px-2 py-1 rounded-full text-xs font-black border border-black">
                        {entry.status}
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-black comic-title text-green-600">
                    {formatPrice(entry.subtotal)}
                  </div>
                  <div className="text-sm font-bold text-gray-600">
                    {entry.items.reduce((n, i) => n + i.qty, 0)} comic(s)
                  </div>
                </div>
              </div>

              {/* Comics List */}
              <div className="space-y-3">
                {entry.items.map((item, itemIndex) => (
                  <div 
                    key={item.id} 
                    className={`flex items-center justify-between p-4 bg-white rounded-xl border-2 border-black shadow-md transform ${itemIndex % 2 === 0 ? 'rotate-1' : '-rotate-1'} hover:rotate-0 transition-transform`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-600 rounded-lg border-2 border-black flex items-center justify-center">
                        <span className="text-xl">📚</span>
                      </div>
                      <div>
                        <div className="font-black text-black">{item.name}</div>
                        <div className="text-sm font-bold text-gray-600">
                          Quantity: {item.qty}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-black text-green-600">
                        {formatPrice(item.price * item.qty)}
                      </div>
                      <button className="comic-button bg-yellow-400 hover:bg-yellow-500 text-black font-black px-4 py-2 rounded-lg border-2 border-black shadow-md transform hover:scale-105 transition-all duration-200 text-xs mt-2">
                        READ NOW! 👁️
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Delivery Info (if available) */}
              {(entry.customer?.address?.line1 || entry.customer?.address?.district) && (
                <div className="mt-4 comic-info-panel bg-gray-100 border-2 border-black rounded-xl p-4 transform rotate-1">
                  <div className="font-black text-black mb-1">📦 Delivery Info:</div>
                  <div className="text-sm font-bold text-gray-700">
                    {entry.customer?.address?.line1}
                    {entry.customer?.address?.district && (
                      <div>District: {entry.customer.address.district}</div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Stats Section */}
      {hasLibrary && (
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="comic-info-panel bg-white border-4 border-black rounded-xl p-6 transform rotate-1 hover:rotate-0 transition-transform shadow-lg text-center">
            <div className="text-3xl font-black comic-title text-blue-600 mb-2">
              {library.reduce((total, entry) => total + entry.items.reduce((sum, item) => sum + item.qty, 0), 0)}
            </div>
            <div className="font-bold text-gray-800">Comics Owned</div>
          </div>
          <div className="comic-info-panel bg-white border-4 border-black rounded-xl p-6 transform -rotate-1 hover:rotate-0 transition-transform shadow-lg text-center">
            <div className="text-3xl font-black comic-title text-green-600 mb-2">
              {library.length}
            </div>
            <div className="font-bold text-gray-800">Purchases Made</div>
          </div>
          <div className="comic-info-panel bg-white border-4 border-black rounded-xl p-6 transform rotate-1 hover:rotate-0 transition-transform shadow-lg text-center">
            <div className="text-3xl font-black comic-title text-red-600 mb-2">
              {formatPrice(library.reduce((total, entry) => total + entry.subtotal, 0))}
            </div>
            <div className="font-bold text-gray-800">Total Spent</div>
          </div>
        </div>
      )}

      <div className="mt-8 text-center">
        <p className="text-sm font-bold text-gray-600 bg-white border-2 border-black rounded-lg p-4 inline-block transform -rotate-1">
          📱 Your library is stored locally on this device. Clearing site data will remove your collection history.
        </p>
      </div>
    </main>
  );
}