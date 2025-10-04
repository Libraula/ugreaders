"use client";

import Link from "next/link";
import ComicCard from "@/components/ComicCard";
import { comics, getFeaturedComics } from "@/lib/data/comics";

export default function HomePage() {
  const featured = getFeaturedComics(3);
  return (
    <main className="comic-page">
      <section className="relative overflow-hidden comic-hero">
        {/* Comic-style hero background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-purple-600 to-red-500 opacity-90"></div>
        <div className="absolute inset-0 comic-halftone"></div>
        
        {/* Comic burst elements */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-yellow-400 rounded-full flex items-center justify-center transform rotate-12 border-4 border-black shadow-lg">
          <span className="font-black text-lg text-black">POW!</span>
        </div>
        <div className="absolute top-20 right-20 w-16 h-16 bg-red-500 rounded-full flex items-center justify-center transform -rotate-12 border-4 border-black shadow-lg">
          <span className="font-black text-sm text-white">BAM!</span>
        </div>
        <div className="absolute bottom-20 left-20 w-24 h-24 bg-blue-400 rounded-full flex items-center justify-center transform rotate-45 border-4 border-black shadow-lg">
          <span className="font-black text-lg text-white">ZOOM!</span>
        </div>

        {/* Hero content */}
        <div className="relative z-10 flex items-center min-h-[60vh]">
          <div className="mx-auto max-w-6xl px-4 py-16 w-full text-center">
            <div className="comic-speech-bubble bg-white border-4 border-black rounded-3xl p-8 inline-block transform -rotate-2 shadow-2xl">
              <h1 className="text-4xl sm:text-6xl font-black text-black mb-4 comic-title transform rotate-1">
                Welcome to the Ultimate
                <span className="block text-red-600 transform -rotate-1">Comic Experience!</span>
              </h1>
              <p className="text-lg text-gray-800 max-w-2xl mx-auto mb-6 font-bold">
                Discover thousands of amazing comics, graphic novels, and manga. 
                From superheroes to sci-fi adventures - your next great read awaits!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/comics" 
                  className="comic-button bg-red-500 hover:bg-red-600 text-white font-black px-8 py-4 rounded-lg border-4 border-black shadow-lg transform hover:scale-105 transition-all duration-200 hover:rotate-1"
                >
                  START READING!
                </Link>
                <Link 
                  href="#featured" 
                  className="comic-button bg-yellow-400 hover:bg-yellow-500 text-black font-black px-8 py-4 rounded-lg border-4 border-black shadow-lg transform hover:scale-105 transition-all duration-200 hover:-rotate-1"
                >
                  FEATURED COMICS
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="featured" className="mx-auto max-w-6xl px-4 py-12">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-black comic-title text-black mb-2 transform -rotate-1">
            🔥 FEATURED COMICS 🔥
          </h2>
          <p className="text-xl font-bold text-gray-700">The hottest comics everyone's talking about!</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((comic, index) => (
            <div key={comic.id} className={`transform ${index % 2 === 0 ? 'rotate-1' : '-rotate-1'} hover:rotate-0 transition-transform duration-300`}>
              <ComicCard comic={comic} />
            </div>
          ))}
        </div>
        
        <div className="text-center mt-8">
          <Link 
            href="/comics" 
            className="comic-button bg-blue-500 hover:bg-blue-600 text-white font-black px-6 py-3 rounded-lg border-4 border-black shadow-lg transform hover:scale-105 transition-all duration-200 inline-block"
          >
            VIEW ALL COMICS →
          </Link>
        </div>
      </section>

      <section className="bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 border-t-4 border-b-4 border-black py-12">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="comic-info-panel bg-white border-4 border-black rounded-xl p-6 transform rotate-1 hover:rotate-0 transition-transform shadow-lg">
              <h3 className="font-black text-xl mb-2 text-red-600">🦸 SUPERHERO COMICS</h3>
              <p className="font-bold text-gray-800">Epic adventures with your favorite heroes saving the world!</p>
            </div>
            <div className="comic-info-panel bg-white border-4 border-black rounded-xl p-6 transform -rotate-1 hover:rotate-0 transition-transform shadow-lg">
              <h3 className="font-black text-xl mb-2 text-blue-600">📚 MANGA & ANIME</h3>
              <p className="font-bold text-gray-800">Amazing stories from Japan with incredible artwork and plots!</p>
            </div>
            <div className="comic-info-panel bg-white border-4 border-black rounded-xl p-6 transform rotate-1 hover:rotate-0 transition-transform shadow-lg">
              <h3 className="font-black text-xl mb-2 text-green-600">✨ FANTASY & SCI-FI</h3>
              <p className="font-bold text-gray-800">Journey to other worlds and explore magical realms!</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-black comic-title text-black mb-2 transform rotate-1">
            📖 BROWSE BY GENRE 📖
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link href="/comics?genre=superhero" className="group comic-genre-card">
            <div className="relative overflow-hidden rounded-2xl border-4 border-black shadow-xl transform hover:scale-105 transition-all duration-300 hover:rotate-1">
              <div className="h-48 bg-gradient-to-br from-red-500 to-blue-600 flex items-center justify-center">
                <span className="text-6xl">🦸‍♂️</span>
              </div>
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"></div>
              <div className="absolute bottom-4 left-4 bg-white rounded-lg px-4 py-2 border-2 border-black shadow-lg">
                <span className="font-black text-lg text-black">SUPERHERO</span>
              </div>
            </div>
          </Link>
          
          <Link href="/comics?genre=manga" className="group comic-genre-card">
            <div className="relative overflow-hidden rounded-2xl border-4 border-black shadow-xl transform hover:scale-105 transition-all duration-300 hover:-rotate-1">
              <div className="h-48 bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center">
                <span className="text-6xl">🎌</span>
              </div>
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"></div>
              <div className="absolute bottom-4 left-4 bg-white rounded-lg px-4 py-2 border-2 border-black shadow-lg">
                <span className="font-black text-lg text-black">MANGA</span>
              </div>
            </div>
          </Link>
          
          <Link href="/comics?genre=fantasy" className="group comic-genre-card">
            <div className="relative overflow-hidden rounded-2xl border-4 border-black shadow-xl transform hover:scale-105 transition-all duration-300 hover:rotate-1">
              <div className="h-48 bg-gradient-to-br from-green-500 to-teal-600 flex items-center justify-center">
                <span className="text-6xl">🧙‍♂️</span>
              </div>
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"></div>
              <div className="absolute bottom-4 left-4 bg-white rounded-lg px-4 py-2 border-2 border-black shadow-lg">
                <span className="font-black text-lg text-black">FANTASY</span>
              </div>
            </div>
          </Link>
          
          <Link href="/comics?genre=sci-fi" className="group comic-genre-card">
            <div className="relative overflow-hidden rounded-2xl border-4 border-black shadow-xl transform hover:scale-105 transition-all duration-300 hover:-rotate-1">
              <div className="h-48 bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                <span className="text-6xl">🚀</span>
              </div>
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"></div>
              <div className="absolute bottom-4 left-4 bg-white rounded-lg px-4 py-2 border-2 border-black shadow-lg">
                <span className="font-black text-lg text-black">SCI-FI</span>
              </div>
            </div>
          </Link>
          
          <Link href="/comics?genre=horror" className="group comic-genre-card">
            <div className="relative overflow-hidden rounded-2xl border-4 border-black shadow-xl transform hover:scale-105 transition-all duration-300 hover:rotate-1">
              <div className="h-48 bg-gradient-to-br from-gray-800 to-red-900 flex items-center justify-center">
                <span className="text-6xl">👻</span>
              </div>
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"></div>
              <div className="absolute bottom-4 left-4 bg-white rounded-lg px-4 py-2 border-2 border-black shadow-lg">
                <span className="font-black text-lg text-black">HORROR</span>
              </div>
            </div>
          </Link>
          
          <Link href="/comics?genre=adventure" className="group comic-genre-card">
            <div className="relative overflow-hidden rounded-2xl border-4 border-black shadow-xl transform hover:scale-105 transition-all duration-300 hover:-rotate-1">
              <div className="h-48 bg-gradient-to-br from-yellow-500 to-orange-600 flex items-center justify-center">
                <span className="text-6xl">🗺️</span>
              </div>
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"></div>
              <div className="absolute bottom-4 left-4 bg-white rounded-lg px-4 py-2 border-2 border-black shadow-lg">
                <span className="font-black text-lg text-black">ADVENTURE</span>
              </div>
            </div>
          </Link>
        </div>
      </section>
    </main>
  );
}