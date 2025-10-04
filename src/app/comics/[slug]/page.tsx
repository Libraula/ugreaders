"use client";

import { comics, formatPrice } from "@/lib/data/comics";
import { useMemo } from "react";
import { notFound, useParams } from "next/navigation";
import { useCart } from "@/lib/cart";
import ImageGallery from "@/components/ImageGallery";
import { useToast } from "@/contexts/ToastContext";

export default function ComicDetailPage() {
  const params = useParams<{ slug: string }>();
  const comic = useMemo(() => comics.find((c) => c.slug === params.slug), [params.slug]);
  const { addItem } = useCart();
  const { success, error } = useToast();

  if (!comic) return notFound();

  const handleAddToCollection = () => {
    try {
      // Convert comic to the format expected by cart (which expects Product interface)
      const cartItem = {
        id: comic.id,
        slug: comic.slug,
        name: comic.title,
        price: comic.price,
        category: comic.genre as any, // Type assertion for compatibility
        images: comic.coverImages,
        shortDescription: comic.shortDescription,
        description: comic.description,
        specs: comic.specs
      };
      addItem(cartItem, 1);
      success(
        "Added to collection!",
        `${comic.title} has been added to your collection.`
      );
    } catch (err) {
      error(
        "Failed to add to collection",
        "Please try again."
      );
    }
  };

  // Genre styling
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
    <main className="comic-page">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Comic Cover Gallery */}
          <div className="comic-panel p-6">
            <ImageGallery 
              images={comic.coverImages} 
              productName={comic.title} 
            />
          </div>

          {/* Comic Details */}
          <div className="space-y-6">
            {/* Title and Genre */}
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className={`bg-gradient-to-r ${style.bg} text-white px-4 py-2 rounded-full border-2 border-black shadow-lg transform -rotate-3`}>
                  <span className="font-black text-sm">{style.emoji} {comic.genre.toUpperCase()}</span>
                </div>
                {comic.rating && (
                  <div className="bg-yellow-400 text-black px-3 py-1 rounded-full border-2 border-black shadow-lg transform rotate-3">
                    <span className="font-black text-sm">⭐ {comic.rating}</span>
                  </div>
                )}
              </div>
              <h1 className="text-4xl font-black comic-title text-black mb-2 transform -rotate-1">
                {comic.title}
              </h1>
              <div className="text-xl text-gray-600 font-bold">
                By {comic.author} • Art by {comic.artist}
              </div>
            </div>

            {/* Price and Action */}
            <div className="comic-panel p-6 bg-gradient-to-r from-yellow-100 to-orange-100">
              <div className="flex items-center justify-between mb-4">
                <div className="text-3xl font-black comic-title text-green-600">
                  {formatPrice(comic.price)}
                </div>
                <div className="text-sm font-bold text-gray-600">
                  {comic.pageCount} pages
                </div>
              </div>
              <button
                className="w-full comic-button bg-red-500 hover:bg-red-600 text-white font-black px-6 py-4 rounded-lg border-4 border-black shadow-lg transform hover:scale-105 transition-all duration-200 text-lg"
                onClick={handleAddToCollection}
              >
                ADD TO COLLECTION! 📚
              </button>
            </div>

            {/* Short Description */}
            <div className="comic-speech-bubble bg-white border-4 border-black rounded-3xl p-6 transform rotate-1">
              <p className="text-lg font-bold text-gray-800 leading-relaxed">
                {comic.shortDescription}
              </p>
            </div>

            {/* Comic Info */}
            <div className="grid grid-cols-2 gap-4">
              <div className="comic-info-panel bg-white border-4 border-black rounded-xl p-4 transform -rotate-1 hover:rotate-0 transition-transform shadow-lg">
                <div className="text-sm font-bold text-gray-600 uppercase">Publisher</div>
                <div className="text-lg font-black text-black">{comic.publisher}</div>
              </div>
              <div className="comic-info-panel bg-white border-4 border-black rounded-xl p-4 transform rotate-1 hover:rotate-0 transition-transform shadow-lg">
                <div className="text-sm font-bold text-gray-600 uppercase">Published</div>
                <div className="text-lg font-black text-black">
                  {new Date(comic.publicationDate).toLocaleDateString()}
                </div>
              </div>
              {comic.issueNumber && (
                <div className="comic-info-panel bg-white border-4 border-black rounded-xl p-4 transform -rotate-1 hover:rotate-0 transition-transform shadow-lg">
                  <div className="text-sm font-bold text-gray-600 uppercase">Issue</div>
                  <div className="text-lg font-black text-black">#{comic.issueNumber}</div>
                </div>
              )}
              {comic.volumeNumber && (
                <div className="comic-info-panel bg-white border-4 border-black rounded-xl p-4 transform rotate-1 hover:rotate-0 transition-transform shadow-lg">
                  <div className="text-sm font-bold text-gray-600 uppercase">Volume</div>
                  <div className="text-lg font-black text-black">{comic.volumeNumber}</div>
                </div>
              )}
            </div>

            {/* Specifications */}
            <div className="comic-panel p-6">
              <h2 className="text-2xl font-black comic-title text-black mb-4 transform -rotate-1">
                📋 COMIC SPECS
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {comic.specs.map((spec, index) => (
                  <div 
                    key={spec.label} 
                    className={`border-4 border-black rounded-lg p-4 bg-white shadow-lg transform ${index % 2 === 0 ? 'rotate-1' : '-rotate-1'} hover:rotate-0 transition-transform`}
                  >
                    <div className="text-xs font-black text-gray-600 uppercase tracking-wide">{spec.label}</div>
                    <div className="text-sm font-bold text-black mt-1">{spec.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Full Description */}
            <div className="comic-panel p-6">
              <h2 className="text-2xl font-black comic-title text-black mb-4 transform rotate-1">
                📖 STORY DESCRIPTION
              </h2>
              <p className="text-base leading-7 text-gray-800 font-medium">
                {comic.description}
              </p>
            </div>
          </div>
        </div>

        {/* Related Comics Section */}
        <div className="mt-16">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-black comic-title text-black mb-2 transform -rotate-1">
              🔥 MORE {comic.genre.toUpperCase()} COMICS 🔥
            </h2>
          </div>
          <div className="text-center">
            <a 
              href={`/comics?genre=${comic.genre}`}
              className="comic-button bg-blue-500 hover:bg-blue-600 text-white font-black px-8 py-4 rounded-lg border-4 border-black shadow-lg transform hover:scale-105 transition-all duration-200 inline-block"
            >
              EXPLORE {comic.genre.toUpperCase()} COMICS →
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}