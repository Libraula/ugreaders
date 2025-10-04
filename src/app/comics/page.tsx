import Link from "next/link";
import ComicCard from "@/components/ComicCard";
import { comics } from "@/lib/data/comics";

export default async function ComicsPage({
  searchParams,
}: {
  searchParams: Promise<{ genre?: string }>;
}) {
  const resolvedSearchParams = await searchParams;
  const genre = resolvedSearchParams?.genre;
  const filtered = genre ? comics.filter((c) => c.genre === genre) : comics;
  
  const genreTitle = genre ? 
    genre.charAt(0).toUpperCase() + genre.slice(1).replace('-', ' ') + ' Comics' : 
    'All Comics';
    
  const genreEmojis: { [key: string]: string } = {
    superhero: '🦸‍♂️',
    manga: '🎌',
    fantasy: '🧙‍♂️',
    horror: '👻',
    'sci-fi': '🚀',
    adventure: '🗺️',
    romance: '💕'
  };
  
  const emoji = genre ? genreEmojis[genre] || '📚' : '📚';
  
  return (
    <main className="comic-page">
      <div className="mx-auto max-w-6xl px-4 py-10">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-black comic-title text-black mb-4 transform -rotate-1">
            {emoji} {genreTitle} {emoji}
          </h1>
          <p className="text-xl font-bold text-gray-700 max-w-2xl mx-auto">
            {genre 
              ? `Discover amazing ${genre.replace('-', ' ')} stories and adventures!`
              : 'Discover thousands of amazing comics, graphic novels, and manga from every genre!'
            }
          </p>
          
          {/* Genre Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            <Link 
              href="/comics" 
              className={`comic-button px-4 py-2 rounded-lg border-2 border-black font-black text-sm transform hover:scale-105 transition-all duration-200 ${!genre ? 'bg-blue-500 text-white' : 'bg-white text-black hover:bg-gray-100'}`}
            >
              📚 ALL
            </Link>
            {Object.entries(genreEmojis).map(([genreKey, genreEmoji]) => (
              <Link 
                key={genreKey}
                href={`/comics?genre=${genreKey}`}
                className={`comic-button px-4 py-2 rounded-lg border-2 border-black font-black text-sm transform hover:scale-105 transition-all duration-200 ${genre === genreKey ? 'bg-red-500 text-white' : 'bg-white text-black hover:bg-gray-100'}`}
              >
                {genreEmoji} {genreKey.toUpperCase().replace('-', ' ')}
              </Link>
            ))}
          </div>
        </div>

        {/* Comics Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filtered.map((comic, index) => (
              <div 
                key={comic.id} 
                className={`transform ${index % 3 === 0 ? 'rotate-1' : index % 3 === 1 ? '-rotate-1' : 'rotate-0'} hover:rotate-0 transition-transform duration-300`}
              >
                <ComicCard comic={comic} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="comic-speech-bubble bg-white border-4 border-black rounded-3xl p-8 inline-block transform rotate-1 shadow-2xl">
              <h3 className="text-2xl font-black comic-title text-black mb-2">No Comics Found!</h3>
              <p className="text-lg font-bold text-gray-700">
                We couldn't find any comics in this genre yet. Check back soon for more awesome content!
              </p>
              <Link 
                href="/comics" 
                className="comic-button bg-blue-500 hover:bg-blue-600 text-white font-black px-6 py-3 rounded-lg border-2 border-black shadow-lg transform hover:scale-105 transition-all duration-200 inline-block mt-4"
              >
                VIEW ALL COMICS
              </Link>
            </div>
          </div>
        )}
        
        {/* Stats Section */}
        <div className="mt-16 text-center">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="comic-info-panel bg-white border-4 border-black rounded-xl p-6 transform rotate-1 hover:rotate-0 transition-transform shadow-lg">
              <div className="text-3xl font-black comic-title text-red-600 mb-2">{comics.length}+</div>
              <div className="font-bold text-gray-800">Amazing Comics</div>
            </div>
            <div className="comic-info-panel bg-white border-4 border-black rounded-xl p-6 transform -rotate-1 hover:rotate-0 transition-transform shadow-lg">
              <div className="text-3xl font-black comic-title text-blue-600 mb-2">{Object.keys(genreEmojis).length}</div>
              <div className="font-bold text-gray-800">Different Genres</div>
            </div>
            <div className="comic-info-panel bg-white border-4 border-black rounded-xl p-6 transform rotate-1 hover:rotate-0 transition-transform shadow-lg">
              <div className="text-3xl font-black comic-title text-green-600 mb-2">NEW</div>
              <div className="font-bold text-gray-800">Comics Added Weekly</div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}