"use client";

import Link from "next/link";
import { Comic } from "@/lib/data/comics";
import { formatPrice } from "@/lib/data/comics";

export default function ComicCard({ comic }: { comic: Comic }) {
  const img0 = comic.coverImages?.[0] || "";
  const isDirectImage = /\.(jpg|jpeg|png|webp|gif|svg)(\?.*)?$/i.test(img0);
  
  // Genre colors and emojis
  const genreStyles = {
    superhero: { bg: "from-red-400 to-blue-500", emoji: "🦸", color: "text-red-600" },
    manga: { bg: "from-pink-400 to-purple-500", emoji: "🎌", color: "text-pink-600" },
    fantasy: { bg: "from-green-400 to-teal-500", emoji: "🧙", color: "text-green-600" },
    horror: { bg: "from-gray-600 to-red-800", emoji: "👻", color: "text-red-700" },
    "sci-fi": { bg: "from-blue-400 to-indigo-600", emoji: "🚀", color: "text-blue-600" },
    adventure: { bg: "from-yellow-400 to-orange-500", emoji: "🗺️", color: "text-orange-600" },
    romance: { bg: "from-pink-300 to-rose-400", emoji: "💕", color: "text-pink-600" }
  };
  
  const style = genreStyles[comic.genre] || genreStyles.adventure;
  
  return (
    <div className="group comic-card-container transform hover:scale-105 hover:rotate-1 transition-all duration-300">
      <div className="comic-card bg-white rounded-2xl border-4 border-black shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300">
        <Link href={`/comics/${comic.slug}`} className="block">
          {/* Comic Cover */}
          <div className="relative aspect-[3/4] overflow-hidden">
            {isDirectImage ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img0}
                  alt={comic.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                  loading="lazy"
                />
                {/* Comic-style overlay gradient */}
                <div className={`absolute inset-0 bg-gradient-to-t ${style.bg} opacity-20 group-hover:opacity-30 transition-opacity duration-300`}></div>
              </>
            ) : (
              <div className={`h-full w-full flex items-center justify-center bg-gradient-to-br ${style.bg} text-white`}>
                <div className="text-center">
                  <div className="text-6xl mb-2">{style.emoji}</div>
                  <div className="text-sm font-bold">COMIC COVER</div>
                </div>
              </div>
            )}
            
            {/* Genre Badge */}
            <div className="absolute top-3 left-3 bg-white rounded-full px-3 py-1 border-2 border-black shadow-lg transform -rotate-12">
              <span className="text-xs font-black text-black uppercase">{style.emoji} {comic.genre}</span>
            </div>
            
            {/* Rating Badge */}
            <div className="absolute top-3 right-3 bg-yellow-400 rounded-full px-2 py-1 border-2 border-black shadow-lg transform rotate-12">
              <span className="text-xs font-black text-black">⭐ {comic.rating}</span>
            </div>
            
            {/* Issue Number (if available) */}
            {comic.issueNumber && (
              <div className="absolute bottom-3 left-3 bg-red-500 rounded-lg px-2 py-1 border-2 border-black shadow-lg">
                <span className="text-xs font-black text-white">#{comic.issueNumber}</span>
              </div>
            )}
          </div>
          
          {/* Comic Info */}
          <div className="p-4 bg-white">
            <div className="mb-2">
              <h3 className="font-black text-lg line-clamp-2 comic-title text-black group-hover:text-red-600 transition-colors duration-200">
                {comic.title}
              </h3>
            </div>
            
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-bold text-gray-600">By {comic.author}</span>
              <span className="text-sm font-bold text-gray-500">{comic.pageCount}p</span>
            </div>
            
            <div className="text-xs text-gray-600 mb-3 line-clamp-2 font-medium">
              {comic.shortDescription}
            </div>
            
            {/* Price and Action */}
            <div className="flex items-center justify-between">
              <div className="text-lg font-black text-green-600">
                {formatPrice(comic.price)}
              </div>
              <div className="comic-button bg-blue-500 hover:bg-blue-600 text-white font-black px-4 py-2 rounded-lg border-2 border-black shadow-md transform hover:scale-105 transition-all duration-200 text-xs">
                READ NOW!
              </div>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}