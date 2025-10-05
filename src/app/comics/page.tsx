import Link from "next/link";
import ComicCard from "@/components/ComicCard";
import { comics } from "@/lib/data/comics";
import { Filter, Search, BookOpen } from "lucide-react";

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
    
  const genres = [
    'superhero',
    'manga', 
    'fantasy',
    'horror',
    'sci-fi',
    'adventure',
    'romance'
  ];
  
  return (
    <main className="min-h-screen bg-background">
      <div className="container py-10">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <BookOpen className="w-4 h-4" />
            {filtered.length} Physical Comics Available
          </div>
          
          <h1 className="text-3xl lg:text-5xl font-bold text-foreground mb-6">
            {genreTitle}
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            {genre 
              ? `Explore our curated collection of ${genre.replace('-', ' ')} comics with premium quality printing and authentic collectibles.`
              : 'Browse our extensive collection of physical comic books from top publishers, featuring premium quality printing and authentic collectibles.'
            }
          </p>
        </div>
        
        {/* Filter Section */}
        <div className="bg-card border border-border rounded-lg p-6 mb-12">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-muted-foreground" />
            <h2 className="text-lg font-semibold text-foreground">Filter by Genre</h2>
          </div>
          
          <div className="flex flex-wrap gap-3">
            <Link 
              href="/comics" 
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                !genre 
                  ? 'bg-primary text-primary-foreground' 
                  : 'bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground'
              }`}
            >
              All Comics
            </Link>
            {genres.map((genreKey) => (
              <Link 
                key={genreKey}
                href={`/comics?genre=${genreKey}`}
                className={`px-4 py-2 rounded-lg font-medium transition-colors capitalize ${
                  genre === genreKey 
                    ? 'bg-primary text-primary-foreground' 
                    : 'bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                }`}
              >
                {genreKey.replace('-', ' ')}
              </Link>
            ))}
          </div>
        </div>

        {/* Comics Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
            {filtered.map((comic) => (
              <ComicCard key={comic.id} comic={comic} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="max-w-md mx-auto">
              <div className="w-16 h-16 bg-muted/50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-3">No Comics Found</h3>
              <p className="text-muted-foreground mb-6">
                We couldn't find any comics in this genre. Try browsing all comics or check back later for new additions.
              </p>
              <Link 
                href="/comics" 
                className="btn-primary"
              >
                <BookOpen className="w-4 h-4" />
                Browse All Comics
              </Link>
            </div>
          </div>
        )}
        
        {/* Stats Section */}
        {filtered.length > 0 && (
          <div className="mt-20 bg-card/30 rounded-lg p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-2">Collection Statistics</h2>
              <p className="text-muted-foreground">Discover the breadth of our physical comic collection</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-primary mb-2">{comics.length}+</div>
                <div className="text-foreground font-semibold mb-1">Total Comics</div>
                <div className="text-sm text-muted-foreground">Premium quality prints</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">{genres.length}</div>
                <div className="text-foreground font-semibold mb-1">Genres Available</div>
                <div className="text-sm text-muted-foreground">Something for everyone</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">4.8</div>
                <div className="text-foreground font-semibold mb-1">Average Rating</div>
                <div className="text-sm text-muted-foreground">Highly rated content</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}